import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Mail, Phone, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  JURISDICTIONS,
  REGION_SHOWCASES,
  getJurisdictionBySlug,
} from '../data/jurisdictions';
import { EASE_LUX, SPRING_SNAPPY } from './MotionPrimitives';

interface ContactFormProps {
  defaultCountrySlug?: string;
  defaultEntityStructure?: string;
  defaultStateName?: string;
  compactHeader?: boolean;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  countrySlug: string;
  stateName: string;
  entityStructure: string;
  serviceScope: string;
  companyName: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const BSG_CONTACT_EMAIL = 'contact@bizsetupglobal.com';
const BSG_CONTACT_PHONE_DISPLAY = '+91 90087 42316';
const BSG_CONTACT_PHONE_TEL = '+919008742316';
const BSG_CONTACT_WHATSAPP = '919008742316';

const SERVICE_OPTIONS = [
  'Company Incorporation',
  'Global Business Setup & Expansion',
  'Tax Advisory (Direct, GST & International Tax)',
  'Accounting & Financial Reporting',
  'Audit & Assurance',
  'Corporate Compliance (MCA / ROC / Global Filings)',
  'FEMA / RBI ODI & FDI Structuring',
  'Payroll & Labour Compliance',
];

export function ContactForm({
  defaultCountrySlug = 'india',
  defaultEntityStructure = '',
  defaultStateName = '',
  compactHeader = false,
}: ContactFormProps) {
  const initialCountry = getJurisdictionBySlug(defaultCountrySlug) || JURISDICTIONS[0];
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    countrySlug: initialCountry.slug,
    stateName: defaultStateName || initialCountry.states[0]?.name || '',
    entityStructure: defaultEntityStructure || initialCountry.entityTypes[0]?.name || '',
    serviceScope: SERVICE_OPTIONS[0],
    companyName: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedCountry = useMemo(
    () => getJurisdictionBySlug(form.countrySlug) || JURISDICTIONS[0],
    [form.countrySlug]
  );

  useEffect(() => {
    const matchedCountry = getJurisdictionBySlug(defaultCountrySlug);
    if (!matchedCountry) return;

    const validEntity = defaultEntityStructure
      ? matchedCountry.entityTypes.find((e) => e.name === defaultEntityStructure)?.name ||
        matchedCountry.entityTypes[0]?.name ||
        ''
      : matchedCountry.entityTypes[0]?.name || '';

    const validState = defaultStateName
      ? matchedCountry.states.find((s) => s.name === defaultStateName)?.name ||
        matchedCountry.states[0]?.name ||
        ''
      : matchedCountry.states[0]?.name || '';

    setForm((prev) => ({
      ...prev,
      countrySlug: matchedCountry.slug,
      stateName: validState,
      entityStructure: validEntity,
    }));
  }, [defaultCountrySlug, defaultEntityStructure, defaultStateName]);

  const handleCountryChange = (newSlug: string) => {
    const nextCountry = getJurisdictionBySlug(newSlug);
    setForm((prev) => ({
      ...prev,
      countrySlug: newSlug,
      stateName: nextCountry?.states[0]?.name || '',
      entityStructure: nextCountry?.entityTypes[0]?.name || '',
    }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    const cleanPhone = form.phone.replace(/[\s\-().+]/g, '');
    if (cleanPhone.length < 7 || cleanPhone.length > 15 || !/^\d+$/.test(cleanPhone)) {
      nextErrors.phone =
        'Enter a valid phone / WhatsApp number with country code (e.g. +91 98200 12345).';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message =
        'Please briefly describe your business model, ownership, or target timeline (min 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          companyName: form.companyName.trim(),
          countrySlug: form.countrySlug,
          stateName: form.stateName,
          entityStructure: form.entityStructure,
          serviceScope: form.serviceScope,
          message: form.message.trim(),
          companyWebsite,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        referenceId?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (payload.fieldErrors && Object.keys(payload.fieldErrors).length > 0) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error ||
            `Could not submit right now. You can also reach us directly at ${BSG_CONTACT_EMAIL} or ${BSG_CONTACT_PHONE_DISPLAY}.`
        );
        return;
      }

      setSubmittedRef(payload.referenceId || `BSG-${selectedCountry.isoCode}`);
    } catch {
      setSubmitError(
        `Network error while sending your enquiry. Please retry or reach us directly at ${BSG_CONTACT_EMAIL} or ${BSG_CONTACT_PHONE_DISPLAY}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmitError(null);
    setCompanyWebsite('');
    setForm((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      message: '',
    }));
  };

  const directSummaryText = useMemo(() => {
    if (!submittedRef) return '';
    return [
      `Hello BSG BizSetupGlobal Team,`,
      `Reference: ${submittedRef}`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Target Market: ${selectedCountry.name}${form.stateName ? ` (${form.stateName})` : ''}`,
      `Entity: ${form.entityStructure || 'General Market Advisory'}`,
      `Service: ${form.serviceScope}`,
      `Query: ${form.message}`,
    ].join('\n');
  }, [
    submittedRef,
    form.fullName,
    form.email,
    form.phone,
    form.stateName,
    form.entityStructure,
    form.serviceScope,
    form.message,
    selectedCountry.name,
  ]);

  return (
    <AnimatePresence mode="wait">
      {submittedRef ? (
        <motion.div
          key="confirmation-receipt"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -8 }}
          transition={{ duration: 0.35, ease: EASE_LUX }}
          className="relative rounded-2xl border border-[#C9A45C]/45 bg-[#FFFFFF] dark:bg-[#102B49] p-7 sm:p-9 overflow-hidden shadow-lg"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
          />
          <div className="flex items-start gap-4">
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ ...SPRING_SNAPPY, delay: 0.1 }}
              className="shrink-0 mt-0.5"
            >
              <CheckCircle2
                className="w-6 h-6 text-[#C9A45C] dark:text-[#E5C987]"
                aria-hidden="true"
              />
            </motion.div>
            <div className="space-y-5 w-full">
              <div>
                <p className="font-mono text-xs font-semibold text-[#C9A45C] dark:text-[#E5C987]">
                  Enquiry Logged · Reference {submittedRef}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                  Advisory brief received for {selectedCountry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#263445] dark:text-[#FFFFFF]/80">
                  Thank you, {form.fullName}. A Chartered Accountant from our {selectedCountry.name} desk will reply to{' '}
                  <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">{form.email}</span> within 1 business day with incorporation steps, statutory fee clarity, and compliance guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#0B1D33]/10 dark:border-white/12 text-sm">
                <div>
                  <span className="block text-xs text-[#263445]/70 dark:text-[#FFFFFF]/65">
                    Target Market &amp; Hub
                  </span>
                  <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                    {selectedCountry.flag} {selectedCountry.name}
                    {form.stateName ? ` · ${form.stateName}` : ''}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#263445]/70 dark:text-[#FFFFFF]/65">
                    Entity Structure
                  </span>
                  <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                    {form.entityStructure || 'General Market Advisory'}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#263445]/70 dark:text-[#FFFFFF]/65">
                    Service Scope
                  </span>
                  <span className="font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                    {form.serviceScope}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#0B1D33]/10 dark:border-white/12 space-y-3">
                <p className="text-xs font-medium text-[#263445]/75 dark:text-[#FFFFFF]/70">
                  Routed to our advisory desk ({BSG_CONTACT_EMAIL} · {BSG_CONTACT_PHONE_DISPLAY}). Need an immediate response?
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`https://wa.me/${BSG_CONTACT_WHATSAPP}?text=${encodeURIComponent(directSummaryText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0B1D33] text-[#FFFFFF] hover:bg-[#102B49] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] dark:text-[#0B1D33] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp {BSG_CONTACT_PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={`tel:${BSG_CONTACT_PHONE_TEL}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#0B1D33]/20 dark:border-white/15 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#9A742B] dark:text-[#E5C987]" aria-hidden="true" />
                    <span>Call Desk</span>
                  </a>
                  <a
                    href={`mailto:${BSG_CONTACT_EMAIL}?subject=${encodeURIComponent(`[${submittedRef}] ${selectedCountry.name} — ${form.serviceScope}`)}&body=${encodeURIComponent(directSummaryText)}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#0B1D33]/20 dark:border-white/15 text-[#0B1D33] dark:text-[#FFFFFF] hover:border-[#C9A45C] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#9A742B] dark:text-[#E5C987]" aria-hidden="true" />
                    <span>Email {BSG_CONTACT_EMAIL}</span>
                  </a>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0B1D33] dark:text-[#E5C987] border border-[#0B1D33]/20 dark:border-[#C9A45C]/40 rounded-lg hover:bg-[#F5F7FA] dark:hover:bg-white/5 transition-colors"
                  >
                    Submit Another Enquiry
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="enquiry-form"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: EASE_LUX }}
          onSubmit={handleSubmit}
          noValidate
          className="relative rounded-2xl border border-[#0B1D33]/12 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#102B49] backdrop-blur-md p-6 sm:p-8 space-y-6 overflow-hidden shadow-sm transition-colors duration-300"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C]/75 to-transparent"
          />

          {!compactHeader && (
            <div className="space-y-1.5 pb-5 border-b border-[#0B1D33]/10 dark:border-white/10">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0B1D33] dark:text-[#FFFFFF]">
                Configure Your Advisory Brief
              </h3>
              <p className="text-sm text-[#263445]/85 dark:text-[#FFFFFF]/75">
                Select any of our 18 global markets and preferred state or zone to receive a written CA fee schedule and compliance roadmap.
              </p>
            </div>
          )}

          {/* Hidden honeypot field for automated spam filtering */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="bsg-company-website">Company Website</label>
            <input
              id="bsg-company-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="bsg-full-name"
                className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
              >
                Full Name <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="bsg-full-name"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, fullName: e.target.value }));
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Your full name"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] placeholder:text-[#263445]/50 dark:placeholder:text-[#FFFFFF]/45 border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C] ${
                  errors.fullName
                    ? 'border-red-500'
                    : 'border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70'
                }`}
              />
              <AnimatePresence>
                {errors.fullName && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label
                htmlFor="bsg-email"
                className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
              >
                Work Email <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="bsg-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@company.com"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] placeholder:text-[#263445]/50 dark:placeholder:text-[#FFFFFF]/45 border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C] ${
                  errors.email
                    ? 'border-red-500'
                    : 'border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70'
                }`}
              />
              <AnimatePresence>
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label
                htmlFor="bsg-phone"
                className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
              >
                Phone / WhatsApp <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="bsg-phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, phone: e.target.value }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="+91 98200 12345"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] placeholder:text-[#263445]/50 dark:placeholder:text-[#FFFFFF]/45 border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C] ${
                  errors.phone
                    ? 'border-red-500'
                    : 'border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70'
                }`}
              />
              <AnimatePresence>
                {errors.phone && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label
                htmlFor="bsg-company"
                className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
              >
                Existing or Proposed Company Name
              </label>
              <input
                id="bsg-company"
                type="text"
                autoComplete="organization"
                value={form.companyName}
                onChange={(e) => setForm((prev) => ({ ...prev, companyName: e.target.value }))}
                placeholder="Optional entity name"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] placeholder:text-[#263445]/50 dark:placeholder:text-[#FFFFFF]/45 border border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C]"
              />
            </div>

            <div>
              <label
                htmlFor="bsg-country"
                className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
              >
                Target Jurisdiction (18 Markets)
              </label>
              <select
                id="bsg-country"
                value={form.countrySlug}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] border border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C]"
              >
                {REGION_SHOWCASES.map((region) => (
                  <optgroup key={region.code} label={`${region.name} (${region.code})`}>
                    {region.countrySlugs.map((slug) => {
                      const j = getJurisdictionBySlug(slug);
                      if (!j) return null;
                      return (
                        <option key={`${region.code}-${j.slug}`} value={j.slug}>
                          {j.flag} {j.name}
                        </option>
                      );
                    })}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="bsg-entity"
                className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
              >
                Preferred Entity Structure
              </label>
              <select
                id="bsg-entity"
                value={form.entityStructure}
                onChange={(e) => setForm((prev) => ({ ...prev, entityStructure: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] border border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C]"
              >
                {selectedCountry.entityTypes.map((ent) => (
                  <option key={ent.name} value={ent.name}>
                    {ent.name} ({ent.shortCode})
                  </option>
                ))}
                <option value="Recommend optimal entity structure">
                  Not sure — recommend optimal entity structure
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {selectedCountry.states.length > 0 && (
              <div>
                <label
                  htmlFor="bsg-state"
                  className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
                >
                  Preferred {selectedCountry.subdivisionLabel}
                </label>
                <select
                  id="bsg-state"
                  value={form.stateName}
                  onChange={(e) => setForm((prev) => ({ ...prev, stateName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] border border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C]"
                >
                  {selectedCountry.states.map((st) => (
                    <option key={st.id} value={st.name}>
                      {st.name} ({st.hubCity})
                    </option>
                  ))}
                  <option value="Recommend optimal state / zone">
                    Not sure — recommend optimal hub
                  </option>
                </select>
              </div>
            )}

            <div className={selectedCountry.states.length > 0 ? '' : 'sm:col-span-2'}>
              <label
                htmlFor="bsg-service"
                className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
              >
                Service Required
              </label>
              <select
                id="bsg-service"
                value={form.serviceScope}
                onChange={(e) => setForm((prev) => ({ ...prev, serviceScope: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] border border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C]"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="bsg-message"
              className="block text-xs font-medium text-[#263445] dark:text-[#FFFFFF]/85 mb-1.5"
            >
              Requirement &amp; Timeline <span className="text-red-600 dark:text-red-400">*</span>
            </label>
            <textarea
              id="bsg-message"
              rows={4}
              value={form.message}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, message: e.target.value }));
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder={`Briefly share your ownership structure (e.g. individual founders, holding entity, or corporate subsidiary), business activity, and timeline for ${selectedCountry.name}...`}
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F5F7FA] dark:bg-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] placeholder:text-[#263445]/50 dark:placeholder:text-[#FFFFFF]/45 border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A45C] ${
                errors.message
                  ? 'border-red-500'
                  : 'border-[#0B1D33]/15 dark:border-white/12 hover:border-[#C9A45C]/70'
              }`}
            />
            <AnimatePresence>
              {errors.message && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {submitError && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-50 dark:bg-red-950/35 px-4 py-3 text-xs sm:text-sm text-red-700 dark:text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4 pt-2">
            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.025, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#FFFFFF] dark:text-[#0B1D33] bg-[#0B1D33] hover:bg-[#102B49] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987] hover:shadow-[0_10px_24px_-8px_rgba(11,29,51,0.35)] disabled:opacity-60 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#102B49]"
            >
              <span>{submitting ? 'Submitting Enquiry…' : 'Submit Business Enquiry'}</span>
              <ArrowRight className="w-4 h-4 text-[#E5C987] dark:text-[#0B1D33]" aria-hidden="true" />
            </motion.button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
