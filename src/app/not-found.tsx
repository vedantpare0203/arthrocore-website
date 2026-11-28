import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found on Arthrocore.',
  path: '/404',
});

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-md rounded-3xl border border-primarySoft bg-white p-8 text-center shadow-sm sm:p-10">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primarySoft text-xl font-bold text-primary">
          404
        </span>
        <h1 className="mt-5 text-2xl font-bold text-ink sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The page you are looking for may have moved or does not exist. Let us
          help you get back on track.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primaryLight"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-primarySoft bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-primarySoft/50"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
