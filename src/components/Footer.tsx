import Link from 'next/link';
import { COMPANY } from '@/lib/company';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block rounded-lg">
              <Logo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              Online video physiotherapy and in-centre care designed to support your recovery.
            </p>
            <div className="space-y-1 text-xs text-slate-400">
              <p className="font-medium text-slate-200">{COMPANY.legalName}</p>
              <p>CIN: {COMPANY.cin}</p>
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="transition-colors hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/terms" className="transition-colors hover:text-white">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="transition-colors hover:text-white">
                  Cancellation and Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/service-delivery" className="transition-colors hover:text-white">
                  Service Delivery Policy
                </Link>
              </li>
              <li>
                <Link href="/delete-account" className="transition-colors hover:text-white">
                  Delete My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="leading-relaxed">{COMPANY.centreAddress}</li>
              <li>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li>{COMPANY.hours}</li>
              <li>
                <a
                  href={COMPANY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-300 transition-colors hover:text-white hover:underline"
                >
                  Google Maps &amp; Reviews
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; 2026 {COMPANY.legalName}. All rights reserved.</p>
          <p>Payments processed securely by Razorpay.</p>
        </div>
      </div>
    </footer>
  );
}
