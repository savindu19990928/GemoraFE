import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2Icon, LoaderCircleIcon, TriangleAlertIcon } from 'lucide-react';
import { submitContact } from '../../utils/api';
import type { QuoteReason } from '../../types';
import { CONTACT } from '../../data/site';

const REASONS: {value: QuoteReason;label: string;}[] = [
{ value: 'promo', label: 'Quotation — promotional clothing' },
{ value: 'wholesale', label: 'Quotation — wholesale' },
{ value: 'other', label: 'Other inquiry' }];


const labelClass = 'mb-2 block text-[11px] uppercase tracking-[0.18em] text-mist';
const fieldClass =
'w-full border border-steel bg-ink/60 px-4 py-3 text-sm text-cream outline-none transition placeholder:text-mist/50 focus:border-gold focus:ring-1 focus:ring-gold/40';

export function InquiryForm() {
  const [values, setValues] = useState({
    customer_name: '',
    company_name: '',
    reason: 'promo' as QuoteReason,
    email: '',
    mobile_number: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setField = (key: keyof typeof values, value: string) =>
  setValues((prev) => ({ ...prev, [key]: value }) as typeof values);

  /* The contact endpoint stores name, company, reason, email and number. The
     message the visitor typed is carried to the team on WhatsApp so it is not
     lost between the form and the reply. */
  const whatsappHref = useMemo(() => {
    const reasonLabel = REASONS.find((r) => r.value === values.reason)?.label ?? 'Inquiry';
    const body = [
    reasonLabel,
    `Name: ${values.customer_name.trim()}`,
    values.company_name.trim() ? `Company: ${values.company_name.trim()}` : '',
    `Email: ${values.email.trim()}`,
    `Phone: ${values.mobile_number.trim()}`,
    values.message.trim() ? `Message: ${values.message.trim()}` : ''].

    filter(Boolean).
    join('\n');
    return `${CONTACT.whatsappHref}?text=${encodeURIComponent(body)}`;
  }, [values]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!values.customer_name.trim()) next.customer_name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Enter a valid email.';
    if (values.mobile_number.replace(/\D/g, '').length < 9)
    next.mobile_number = 'Enter a reachable number.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('sending');
    try {
      await submitContact({
        customer_name: values.customer_name.trim(),
        company_name: values.company_name.trim() || undefined,
        reason: values.reason,
        email: values.email.trim(),
        mobile_number: values.mobile_number.trim()
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border border-gold/40 bg-coal px-8 py-14 text-center">
        
        <span className="mx-auto flex h-14 w-14 items-center justify-center border border-gold/50 bg-gold/10">
          <CheckCircle2Icon className="h-6 w-6 text-gold" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-light text-cream">Message received</h3>
        <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-mist">
          Thank you. Our team will reply to {values.email} shortly. For anything urgent, WhatsApp us on{' '}
          {CONTACT.whatsapp}.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-block border border-gold px-7 py-3.5 text-[11px] uppercase tracking-widest2 text-gold transition-colors duration-200 hover:bg-gold hover:text-ink">
          
          Continue on WhatsApp
        </a>
      </motion.div>);

  }

  return (
    <form onSubmit={handleSubmit} className="border border-steel bg-coal p-7 sm:p-9" noValidate>
      <h2 className="font-display text-2xl font-light text-cream">Send us a message</h2>
      <p className="mt-2 text-[13px] leading-relaxed text-mist">
        For detailed quotations with sizes, colours and artwork, use the Request for Quote button — it
        opens the full request form.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="c-name">
            Name *
          </label>
          <input
            id="c-name"
            className={fieldClass}
            value={values.customer_name}
            onChange={(e) => setField('customer_name', e.target.value)}
            placeholder="Your full name" />
          
          {errors.customer_name &&
          <p className="mt-2 text-[11px] text-red-400">{errors.customer_name}</p>
          }
        </div>
        <div>
          <label className={labelClass} htmlFor="c-company">
            Company / Organisation
          </label>
          <input
            id="c-company"
            className={fieldClass}
            value={values.company_name}
            onChange={(e) => setField('company_name', e.target.value)}
            placeholder="Optional" />
          
        </div>
        <div>
          <label className={labelClass} htmlFor="c-email">
            Email *
          </label>
          <input
            id="c-email"
            type="email"
            className={fieldClass}
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            placeholder="you@company.lk" />
          
          {errors.email && <p className="mt-2 text-[11px] text-red-400">{errors.email}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="c-phone">
            Phone *
          </label>
          <input
            id="c-phone"
            className={fieldClass}
            value={values.mobile_number}
            onChange={(e) => setField('mobile_number', e.target.value)}
            placeholder="+94 71 000 0000"
            inputMode="tel" />
          
          {errors.mobile_number &&
          <p className="mt-2 text-[11px] text-red-400">{errors.mobile_number}</p>
          }
        </div>
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="c-reason">
          Reason
        </label>
        <select
          id="c-reason"
          className={fieldClass}
          value={values.reason}
          onChange={(e) => setField('reason', e.target.value)}>
          
          {REASONS.map((reason) =>
          <option key={reason.value} value={reason.value}>
              {reason.label}
            </option>
          )}
        </select>
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="c-message">
          Message
        </label>
        <textarea
          id="c-message"
          rows={4}
          className={`${fieldClass} resize-none`}
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
          placeholder="Tell us what you are planning…" />
        
      </div>

      {status === 'error' &&
      <div className="mt-6 flex items-start gap-3 border border-red-500/40 bg-red-500/10 px-4 py-3">
          <TriangleAlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <p className="text-[12px] leading-relaxed text-red-200">
            We couldn&apos;t send that just now. Please try again or reach us on WhatsApp at{' '}
            {CONTACT.whatsapp}.
          </p>
        </div>
      }

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-8 flex w-full items-center justify-center gap-2 border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light disabled:opacity-70">
        
        {status === 'sending' && <LoaderCircleIcon className="h-4 w-4 animate-spin" />}
        {status === 'sending' ? 'Sending' : 'Send Message'}
      </button>
    </form>);

}