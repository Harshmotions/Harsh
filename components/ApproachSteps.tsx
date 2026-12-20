import type { ApproachStep } from '@/lib/site';

/** The three-step process from content/site.json, as a plain numbered list. */
export default function ApproachSteps({ steps }: { steps: ApproachStep[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.title} className="border-t pt-5" style={{ borderColor: 'var(--border)' }}>
          <span className="font-body text-xs tabular-nums" style={{ color: 'var(--accent)' }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-2 font-display font-semibold text-text text-xl">{step.title}</h3>
          <p className="mt-2 font-body text-text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
