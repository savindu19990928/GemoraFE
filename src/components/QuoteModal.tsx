import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2Icon,
  LoaderCircleIcon,
  PaperclipIcon,
  TriangleAlertIcon,
  XIcon } from
'lucide-react';
import { useQuote } from '../contexts/QuoteContext';
import { submitContact } from '../utils/api';
import type { QuoteFormValues, QuoteReason } from '../types';
import { CONTACT } from '../data/site';
import { Logo } from './Logo';

const REASONS: {value: QuoteReason;label: string;hint: string;}[] = [
{ value: 'promo', label: 'Promotional clothing', hint: 'Branded tees, event & campaign apparel' },
{ value: 'wholesale', label: 'Wholesale', hint: 'High-volume production & repeat supply' },
{ value: 'other', label: 'Other inquiry', hint: 'Samples, partnerships, general questions' }];


const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

const emptyValues: QuoteFormValues = {
  customer_name: '',
  company_name: '',
  reason: 'promo',
  email: '',
  mobile_number: '',
  quantity: '',
  colors: '',
  sizes: '',
  artwork: '',
  notes: ''
};

const labelClass = 'mb-2 block text-[11px] uppercase tracking-[0.18em] text-mist';
const fieldClass =
'w-full rounded-none border border-steel bg-ink/60 px-4 py-3 text-sm text-cream outline-none transition placeholder:text-mist/50 focus:border-gold focus:ring-1 focus:ring-gold/40';

export function QuoteModal() {
  const { isOpen, closeQuote, prefill } = useQuote();
  const [values, setValues] = useState<QuoteFormValues>(emptyValues);
  const [sizes, setSizes] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState('');
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStatus('idle');
    setErrors({});
    setFileName('');
    setSizes([]);
    setValues({
      ...emptyValues,
      reason: prefill.reason ?? 'promo',
      notes: prefill.product ? `Interested in: ${prefill.product}` : prefill.notes ?? ''
    });
    const timer = setTimeout(() => firstFieldRef.current?.focus(), 120);
    return () => clearTimeout(timer);
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuote();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeQuote]);

  const sizesLabel = useMemo(() => sizes.join(', '), [sizes]);

  const setField = (key: keyof QuoteFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }) as QuoteFormValues);
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const toggleSize = (size: string) => {
    setSizes((prev) => prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!values.customer_name.trim()) next.customer_name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    next.email = 'Enter a valid email address.';
    if (values.mobile_number.replace(/\D/g, '').length < 9)
    next.mobile_number = 'Enter a reachable contact number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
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

  return (
    <AnimatePresence>
      {isOpen &&
      <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-4 sm:p-6">
          <motion.button
          type="button"
          aria-label="Close quote request"
          onClick={closeQuote}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 cursor-default bg-black/85 backdrop-blur-sm" />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Request a quotation"
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative my-6 w-full max-w-3xl border border-steel bg-coal shadow-lift">
          
            <div className="flex items-start justify-between gap-6 border-b border-steel px-6 py-5 sm:px-8">
              <div>
                <Logo size="sm" />
                <h2 className="mt-4 font-display text-2xl font-light text-cream sm:text-3xl">
                  Request a Quotation
                </h2>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-mist">
                  No online checkout — every order is priced for you. Share your requirement and our
                  team replies with a detailed quotation, usually within one business day.
                </p>
              </div>
              <button
              type="button"
              onClick={closeQuote}
              className="rounded-full border border-steel p-2 text-mist transition hover:border-gold hover:text-gold"
              aria-label="Close">
              
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            {status === 'success' ?
          <div className="px-6 py-14 text-center sm:px-8">
                <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
              
                  <CheckCircle2Icon className="h-8 w-8 text-gold" />
                </motion.div>
                <h3 className="mt-6 font-display text-2xl font-light text-cream">
                  Your request is with our team
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mist">
                  Thank you, {values.customer_name.split(' ')[0] || 'there'}. We have your details and
                  will send a detailed quotation to {values.email}. For anything urgent, message us on
                  WhatsApp at {CONTACT.whatsapp}.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="border border-gold bg-gold px-6 py-3 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light">
                
                    WhatsApp Us
                  </a>
                  <button
                type="button"
                onClick={closeQuote}
                className="border border-steel px-6 py-3 text-[11px] uppercase tracking-widest2 text-cream transition hover:border-gold hover:text-gold">
                
                    Close
                  </button>
                </div>
              </div> :

          <form onSubmit={handleSubmit} className="px-6 py-6 sm:px-8 sm:py-8" noValidate>
                <fieldset className="mb-7">
                  <legend className={labelClass}>What do you need a quote for?</legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {REASONS.map((reason) => {
                  const active = values.reason === reason.value;
                  return (
                    <button
                      key={reason.value}
                      type="button"
                      onClick={() => setField('reason', reason.value)}
                      aria-pressed={active}
                      className={`border px-4 py-3 text-left transition ${
                      active ?
                      'border-gold bg-gold/10' :
                      'border-steel bg-ink/40 hover:border-mist/50'}`
                      }>
                      
                          <span
                        className={`block text-[13px] font-medium ${
                        active ? 'text-gold' : 'text-cream'}`
                        }>
                        
                            {reason.label}
                          </span>
                          <span className="mt-1 block text-[11px] leading-snug text-mist">
                            {reason.hint}
                          </span>
                        </button>);

                })}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="q-name">
                      Name *
                    </label>
                    <input
                  ref={firstFieldRef}
                  id="q-name"
                  className={fieldClass}
                  value={values.customer_name}
                  onChange={(e) => setField('customer_name', e.target.value)}
                  placeholder="Jane Doe"
                  aria-invalid={Boolean(errors.customer_name)} />
                
                    {errors.customer_name &&
                <p className="mt-2 text-[11px] text-red-400">{errors.customer_name}</p>
                }
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="q-company">
                      Company / Organisation
                    </label>
                    <input
                  id="q-company"
                  className={fieldClass}
                  value={values.company_name}
                  onChange={(e) => setField('company_name', e.target.value)}
                  placeholder="Optional" />
                
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="q-phone">
                      Phone number *
                    </label>
                    <input
                  id="q-phone"
                  className={fieldClass}
                  value={values.mobile_number}
                  onChange={(e) => setField('mobile_number', e.target.value)}
                  placeholder="+94 71 000 0000"
                  inputMode="tel"
                  aria-invalid={Boolean(errors.mobile_number)} />
                
                    {errors.mobile_number &&
                <p className="mt-2 text-[11px] text-red-400">{errors.mobile_number}</p>
                }
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="q-email">
                      Email *
                    </label>
                    <input
                  id="q-email"
                  type="email"
                  className={fieldClass}
                  value={values.email}
                  onChange={(e) => setField('email', e.target.value)}
                  placeholder="you@company.lk"
                  aria-invalid={Boolean(errors.email)} />
                
                    {errors.email && <p className="mt-2 text-[11px] text-red-400">{errors.email}</p>}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="q-qty">
                      Number of T-shirts needed
                    </label>
                    <input
                  id="q-qty"
                  className={fieldClass}
                  value={values.quantity}
                  onChange={(e) => setField('quantity', e.target.value)}
                  placeholder="e.g. 250"
                  inputMode="numeric" />
                
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="q-colors">
                      Preferred colours
                    </label>
                    <input
                  id="q-colors"
                  className={fieldClass}
                  value={values.colors}
                  onChange={(e) => setField('colors', e.target.value)}
                  placeholder="Black, navy, white" />
                
                  </div>
                </div>

                <div className="mt-6">
                  <span className={labelClass}>Sizes required</span>
                  <div className="flex flex-wrap gap-2">
                    {SIZE_OPTIONS.map((size) => {
                  const active = sizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      aria-pressed={active}
                      className={`min-w-[52px] border px-3 py-2 text-[12px] tracking-wide transition ${
                      active ?
                      'border-gold bg-gold text-ink' :
                      'border-steel text-mist hover:border-gold/60 hover:text-cream'}`
                      }>
                      
                          {size}
                        </button>);

                })}
                  </div>
                  {sizesLabel &&
              <p className="mt-2 text-[11px] text-mist">Selected: {sizesLabel}</p>
              }
                </div>

                <div className="mt-6">
                  <span className={labelClass}>Upload logo or artwork</span>
                  <label className="flex cursor-pointer items-center justify-between border border-dashed border-steel bg-ink/40 px-4 py-4 transition hover:border-gold/60">
                    <span className="flex items-center gap-3 text-[13px] text-mist">
                      <PaperclipIcon className="h-4 w-4 text-gold" />
                      {fileName || 'AI, PDF, PSD, SVG or high-resolution PNG'}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest2 text-gold">Browse</span>
                    <input
                  type="file"
                  className="hidden"
                  accept=".ai,.pdf,.psd,.svg,.png,.jpg,.jpeg"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
                
                  </label>
                </div>

                <div className="mt-6">
                  <label className={labelClass} htmlFor="q-notes">
                    Additional requirements
                  </label>
                  <textarea
                id="q-notes"
                rows={4}
                className={`${fieldClass} resize-none`}
                value={values.notes}
                onChange={(e) => setField('notes', e.target.value)}
                placeholder="Print placement, fabric weight, delivery date, packaging preferences…" />
              
                </div>

                {status === 'error' &&
            <div className="mt-6 flex items-start gap-3 border border-red-500/40 bg-red-500/10 px-4 py-3">
                    <TriangleAlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <p className="text-[12px] leading-relaxed text-red-200">
                      We couldn&apos;t send your request just now. Please try again, or reach us
                      directly on WhatsApp at {CONTACT.whatsapp} or {CONTACT.email}.
                    </p>
                  </div>
            }

                <div className="mt-8 flex flex-col gap-4 border-t border-steel pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] leading-relaxed text-mist">
                    We reply with pricing, fabric options and a production timeline. No payment is
                    taken online.
                  </p>
                  <button
                type="submit"
                disabled={status === 'sending'}
                className="flex items-center justify-center gap-2 border border-gold bg-gold px-8 py-3.5 text-[11px] uppercase tracking-widest2 text-ink transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-70">
                
                    {status === 'sending' && <LoaderCircleIcon className="h-4 w-4 animate-spin" />}
                    {status === 'sending' ? 'Sending' : 'Send Request'}
                  </button>
                </div>
              </form>
          }
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}