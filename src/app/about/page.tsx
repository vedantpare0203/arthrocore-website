import Link from 'next/link';
import {
  Building2,
  CalendarCheck,
  CreditCard,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
} from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  title: 'About Us',
  description: `Learn about ${COMPANY.brand}, operated by ${COMPANY.legalName} — connecting patients, qualified physiotherapists, and referring doctors.`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <section className="rounded-3xl border border-primarySoft bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-primarySoft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            About {COMPANY.brand}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Accessible physiotherapy designed to support your recovery
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Our mission is to make structured physiotherapy easy to access — whether through a live video session from home or an in-person visit at our centre — while keeping your referring doctor informed of your progress.
          </p>
        </section>

        {/* Who We Are & Centre Address */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-primarySoft bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primarySoft text-primary">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold text-ink">Who we are</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {COMPANY.brand} is operated by{' '}
              <strong className="font-semibold text-ink">{COMPANY.legalName}</strong>,
              incorporated in India (CIN: <span className="font-medium text-ink">{COMPANY.cin}</span>),
              founded in {COMPANY.foundedYear}.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Registered office: {COMPANY.address}
            </p>
          </div>

          <div className="rounded-3xl border border-primarySoft bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tealSoft text-teal">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold text-ink">Our physiotherapy centre</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              In addition to online video sessions, patients can book in-person physiotherapy sessions at our centre:
            </p>
            <p className="mt-3 rounded-2xl bg-background p-4 text-sm font-medium text-ink">
              {COMPANY.centreAddress}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
              <a
                href={COMPANY.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                View on Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-teal hover:underline"
              >
                Review us on Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Three Roles Explained */}
        <section className="mt-10 rounded-3xl border border-primarySoft bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-2xl font-bold text-ink">Three roles, one connected platform</h2>
          <p className="mt-2 text-sm text-muted">
            {COMPANY.brand} brings together everyone involved in a patient&apos;s physiotherapy care.
          </p>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-primarySoft bg-primarySoft/30 p-5">
              <Users className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold text-ink">Patients</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Sign in with OTP, choose online video or in-centre sessions, pay securely, and share progress with your chosen referring doctor.
              </p>
            </div>

            <div className="rounded-2xl border border-tealSoft bg-tealSoft/40 p-5">
              <UserCheck className="h-6 w-6 text-teal" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold text-ink">Physiotherapists</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Verified professionals who manage their daily schedule and conduct online or in-centre sessions to support patient recovery.
              </p>
            </div>

            <div className="rounded-2xl border border-[#BBDEFB] bg-[#E3F2FD]/50 p-5">
              <Stethoscope className="h-6 w-6 text-[#1565C0]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold text-ink">Referring Doctors</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Verified doctors who refer patients and follow session history and consented recordings without any revenue or payment clutter.
              </p>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="mt-10 rounded-3xl border border-primarySoft bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-2xl font-bold text-ink">Our approach</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: UserCheck,
                title: 'Qualified physiotherapists',
                desc: 'Doctor and physiotherapist accounts are verified and require an access code issued by Arthrocore.',
              },
              {
                icon: Stethoscope,
                title: 'Doctor-linked care',
                desc: 'Patients can select their referring doctor so care stays coordinated.',
              },
              {
                icon: CalendarCheck,
                title: 'Simple booking',
                desc: 'Select session type, date, time slot, and duration in a few taps.',
              },
              {
                icon: CreditCard,
                title: 'Secure payments',
                desc: 'Online payments are processed securely by Razorpay; pay-at-centre is available for eligible in-centre visits.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-2xl bg-background p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primarySoft text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-primarySoft pt-6">
            <div className="flex items-center gap-2 text-sm text-muted">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Arthrocore is not an emergency service.</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primaryLight"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
