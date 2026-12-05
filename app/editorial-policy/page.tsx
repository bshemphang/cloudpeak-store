import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editorial Policy | Cloudpeak Shillong',
  description:
    'How Cloudpeak checks information, what the four field-check statuses mean, how corrections work, and how affiliate relationships will be disclosed.',
  alternates: {
    canonical: 'https://cloudpeak.in/editorial-policy',
  },
};

export default function EditorialPolicy() {
  return (
    <div className="bg-cloudPaper text-pineInk">
      <div className="max-w-measure mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="eyebrow text-umngotTeal mb-3">Editorial policy</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
          How Cloudpeak checks what it publishes.
        </h1>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-5">
          Cloudpeak is published by x3npai, a Shillong resident who keeps a personal identity
          private by choice. There is no face, no real name, and no invented biography here.
          Judge these notes by what they show: where the information came from, when it was
          checked, what was physically inspected, and what is still uncertain.
        </p>

        <div className="prose-guide mt-10">
          <h2>Who publishes Cloudpeak</h2>
          <p>
            One person in Shillong, writing under the name x3npai. Cloudpeak is independent
            travel information, not a travel agency, taxi service, or tour operator. It does
            not own cabs, represent drivers, take hotel commissions, or run a shop network.
            Not having a fleet or a commission to protect is the only reason these notes can
            write honestly about touts, shared taxis, and night returns.
          </p>

          <h2>What field checking means</h2>
          <p>
            A place is checked by walking it, photographing the gate or signboard, and noting
            the date. Dates, prices, and gate times come from official listings first, then
            from the walk. Every important fact carries one of four statuses:
          </p>
          <ul>
            <li>
              <strong>Field checked:</strong> personally inspected on foot, with a date.
            </li>
            <li>
              <strong>Officially confirmed:</strong> confirmed from an appropriate official
              source, such as an event organiser or a government listing.
            </li>
            <li>
              <strong>Cross-checked:</strong> supported by multiple independent sources, not
              yet inspected in person.
            </li>
            <li>
              <strong>Not yet checked:</strong> awaiting independent verification, and labelled
              that way wherever it appears.
            </li>
          </ul>
          <p>
            An article is never marked field checked as a whole merely because some details
            were inspected. Each fact stands on its own evidence.
          </p>

          <h2>How official sources are used</h2>
          <p>
            Official listings are the starting point, not the last word. A gate board seen in
            person beats a listing, and a listing beats a travel blog. Where a source disagrees
            with what was seen on foot, the note says so and names the conflict instead of
            picking the tidier version.
          </p>

          <h2 id="corrections">How information is corrected</h2>
          <p>
            Every live note carries a public corrections log with dates. When a timing, fare,
            or closure turns out to be wrong, it gets fixed and logged, not quietly rewritten.
            Readers can report an error to{' '}
            <a href="mailto:cloudpeakindia@gmail.com">cloudpeakindia@gmail.com</a>, and the
            correction is checked the same way the original fact was: against a listing, or
            on foot.
          </p>

          <h2 id="affiliate">Affiliate disclosure</h2>
          <p>
            No affiliate links or paid products live on Cloudpeak right now. When they arrive,
            they will sit inside relevant guides, never as a generic products page, and every
            one will be labelled as paid. Some links may be affiliate links. Cloudpeak may
            earn a commission if you purchase through them, at no additional cost to you.
            Recommendations remain editorially independent, and a guide stays useful with the
            links removed. Cloudpeak never sells fear: it monetises preparation, not worry.
          </p>

          <h2>What Cloudpeak will not do</h2>
          <p>
            It will not invent a field check, a price, a distance, or a review. It will not
            present a stock photograph as field evidence, and it will not name a person or a
            business as a scammer. Warnings stay pattern based, because this is a small town
            and a wrong name does real harm.
          </p>
        </div>

        <p className="text-base text-pineMuted mt-10 pt-6 border-t border-stoneBorder">
          Questions about this policy:{' '}
          <a
            href="mailto:cloudpeakindia@gmail.com"
            className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark"
          >
            cloudpeakindia@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
