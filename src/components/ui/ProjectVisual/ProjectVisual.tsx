import styles from './ProjectVisual.module.scss';

type ProjectVisualProps = {
  title: string;
  steps: readonly { title: string; detail: string }[];
};

export default function ProjectVisual({ title, steps }: ProjectVisualProps) {
  return (
    <figure className={styles.visual}>
      <figcaption>{title}</figcaption>
      <ol className={styles.steps} role="list">
        {steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
