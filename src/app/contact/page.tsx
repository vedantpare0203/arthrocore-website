import { Building2, Clock, ExternalLink, Mail, MapPin, Phone, ShieldAlert, Star } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';
import { ContactForm } from '@/components/ContactForm';

export const metadata = buildMetadata({
  title: 'Contact Us',
  description: `Contact ${COMPANY.brand} (${COMPANY.legalName}) for bookings, support, or grievance redressal.`,
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-primarySoft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Contact Us
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Get in touch with {COMPANY.brand}
          </h1>
          <p className="mt-3 text-base text-muted">
            Reach out for session support, doctor or physiotherapist enquiries, or grievance redressal.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Company Details + Grievance Officer */}
          <div className="space-y-6 lg:col-span-6">
            <section className="rounded-3xl border border-primarySoft bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primarySoft text-primary">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-xl font-bold text-ink">Company Details</h2>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Registered Name
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{COMPANY.legalName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    CIN
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{COMPANY.cin}</dd>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Physiotherapy Centre Address
                    </dt>
                    <dd className="mt-1 text-ink">{COMPANY.centreAddress}</dd>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold">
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
                        <Star className="h-3.5 w-3.5" aria-hidden="true" />
                        Review us on Google Maps
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Phone</dt>
                    <dd>
                      <a
                        href={`tel:${COMPANY.phone}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {COMPANY.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {COMPANY.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Working hours</dt>
                    <dd className="text-muted">{COMPANY.hours}</dd>
                  </div>
                </div>
              </dl>
            </section>

            {/* Grievance Officer */}
            <section className="rounded-3xl border border-primarySoft bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tealSoft text-teal">
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-xl font-bold text-ink">Grievance Officer</h2>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Name
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    {COMPANY.grievanceOfficer.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Designation
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    {COMPANY.grievanceOfficer.designation}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${COMPANY.grievanceOfficer.email}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {COMPANY.grievanceOfficer.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${COMPANY.grievanceOfficer.phone}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {COMPANY.grievanceOfficer.phone}
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="mt-5 rounded-2xl bg-background p-4 text-xs leading-relaxed text-muted">
                We acknowledge complaints within 48 hours and aim to resolve them within 15 days. If you are not satisfied with the response, you may escalate to the Data Protection Board of India as provided under the Digital Personal Data Protection Act, 2023 once it is operational for such complaints.
              </p>
            </section>
          </div>

          {/* Right: Mailto Contact Form */}
          <div className="lg:col-span-6">
            <section className="rounded-3xl border border-primarySoft bg-white p-7 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-ink">Send us a message</h2>
              <p className="mt-1 text-sm text-muted">
                Fill in your details below to compose an email to our support team.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
