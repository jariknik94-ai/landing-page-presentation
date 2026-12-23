#!/usr/bin/env bash
set -euo pipefail

switch_release() {
  ln -s -- "$1" "$switch_dir/current" && mv -Tf -- "$switch_dir/current" current
}

restart_and_check() {
  sudo -n systemctl restart vs-profile || return 1
  for attempt in 1 2 3 4 5; do
    if systemctl is-active --quiet vs-profile &&
      curl --fail --silent --show-error --noproxy '*' --max-time 5 \
        --output /dev/null http://127.0.0.1:3100/; then
      return 0
    fi
    if (( attempt < 5 )); then
      sleep 2
    fi
  done
  return 1
}

finish() {
  local status=$?
  trap '' HUP INT TERM
  if (( status != 0 )) && [[ -L current && $(readlink -- current) == "$release_dir" ]]; then
    if [[ -n "$previous_release" ]]; then
      if switch_release "$previous_release" && restart_and_check; then
        printf 'Restored previous release: %s\n' "$previous_release" >&2
      else
        printf 'Could not restore a healthy previous release: %s\n' "$previous_release" >&2
      fi
    elif rm -- current && sudo -n systemctl stop vs-profile; then
      printf 'Removed failed first release from service.\n' >&2
    else
      printf 'Could not fully deactivate the failed first release.\n' >&2
    fi
  fi
  rm -f -- "$switch_dir/current"
  rmdir -- "$switch_dir"
  return "$status"
}

deploy() {
  local commit=${1:-}
  if [[ ! "$commit" =~ ^[0-9a-f]{40}$ ]]; then
    printf 'An exact Git commit SHA is required.\n' >&2
    exit 1
  fi

  exec 9>>.deploy.lock
  if ! flock --nonblock 9; then
    printf 'A deployment is already running.\n' >&2
    exit 1
  fi

  local expected_directory actual_directory
  expected_directory="$(pwd -P)/current"
  if ! actual_directory=$(systemctl show --property=WorkingDirectory --value vs-profile) ||
    [[ "$actual_directory" != "$expected_directory" ]]; then
    printf 'Set the vs-profile WorkingDirectory to %s and reload systemd before deploying.\n' \
      "$expected_directory" >&2
    exit 1
  fi

  previous_release=
  if [[ -L current && -d current ]]; then
    previous_release=$(readlink -- current)
  elif [[ -e current || -L current ]]; then
    printf 'Expected current to be absent or a symlink to a release directory.\n' >&2
    exit 1
  fi

  mkdir -p -- releases
  release_dir=$(mktemp -d "releases/$commit.XXXXXXXX")
  switch_dir=$(mktemp -d .deploy.XXXXXXXX)
  trap finish EXIT
  trap 'exit 1' HUP INT TERM

  git archive --format=tar "$commit" | tar -xf - -C "$release_dir"
  (
    cd -- "$release_dir"
    npm ci --include=dev --prefer-offline --no-audit
    SITE_URL=https://vs-profile.ru npm run build
  )

  switch_release "$release_dir"
  if ! restart_and_check; then
    printf 'Release %s failed to start or respond to the health check.\n' "$commit" >&2
    exit 1
  fi
  printf 'Release %s is responding.\n' "$commit"
}

# Keep subprocesses from reading the script when Bash receives it over SSH stdin.
deploy "$@" </dev/null
