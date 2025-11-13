import styles from "./TechniqueCard.module.css";

export type Technique = {
  id: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  action: string;
  payoff: string;
  microHabit: string;
};

type TechniqueCardProps = {
  technique: Technique;
  isPinned: boolean;
  onTogglePin: (id: string) => void;
};

export function TechniqueCard({
  technique,
  isPinned,
  onTogglePin
}: TechniqueCardProps) {
  return (
    <article className="card">
      <div className={styles.header}>
        <h3>{technique.title}</h3>
        <button
          className={`${styles.pin} ${isPinned ? styles.active : ""}`}
          onClick={() => onTogglePin(technique.id)}
          aria-label={isPinned ? "Unpin technique" : "Pin technique"}
        >
          <span aria-hidden="true">{isPinned ? "★" : "☆"}</span>
          <span>{isPinned ? "Pinned" : "Pin"}</span>
        </button>
      </div>
      <div className="meta">
        <span className="pill">{technique.category}</span>
        <span className="pill">{technique.duration}</span>
      </div>
      <p className={styles.description}>{technique.description}</p>
      <dl className={styles.stepGroup}>
        <div>
          <dt>Launch</dt>
          <dd>{technique.action}</dd>
        </div>
        <div>
          <dt>Momentum</dt>
          <dd>{technique.microHabit}</dd>
        </div>
        <div>
          <dt>Why it sticks</dt>
          <dd>{technique.payoff}</dd>
        </div>
      </dl>
    </article>
  );
}
