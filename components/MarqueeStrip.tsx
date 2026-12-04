const places = [
  'Dawki',
  'Sohra',
  'Mawlynnong',
  'Laitlum',
  'Nongriat',
  'Mawryngkhang',
  'Shnongpdeng',
  "Ward's Lake",
  'Polo',
  'LARITI',
  'Bhoirymbong',
  'Mawdiangdiang',
];

export default function MarqueeStrip() {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {places.map((p) => (
        <span key={p + (hidden ? '-b' : '-a')} className="flex items-center">
          <span className="font-display text-2xl md:text-4xl font-bold text-cloudPaper px-4 md:px-6 whitespace-nowrap">
            {p}
          </span>
          <span aria-hidden="true" className="inline-block w-2 h-2 rotate-45 bg-umngotTeal shrink-0" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="bg-pineInk border-y border-pineInk overflow-hidden py-4 md:py-5" aria-label="Places covered by these notes">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
