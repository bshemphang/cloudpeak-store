import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact | Cloudpeak',
  description: 'Corrections, local knowledge, and error reports for Cloudpeak Meghalaya field notes.',
  alternates: { canonical: 'https://cloudpeak.in/contact' },
};

export default function Contact() {
  return (
    <main className="bg-cloudPaper min-h-screen">
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-40 pb-32">
        <p className="eyebrow text-umngotTeal mb-4">Contact</p>
        <h1 className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.6rem,6vw,5rem)]">
          Corrections <span className="italic font-medium">welcome.</span>
        </h1>
        <p className="text-lg text-pineMuted leading-relaxed mt-6 max-w-measure">
          Found a wrong gate time, a changed fare, or a closure I missed? Send the
          place, what changed, and the date you saw it. Corrections are checked and
          published in the field log. Local knowledge is published only with permission.
        </p>
        <a
          href="mailto:cloudpeakindia@gmail.com?subject=Correction%20on%20Cloudpeak"
          className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-8 py-4 rounded-full hover:bg-umngotTealDark transition-colors mt-10"
        >
          cloudpeakindia@gmail.com
        </a>
        <p className="text-base text-pineMuted mt-8">
          Written by x3npai from Shillong.{' '}
          <Link href="/about" className="font-semibold text-umngotTeal underline underline-offset-2">
            About Cloudpeak
          </Link>
        </p>
      </section>
    </main>
  );
}
