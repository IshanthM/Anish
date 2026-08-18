import { RevealGroup, RevealItem } from './Reveal';

/**
 * The reference runs a row of headline numbers here. We don't have real
 * figures, and the brief rules out inventing them — so each value is rendered
 * as a visible placeholder rather than a made-up statistic.
 *
 * TODO: replace each `value` with a real, verified figure before launch.
 */
export function StatStrip({ stats }) {
  return (
    <RevealGroup as="ul" className="stat-strip" gap={0.1}>
      {stats.map((s) => (
        <RevealItem as="li" className="stat" key={s.label}>
          <span className="stat-value display display-sm" aria-hidden="true">
            {s.value}
          </span>
          <span className="visually-hidden">Figure not published yet.</span>
          <span className="stat-label mono">{s.label}</span>
          <span className="stat-note">{s.note}</span>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
