const stops = [
  {
    place: 'Shillong, Police Bazar',
    elev: '1,496 m',
    note: 'Start here. Markets, shared cabs, Sunday closures. Everything on this site is checked from this corner outward.',
  },
  {
    place: 'Upper Shillong',
    elev: '~1,900 m',
    note: 'The city thins out and the views open. Cabs get scarce after dark, so plan the return before you leave.',
  },
  {
    place: 'Sohra',
    elev: '1,484 m',
    note: 'Waterfalls and root bridges. Leave early, the 4:30 PM winter sunset ends the day, and the climb back is the real work.',
  },
  {
    place: 'Dawki',
    elev: '~100 m',
    note: 'Clear river water, November to February. Boats are priced per boat, not per person. Best light 10:30 AM to 1:30 PM.',
  },
];

export default function RouteLine() {
  return (
    <div className="relative pl-10 sm:pl-14">
      {/* The living thread: a 1px vertical line that draws down on scroll,
          fully drawn on browsers without scroll-driven animation support. */}
      <div
        aria-hidden="true"
        className="trail-draw absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-umngotTeal/50"
      />
      <ol className="space-y-10">
        {stops.map((stop) => (
          <li key={stop.place} className="relative reveal">
            <span
              aria-hidden="true"
              className="absolute -left-10 sm:-left-14 top-1.5 block w-[15px] h-[15px] sm:w-[19px] sm:h-[19px] rounded-full bg-umngotTeal border-[3px] border-cloudPaper shadow-sm"
            />
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-umngotTealDark">
              {stop.elev}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-pineInk mt-1">
              {stop.place}
            </h3>
            <p className="text-base text-pineMuted leading-relaxed max-w-measure mt-2">
              {stop.note}
            </p>
          </li>
        ))}
      </ol>
      <p className="text-xs text-pineMuted mt-10 pl-0">
        Elevations are approximate, from standard topographic references. Distances and drive
        times are checked against local operators, not guessed from a map.
      </p>
    </div>
  );
}
