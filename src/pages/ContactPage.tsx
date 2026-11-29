import React, { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from '../components/common/SocialIcons';
import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BRAND_DATA, BUSINESS_EXTENDED, MAP_CONFIG, SOCIAL_LINKS } from '../data/brand';
import { useDocumentTitle } from '../hooks';

interface ContactFormValues {
  name: string;
  email: string;
  mobile: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  mobile: '',
  message: '',
};

function validateContact(values: ContactFormValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const mobile = values.mobile.trim().replace(/\s+/g, '');
  if (mobile && !/^[6-9]\d{9}$/.test(mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number, or leave blank.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter your message (at least 10 characters).';
  }
  return errors;
}

export const ContactPage: React.FC = () => {
  useDocumentTitle(
    'Contact Us',
    'Get in touch with Doctor Greens (Ananya Greein Foods) in Dehri-on-Sone, Bihar — email care@doctorgreens.in or call +91 75201 51551.'
  );

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (mailtoHref) {
      setMailtoHref(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContact(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setMailtoHref(null);
      return;
    }

    const bodyLines = [
      `Full Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.mobile.trim() ? `Mobile: ${values.mobile.trim()}` : 'Mobile: Not provided',
      '',
      values.message.trim(),
    ].join('\n');

    const subject = `Website Enquiry from ${values.name.trim()}`;
    const href = `mailto:${BRAND_DATA.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines)}`;

    setMailtoHref(href);
    window.location.href = href;
  };

  return (
    <div className="flex flex-col w-full py-10 sm:py-16 bg-cream flex-1">
      <Container width="wide">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />

        <div className="mb-8 max-w-2xl">
          <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-2">
            We&apos;d Love to Hear From You
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight mb-3">
            Contact Us
          </h1>
          <p className="font-sans text-base text-charcoal-muted leading-relaxed m-0">
            Get in touch with {BRAND_DATA.name} ({BRAND_DATA.legalName}) for product questions, certificate enquiries, or order help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-forest/10 rounded-2xl p-6 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cream-surface border border-forest/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary-green" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold mb-1">
                  Address
                </p>
                <p className="text-sm font-medium text-forest m-0 leading-relaxed">
                  {BRAND_DATA.location}
                </p>
                <a
                  href={MAP_CONFIG.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary-green hover:underline mt-2"
                >
                  <span>Get directions</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-forest/10 rounded-2xl p-6 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cream-surface border border-forest/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary-green" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${BRAND_DATA.contactEmail}`}
                  className="text-sm font-semibold text-forest hover:text-primary-green hover:underline break-all"
                >
                  {BRAND_DATA.contactEmail}
                </a>
              </div>
            </div>

            <div className="bg-white border border-forest/10 rounded-2xl p-6 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cream-surface border border-forest/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary-green" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold mb-1">
                  Phone
                </p>
                <a
                  href={`tel:${BRAND_DATA.contactPhone.replace(/\s+/g, '')}`}
                  className="text-sm font-semibold text-forest hover:text-primary-green hover:underline"
                >
                  {BRAND_DATA.contactPhone}
                </a>
                <p className="text-xs text-charcoal-muted m-0 mt-1">
                  {BRAND_DATA.workingHours}
                </p>
              </div>
            </div>

            <div className="bg-white border border-forest/10 rounded-2xl p-6 shadow-xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cream-surface border border-forest/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary-green" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold mb-1">
                  Reply Time &amp; Social
                </p>
                <p className="text-sm text-forest font-medium m-0 mb-3">
                  {BUSINESS_EXTENDED.replyTime}
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Doctor Greens on Facebook"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest border border-forest/20 rounded-full px-3 py-1.5 hover:bg-forest hover:text-white transition-colors"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Doctor Greens on Instagram"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest border border-forest/20 rounded-full px-3 py-1.5 hover:bg-forest hover:text-white transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-forest/10 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div>
              <h2 className="font-serif text-2xl font-bold text-forest mb-1">
                Send Us Your Query
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-muted m-0">
                Submitting opens a pre-filled email draft in your mail app—you will still need to press Send there. {BUSINESS_EXTENDED.replyTime}
              </p>
            </div>

            <Input
              label="Full Name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              error={errors.name}
              placeholder="Enter your full name"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                error={errors.email}
                placeholder="you@example.com"
              />

              <Input
                label="Mobile Number"
                name="mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel"
                value={values.mobile}
                onChange={(e) => handleFieldChange('mobile', e.target.value)}
                error={errors.mobile}
                placeholder="Optional 10-digit number"
              />
            </div>

            <Textarea
              label="Your Message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={(e) => handleFieldChange('message', e.target.value)}
              error={errors.message}
              placeholder="Write your query here..."
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={<Send className="w-4 h-4" />}
              iconPosition="end"
              className="w-full sm:w-auto"
            >
              Open Email Draft
            </Button>

            {mailtoHref && (
              <div
                role="status"
                className="rounded-xl bg-sage-light/70 border border-sage/50 p-4 text-xs sm:text-sm text-forest space-y-2"
              >
                <p className="font-semibold m-0">
                  A pre-filled email draft has been opened in your mail app. You still need to press Send in your email client to deliver your query.
                </p>
                <p className="m-0">
                  If your mail app did not open automatically,{' '}
                  <a href={mailtoHref} className="underline font-semibold">
                    click here to open the email draft
                  </a>
                  .
                </p>
              </div>
            )}
          </form>
        </div>

        {/* Embedded Google Map */}
        <div className="bg-white border border-forest/10 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-5 sm:p-6 border-b border-forest/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest m-0">
                Find Us on Google Maps
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-muted m-0 mt-0.5">
                {BRAND_DATA.location}
              </p>
            </div>
            <a
              href={MAP_CONFIG.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest border border-forest/25 rounded-full px-4 py-2 hover:bg-forest hover:text-white transition-colors"
            >
              <span>Open Directions</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <iframe
            title="Doctor Greens Dehri-on-Sone Location Map"
            src={MAP_CONFIG.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-72 sm:h-80 border-0 block"
          />
        </div>
      </Container>
    </div>
  );
};
