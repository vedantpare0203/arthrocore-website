import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  CreditCard,
  Lock,
  Mail,
  Phone,
  PlayCircle,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';
import { ScrollReveal } from '@/components/ScrollReveal';

export const metadata = buildMetadata({
  title: `${COMPANY.brand} — Physiotherapy at Home or at Our Centre`,
  description:
    'Book video physiotherapy sessions with qualified physiotherapists, or visit our centre. Doctor-linked care and secure payments via Razorpay.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primaryLight to-[#7986CB] text-white">
        {/* Soft blurred background circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-teal/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left copy */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm sm:text-sm">
                Physiotherapy, now at home or at our centre
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.35rem]">
                Recover better, wherever you are.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-indigo-100 sm:text-lg">
                Book video physiotherapy sessions with qualified physiotherapists,
                or visit our centre. Your doctor can follow your progress.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-full border border-white/30 bg-white/15 px-6 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm"
                >
                  <span>Get the app</span>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium text-white">
                    Coming soon on Google Play
                  </span>
                </button>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-lg shadow-indigo-950/20 transition-all hover:-translate-y-0.5 hover:bg-primarySoft"
                >
                  Talk to us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right phone mockup */}
            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative">
                {/* Floating glass card 1 */}
                <div className="absolute -left-6 top-12 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/30 bg-white/90 px-4 py-3 text-ink shadow-xl backdrop-blur-md sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primarySoft text-primary">
                    <Stethoscope className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">Doctor-referred care</p>
                    <p className="text-[11px] text-muted">Shared progress updates</p>
                  </div>
                </div>

                {/* Floating glass card 2 */}
                <div className="absolute -right-6 bottom-14 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/30 bg-white/90 px-4 py-3 text-ink shadow-xl backdrop-blur-md sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tealSoft text-teal">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">Secure payments</p>
                    <p className="text-[11px] text-muted">UPI, cards &amp; netbanking</p>
                  </div>
                </div>

                {/* CSS Phone Frame */}
                <div
                  aria-label="Arthrocore mobile app preview"
                  className="relative mx-auto w-[290px] rounded-[40px] border-[8px] border-ink bg-background p-4 text-ink shadow-2xl shadow-indigo-950/35 sm:w-[310px]"
                >
                  {/* Notch */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-4 h-5 w-28 rounded-full bg-ink"
                  />

                  {/* Mini App Screen */}
                  <div className="space-y-4 pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-medium text-muted">Welcome back</p>
                        <p className="text-base font-bold text-ink">Good morning, Vedant</p>
                      </div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primarySoft text-xs font-bold text-primary">
                        VP
                      </span>
                    </div>

                    {/* Upcoming Session Card */}
                    <div className="rounded-2xl border border-primarySoft bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                          Upcoming Session
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                          <span className="h-1.5 w-1.5 rounded-full bg-success" />
                          Confirmed
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm font-semibold text-ink">
                        Online Video Physiotherapy
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Tue, 1 Dec &middot; 10:30 AM (45 min)
                      </p>

                      <div className="mt-4 rounded-xl bg-gradient-to-r from-primary to-primaryLight px-4 py-2.5 text-center text-xs font-semibold text-white shadow-sm">
                        Join Session
                      </div>
                    </div>

                    {/* Quick info strip inside app */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-2xl bg-primarySoft/70 p-3">
                        <p className="text-[11px] font-medium text-muted">Session type</p>
                        <p className="mt-0.5 text-xs font-semibold text-primary">
                          Video or Centre
                        </p>
                      </div>
                      <div className="rounded-2xl bg-tealSoft/80 p-3">
                        <p className="text-[11px] font-medium text-muted">Care link</p>
                        <p className="mt-0.5 text-xs font-semibold text-teal">
                          Doctor synced
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section aria-label="Platform highlights" className="border-b border-primarySoft bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: UserCheck,
                title: 'Qualified physiotherapists',
                desc: 'Verified professionals for online and in-centre sessions',
                color: 'bg-tealSoft text-teal',
              },
              {
                icon: CreditCard,
                title: 'Secure payments via Razorpay',
                desc: 'UPI, cards, and netbanking with no stored card details',
                color: 'bg-primarySoft text-primary',
              },
              {
                icon: ShieldCheck,
                title: 'Your data is protected',
                desc: 'Handled in line with Indian data protection law',
                color: 'bg-primarySoft text-primary',
              },
              {
                icon: Stethoscope,
                title: 'Doctor-linked care',
                desc: 'Your referring doctor can follow your recovery',
                color: 'bg-[#E3F2FD] text-[#1565C0]',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-primarySoft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Simple booking
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                How it works
              </h2>
              <p className="mt-3 text-base text-muted">
                Book an online video session or an in-centre visit in three straightforward steps.
              </p>
            </div>

            <div className="relative mt-14 grid gap-8 md:grid-cols-3">
              {/* Connecting line on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-0.5 bg-gradient-to-r from-primarySoft via-primaryLight/40 to-tealSoft md:block"
              />

              {[
                {
                  step: '1',
                  icon: CalendarCheck,
                  title: 'Book a session',
                  desc: 'Choose your session type (online video or in-centre), pick a date, time slot, and duration.',
                },
                {
                  step: '2',
                  icon: CreditCard,
                  title: 'Pay securely',
                  desc: 'Complete payment online via Razorpay, or select pay-at-centre where available.',
                },
                {
                  step: '3',
                  icon: Video,
                  title: 'Join your physiotherapist',
                  desc: 'Connect by video directly inside the app at your scheduled time, or visit our centre.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-3xl border border-primarySoft bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-white shadow-sm">
                      {item.step}
                    </span>
                    <item.icon className="h-6 w-6 text-primaryLight" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. WHO IT IS FOR */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-tealSoft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-teal">
                Built for connected care
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Who Arthrocore is for
              </h2>
              <p className="mt-3 text-base text-muted">
                One platform bringing patients, physiotherapists, and referring doctors together to support your recovery.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {/* Patients - Indigo */}
              <div className="rounded-3xl border border-primarySoft bg-gradient-to-b from-primarySoft/60 to-white p-8 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-primary">
                  For Patients
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-ink">
                  Care from home or our centre
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Book in a few taps, join video sessions from home, or visit our centre. Pay online via Razorpay or at the centre.
                </p>
              </div>

              {/* Physiotherapists - Teal */}
              <div className="rounded-3xl border border-tealSoft bg-gradient-to-b from-tealSoft/70 to-white p-8 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal text-white">
                  <UserCheck className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-teal">
                  For Physiotherapists
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-ink">
                  Focused daily schedule
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  See today&apos;s schedule, review patient notes, and join video sessions from one dedicated dashboard.
                </p>
              </div>

              {/* Doctors - Deep Blue */}
              <div className="rounded-3xl border border-[#BBDEFB] bg-gradient-to-b from-[#E3F2FD]/80 to-white p-8 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1565C0] to-[#0277BD] text-white">
                  <Stethoscope className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#1565C0]">
                  For Doctors
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-ink">
                  Follow patient progress
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Refer patients and follow their sessions and recovery progress in one structured view.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. FOR DOCTORS SPOTLIGHT */}
      <section
        id="for-doctors"
        className="scroll-mt-20 bg-gradient-to-br from-[#E3F2FD] via-[#F1F8FE] to-background py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-block rounded-full bg-[#1565C0]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#1565C0]">
                  For Referring Doctors
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Stay connected to your patients&apos; recovery
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  When a patient selects you as their referring doctor, you get a clean clinical view of their physiotherapy journey without administrative clutter.
                </p>

                <ul className="mt-6 space-y-3.5 text-sm text-ink sm:text-base">
                  {[
                    'See your referred patients in one place',
                    'Review session history and attendance',
                    'Watch session recordings kept under each patient (with patient consent)',
                    'No revenue or payment data shown to doctors',
                  ].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1565C0] text-white">
                        <svg
                          className="h-3 w-3"
                          viewBox="0 0 12 12"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2.5 6L5 8.5L9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CSS-built Doctor Dashboard Mockup */}
              <div className="lg:col-span-6">
                <div
                  aria-label="Sample doctor dashboard preview"
                  className="rounded-3xl border border-[#BBDEFB] bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-7"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-xs font-medium text-muted">Doctor Portal (Sample)</p>
                      <p className="text-base font-bold text-ink">Referred Patients Overview</p>
                    </div>
                    <span className="rounded-full bg-[#E3F2FD] px-3 py-1 text-xs font-semibold text-[#1565C0]">
                      Clinical View
                    </span>
                  </div>

                  {/* Stat tiles */}
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-background p-3.5">
                      <p className="text-[11px] font-medium text-muted">Referred patients</p>
                      <p className="mt-1 text-xl font-bold text-[#1565C0]">12</p>
                    </div>
                    <div className="rounded-2xl bg-background p-3.5">
                      <p className="text-[11px] font-medium text-muted">Active sessions</p>
                      <p className="mt-1 text-xl font-bold text-teal">4</p>
                    </div>
                    <div className="rounded-2xl bg-background p-3.5">
                      <p className="text-[11px] font-medium text-muted">Completed</p>
                      <p className="mt-1 text-xl font-bold text-ink">28</p>
                    </div>
                  </div>

                  {/* Sample Patient Row */}
                  <div className="mt-5 rounded-2xl border border-slate-100 bg-background/70 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#1565C0] to-[#0277BD] text-xs font-bold text-white">
                          PT
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">Sample Patient A</p>
                          <p className="text-xs text-muted">Knee rehab &middot; 4 sessions completed</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
                        Active
                      </span>
                    </div>

                    {/* Session Recordings row */}
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <PlayCircle className="h-4 w-4 text-[#1565C0]" aria-hidden="true" />
                        <span className="text-xs font-medium text-ink">
                          Session Recordings (with patient consent)
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#1565C0]">View</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. PRICING PREVIEW */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-primarySoft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Transparent Pricing
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Clear session pricing in INR
              </h2>
              <p className="mt-3 text-base text-muted">
                The price shown at checkout is the price you pay.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {/* Online 45 min */}
              <div className="flex flex-col justify-between rounded-3xl border border-primarySoft bg-white p-8 shadow-sm">
                <div>
                  <p className="text-sm font-semibold text-primary">Online Video Session</p>
                  <p className="mt-1 text-xs text-muted">45 minutes</p>
                  <p className="mt-6 text-4xl font-bold text-ink">
                    Rs. 149
                    <span className="text-sm font-normal text-muted"> / session</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    One-on-one video physiotherapy inside the Arthrocore app.
                  </p>
                </div>
                <Link
                  href="/pricing"
                  className="mt-8 inline-flex items-center justify-center rounded-full border border-primarySoft bg-primarySoft/40 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primarySoft"
                >
                  View details
                </Link>
              </div>

              {/* Online 60 min */}
              <div className="flex flex-col justify-between rounded-3xl border border-primarySoft bg-white p-8 shadow-sm">
                <div>
                  <p className="text-sm font-semibold text-primary">Online Video Session</p>
                  <p className="mt-1 text-xs text-muted">60 minutes</p>
                  <p className="mt-6 text-4xl font-bold text-ink">
                    Rs. 199
                    <span className="text-sm font-normal text-muted"> / session</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    Extended online video session for detailed assessment and guided exercises.
                  </p>
                </div>
                <Link
                  href="/pricing"
                  className="mt-8 inline-flex items-center justify-center rounded-full border border-primarySoft bg-primarySoft/40 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primarySoft"
                >
                  View details
                </Link>
              </div>

              {/* In-centre Rs 500 with ribbon */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-primary bg-white p-8 shadow-md">
                <div className="mb-4 inline-flex w-fit items-center rounded-full bg-accent/20 px-3.5 py-1 text-xs font-semibold text-[#C6532D]">
                  Rs 400 on your first visit when you book in the app
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">In-Centre Session</p>
                  <p className="mt-1 text-xs text-muted">Per session at our centre</p>
                  <p className="mt-6 text-4xl font-bold text-ink">
                    Rs. 500
                    <span className="text-sm font-normal text-muted"> / session</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    In-person physiotherapy at our centre, with online or pay-at-centre options.
                  </p>
                </div>
                <Link
                  href="/pricing"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primaryLight"
                >
                  See full pricing
                </Link>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primaryLight"
              >
                Explore Pricing &amp; Policies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-base text-muted">
                Quick answers about booking, payments, privacy, and account management.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <details className="group rounded-2xl border border-primarySoft bg-background p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  <span>Is Arthrocore for emergencies?</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  No. Arthrocore is not an emergency service. If you are experiencing a medical emergency, please contact your nearest hospital or local emergency services immediately.
                </p>
              </details>

              <details className="group rounded-2xl border border-primarySoft bg-background p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  <span>How do I pay?</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Online payments are processed securely by Razorpay using UPI, cards, or netbanking. For eligible in-centre bookings, you may also choose the pay-at-centre option and pay at the time of your session.
                </p>
              </details>

              <details className="group rounded-2xl border border-primarySoft bg-background p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  <span>Can I cancel?</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Yes. Cancellations made 4 hours or more before the session start time receive a 100% refund, and cancellations less than 4 hours before start time receive a 50% refund. Read the full details in our{' '}
                  <Link href="/refund-policy" className="font-medium text-primary underline">
                    Cancellation and Refund Policy
                  </Link>
                  .
                </p>
              </details>

              <details className="group rounded-2xl border border-primarySoft bg-background p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  <span>Is my data safe?</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  We handle your personal data in line with the Digital Personal Data Protection Act, 2023, store data with reputable cloud providers using encrypted connections, and never sell your personal data. Read our{' '}
                  <Link href="/privacy" className="font-medium text-primary underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </details>

              <details className="group rounded-2xl border border-primarySoft bg-background p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  <span>How do I delete my account?</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  You can request account and data deletion at any time without needing to log in by visiting our{' '}
                  <Link href="/delete-account" className="font-medium text-primary underline">
                    Account Deletion Request page
                  </Link>
                  .
                </p>
              </details>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. FINAL CTA BAND */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-primary via-primaryLight to-[#7986CB] p-8 text-white shadow-xl sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Questions before you book?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-indigo-100 sm:text-base">
                  Reach out to our team for help with sessions, pricing, or doctor referrals.
                </p>
                <div className="mt-5 flex flex-wrap gap-5 text-sm text-white/95">
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="inline-flex items-center gap-2 hover:underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {COMPANY.phone}
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center gap-2 hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-md transition-colors hover:bg-primarySoft"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
