import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shop | Cloudpeak',
  description: 'No products are live on Cloudpeak right now. The Meghalaya field notes are free.',
  alternates: { canonical: 'https://cloudpeak.in/shop' },
};

export default function Shop() {
  return (
    <main className="bg-cloudPaper min-h-screen">
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-40 pb-32">
        <p className="eyebrow text-umngotTeal mb-4">Shop</p>
        <h1 className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.6rem,6vw,5rem)]">
          Nothing for sale, <span className="italic font-medium">yet.</span>
        </h1>
        <p className="text-lg text-pineMuted leading-relaxed mt-6 max-w-measure">
          No products are live on Cloudpeak right now, and the field notes are free.
          If a small offline guide kit is ever sold here, it will be announced in the
          field log first, with the price and what is inside stated plainly.
        </p>
        <Link
          href="/#field-log"
          className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-8 py-4 rounded-full hover:bg-umngotTealDark transition-colors mt-10"
        >
          Read the field log
        </Link>
      </section>
    </main>
  );
}
