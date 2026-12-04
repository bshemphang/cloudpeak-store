type Source = { label: string; href: string };

type FieldCheckProps = {
  lastChecked: string;
  checkedBy?: string;
  confidence: string;
  sources: Source[];
  corrections: string;
};

export default function FieldCheck({
  lastChecked,
  checkedBy = 'x3npai, on foot and against official listings',
  confidence,
  sources,
  corrections,
}: FieldCheckProps) {
  return (
    <div className="bg-mistSurface border border-stoneBorder rounded-lg p-5 sm:p-6">
      <p className="eyebrow text-umngotTealDark mb-4">How this note was checked</p>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-base">
        <div>
          <dt className="font-mono text-[11px] font-semibold tracking-[0.15em] uppercase text-pineMuted">
            Last checked
          </dt>
          <dd className="font-semibold text-pineInk mt-0.5">{lastChecked}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] font-semibold tracking-[0.15em] uppercase text-pineMuted">
            Checked by
          </dt>
          <dd className="font-semibold text-pineInk mt-0.5">{checkedBy}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] font-semibold tracking-[0.15em] uppercase text-pineMuted">
            Confidence
          </dt>
          <dd className="font-semibold text-pineInk mt-0.5">{confidence}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] font-semibold tracking-[0.15em] uppercase text-pineMuted">
            Corrections
          </dt>
          <dd className="font-semibold text-pineInk mt-0.5">{corrections}</dd>
        </div>
      </dl>
      <div className="mt-4 pt-4 border-t border-stoneBorder">
        <p className="font-mono text-[11px] font-semibold tracking-[0.15em] uppercase text-pineMuted mb-2">
          Sources
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
