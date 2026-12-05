export default function LandSection() {
  return (
    <section id="land" className="py-16 sm:py-24 bg-cloudPaper contour-bg">
      <div className="max-w-wide mx-auto px-4 sm:px-6">
        <p className="eyebrow text-umngotTeal mb-3">The land</p>
        <h2 className="h-section text-pineInk max-w-3xl">
          The hills, as they are.
        </h2>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
          Clear winter water on the Umngot, a winding road out of Sohra, and a ridge full of
          cloud at Laitlum. Photographed, not rendered.
        </p>

        <figure className="mt-10">
          <div className="photo-zoom overflow-hidden">
            <img
              src="/images/dawki-boats-aerial.webp"
              alt="Colourful boats seen from above on the emerald Umngot River at Dawki"
              width={1200}
              height={830}
              loading="lazy"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap items-baseline gap-x-3 mt-3">
            <span className="font-display text-xl font-semibold text-pineInk">Dawki, from above</span>
            <span className="font-mono text-[11px] tracking-wide text-pineMuted">
              UMNGOT RIVER · PHOTO: JYOTISHKARDEY, WIKIMEDIA COMMONS (CC BY-SA 4.0)
            </span>
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10 mt-10">
          <figure>
            <div className="photo-zoom overflow-hidden">
              <img
                src="/images/sohra-road.webp"
                alt="Winding Cherrapunji road with viewpoint steps and a deep valley near Sohra"
                width={1200}
                height={900}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-baseline gap-x-3 mt-3">
              <span className="font-display text-xl font-semibold text-pineInk">The road out of Sohra</span>
              <span className="font-mono text-[11px] tracking-wide text-pineMuted">
                PHOTO: JANENDER SINGH, WIKIMEDIA COMMONS (CC BY-SA 4.0)
              </span>
            </figcaption>
          </figure>
          <figure>
            <div className="photo-zoom overflow-hidden">
              <img
                src="/images/laitlum-ridge-2.webp"
                alt="Two people at the railing over a cloud-filled valley at Laitlum"
                width={1200}
                height={887}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-baseline gap-x-3 mt-3">
              <span className="font-display text-xl font-semibold text-pineInk">Laitlum, in cloud</span>
              <span className="font-mono text-[11px] tracking-wide text-pineMuted">
                PHOTO: JYOTIPN, WIKIMEDIA COMMONS (CC BY-SA 4.0)
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
