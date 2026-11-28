import Link from 'next/link';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  title: 'Pricing',
  description: `Transparent session pricing in INR for ${COMPANY.brand} online video physiotherapy and in-centre sessions.`,
  path: '/pricing',
});

const PRICING_ROWS = [
  {
    service: 'Online video session',
    duration: '45 minutes',
    price: 'Rs. 149',
  },
  {
    service: 'Online video session',
    duration: '60 minutes',
    price: 'Rs. 199',
  },
  {
    service: 'In-centre physiotherapy session',
    duration: 'Per session',
    price: 'Rs. 500',
  },
  {
    service: 'First-visit offer (new users booking in the app, in-centre)',
    duration: 'Per session',
    price: 'Rs. 400',
  },
];

export default function PricingPage() {
  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-primarySoft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Pricing
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Simple, transparent session pricing
          </h1>
          <p className="mt-3 text-base text-muted">
            All prices are in Indian Rupees (INR). The price shown at checkout is the final price.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-primarySoft bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold text-primary">Online video session</p>
            <p className="mt-1 text-xs text-muted">45 minutes</p>
            <p className="mt-5 text-4xl font-bold text-ink">Rs. 149</p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                Live video call inside the app
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                Secure payment via Razorpay
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-primarySoft bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold text-primary">Online video session</p>
            <p className="mt-1 text-xs text-muted">60 minutes</p>
            <p className="mt-5 text-4xl font-bold text-ink">Rs. 199</p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                Extended 60-minute video session
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                Secure payment via Razorpay
              </li>
            </ul>
          </div>

          <div className="relative rounded-3xl border-2 border-primary bg-white p-8 shadow-md">
            <span className="mb-3 inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-[#C6532D]">
              First-visit offer: Rs. 400 in app
            </span>
            <p className="text-sm font-semibold text-primary">In-centre physiotherapy session</p>
            <p className="mt-1 text-xs text-muted">Per session</p>
            <p className="mt-5 text-4xl font-bold text-ink">Rs. 500</p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                In-person session at our centre
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                Pay online or at the centre
              </li>
            </ul>
          </div>
        </div>

        {/* Official Pricing Table */}
        <section className="mt-12 rounded-3xl border border-primarySoft bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-ink">Session Fee Schedule</h2>
          <p className="mt-1 text-sm text-muted">
            {COMPANY.brand}, operated by {COMPANY.legalName} &middot; Last updated: {COMPANY.lastUpdated}
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-primarySoft bg-primarySoft/50 text-ink">
                  <th className="rounded-tl-xl px-4 py-3 font-semibold">Service</th>
                  <th className="px-4 py-3 font-semibold">Duration</th>
                  <th className="rounded-tr-xl px-4 py-3 font-semibold">Price (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primarySoft">
                {PRICING_ROWS.map((row) => (
                  <tr key={row.service + row.duration} className="hover:bg-background/60">
                    <td className="px-4 py-3.5 font-medium text-ink">{row.service}</td>
                    <td className="px-4 py-3.5 text-muted">{row.duration}</td>
                    <td className="px-4 py-3.5 font-semibold text-ink">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-primarySoft/50 p-4 text-sm text-ink">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <div className="space-y-1">
              <p>
                <strong>First-visit offer:</strong> New users booking an in-centre physiotherapy session in the Arthrocore app pay Rs. 400 on their first visit.
              </p>
              <p className="text-muted">
                Offers and coupon codes are subject to their stated terms and may change for future bookings.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-primarySoft pt-6 text-sm">
            <Link
              href="/refund-policy"
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              Read our Cancellation and Refund Policy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primaryLight"
            >
              Questions? Contact Us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
