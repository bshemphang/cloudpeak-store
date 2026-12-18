import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found | Cloudpeak',
  description: 'This page does not exist on Cloudpeak. The Meghalaya field notes are on the homepage.',
};

export default function NotFound() {
  return (
    <main className="bg-cloudPaper min-h-screen">
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-40 pb-32">
        <p className="eyebrow text-umngotTeal mb-4">404</p>
        <h1 className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.6rem,6vw,5rem)]">
          Wrong <span className="italic font-medium">trail.</span>
        </h1>
        <p className="text-lg text-pineMuted leading-relaxed mt-6 max-w-measure">
          This page does not exist. The guides, field log, and December notes are
          all on the homepage.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-8 py-4 rounded-full hover:bg-umngotTealDark transition-colors mt-10"
        >
          Go to the field notes
        </Link>
      </section>
    </main>
  );
}
