import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { CheckIcon, LoaderCircleIcon, PaperclipIcon, TriangleAlertIcon, XIcon } from 'lucide-react';
import { useQuote } from '../contexts/QuoteContext';
import { submitContact } from '../utils/api';
import { popBusy, pushBusy } from '../utils/signals';
import type { QuoteFormValues, QuoteReason } from '../types';
import { CONTACT } from '../data/site';
import { Logo } from './Logo';
import { CrownMark } from './CrownMark';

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
'w-full rounded-none border border-steel bg-ink/60 px-4 py-3 text-sm text-cream outline-none transition-colors duration-200 placeholder:text-mist/50 focus:border-gold focus:ring-1 focus:ring-gold/40';

const EASE = [0.23, 1, 0.32, 1] as const;

/** Form sections cascade in as the dialog settles, one short beat apart. */
const sectionStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } }
};

const sectionItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.26, ease: EASE } }
};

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
    const timer = setTimeout(() => firstFieldRef.current?.focus(), 240);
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

  /* The contact endpoint stores the five identity fields. Everything the
     visitor told us about the garment is carried into a pre-filled WhatsApp
     message so the spec reaches the same team, in their words, not ours. */
  const specLines = useMemo(() => {
    const lines: [string, string][] = [];
    if (values.quantity.trim()) lines.push(['Quantity', values.quantity.trim()]);
    if (values.colors.trim()) lines.push(['Colours', values.colors.trim()]);
    if (sizes.length) lines.push(['Sizes', sizes.join(', ')]);
    if (fileName) lines.push(['Artwork file', fileName]);
    if (values.notes.trim()) lines.push(['Notes', values.notes.trim()]);
    return lines;
  }, [values.quantity, values.colors, values.notes, sizes, fileName]);

  const whatsappHref = useMemo(() => {
    const reasonLabel = REASONS.find((r) => r.value === values.reason)?.label ?? 'Quotation';
    const body = [
    `Quotation request — ${reasonLabel}`,
    `Name: ${values.customer_name.trim()}`,
    values.company_name.trim() ? `Company: ${values.company_name.trim()}` : '',
    `Email: ${values.email.trim()}`,
    `Phone: ${values.mobile_number.trim()}`,
    ...specLines.map(([key, value]) => `${key}: ${value}`)].

    filter(Boolean).
    join('\n');
    return `${CONTACT.whatsappHref}?text=${encodeURIComponent(body)}`;
  }, [values, specLines]);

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
    pushBusy();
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
    } finally {
      popBusy();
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
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 cursor-default bg-black/85 backdrop-blur-sm" />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Request for Quote"
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="relative my-6 w-full max-w-3xl overflow-hidden border border-steel bg-coal shadow-lift">
          
            {/* A gold hairline draws itself across the top as the dialog lands */}
            <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3, delay: 0.12, ease: EASE }}
            className="absolute inset-x-0 top-0 h-px origin-left bg-gold"
            aria-hidden="true" />
          

            <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: 0.06, ease: EASE }}
            className="flex items-start justify-between gap-6 border-b border-steel px-6 py-5 sm:px-8">
            
              <div>
                <Logo size="sm" />
                <h2 className="mt-4 font-display text-2xl font-light text-cream sm:text-3xl">
                  Request for Quote
                </h2>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-mist">
                  No online checkout — every order is priced for you. Share your requirement and our
                  team replies with a detailed quotation, usually within one business day.
                </p>
              </div>
              <motion.button
              whileTap={{ scale: 0.9 }}
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              type="button"
              onClick={closeQuote}
              className="rounded-full border border-steel p-2 text-mist transition-colors duration-200 hover:border-gold hover:text-gold"
              aria-label="Close">
              
                <XIcon className="h-4 w-4" />
              </motion.button>
            </motion.div>

            <AnimatePresence mode="wait">
              {status === 'success' ?
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="px-6 py-14 text-center sm:px-8">
              
                  <div className="relative mx-auto h-16 w-16">
                    {/* Ripple confirms the send landed */}
                    <motion.span
                  initial={{ opacity: 0.5, scale: 0.8 }}
                  animate={{ opacity: 0, scale: 1.8 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-gold/60"
                  aria-hidden="true" />
                
                    <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold">
                  
                      <CrownMark className="h-7 w-8" />
                      <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.22, delay: 0.16, ease: EASE }}
                    className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-gold bg-ink">
                    
                        <CheckIcon className="h-3.5 w-3.5 text-gold" />
                      </motion.span>
                    </motion.div>
                  </div>

                  <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: 0.1, ease: EASE }}
                className="mt-6 font-display text-2xl font-light text-cream">
                
                    Your request is with our team
                  </motion.h3>
                  <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: 0.16, ease: EASE }}
                className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mist">
                
                    Thank you, {values.customer_name.split(' ')[0] || 'there'}. We have your details
                    and will send a detailed quotation to {values.email}.
                    {specLines.length > 0 ?
                ' Send the garment spec below across on WhatsApp and we will price it against your exact requirement.' :
                ` For anything urgent, message us on WhatsApp at ${CONTACT.whatsapp}.`}
                  </motion.p>

                  {specLines.length > 0 &&
              <motion.dl
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: 0.19, ease: EASE }}
                className="mx-auto mt-7 max-w-md space-y-2 border border-steel bg-ink/50 px-5 py-4 text-left">
                
                      {specLines.map(([key, value]) =>
                <div key={key} className="flex gap-3 text-[12px] leading-relaxed">
                          <dt className="w-24 shrink-0 uppercase tracking-[0.14em] text-mist">
                            {key}
                          </dt>
                          <dd className="min-w-0 flex-1 break-words text-cream/85">{value}</dd>
                        </div>
                )}
                    </motion.dl>
              }

                  <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: 0.22, ease: EASE }}
                className="mt-8 flex flex-wrap justify-center gap-3">
                
                    <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-gold bg-gold px-6 py-3 text-[11px] uppercase tracking-widest2 text-ink transition-colors duration-200 hover:bg-gold-light">
                  
                      {specLines.length > 0 ? 'Send Spec on WhatsApp' : 'WhatsApp Us'}
                    </motion.a>
                    <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={closeQuote}
                  className="border border-steel px-6 py-3 text-[11px] uppercase tracking-widest2 text-cream transition-colors duration-200 hover:border-gold hover:text-gold">
                  
                      Close
                    </motion.button>
                  </motion.div>
                </motion.div> :

            <motion.form
              key="form"
              onSubmit={handleSubmit}
              variants={sectionStagger}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2, ease: 'easeOut' } }}
              className="px-6 py-6 sm:px-8 sm:py-8"
              noValidate>
              
                  <motion.fieldset variants={sectionItem} className="mb-7">
                    <legend className={labelClass}>What do you need a quote for?</legend>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {REASONS.map((reason) => {
                    const active = values.reason === reason.value;
                    return (
                      <motion.button
                        key={reason.value}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.12, ease: 'easeOut' }}
                        type="button"
                        onClick={() => setField('reason', reason.value)}
                        aria-pressed={active}
                        className={`relative border px-4 py-3 text-left transition-colors duration-200 ${
                        active ? 'border-transparent' : 'border-steel bg-ink/40 hover:border-mist/50'}`
                        }>
                        
                            {active &&
                        <motion.span
                          layoutId="quote-reason-active"
                          transition={{ duration: 0.25, ease: EASE }}
                          className="absolute inset-0 border border-gold bg-gold/10"
                          aria-hidden="true" />

                        }
                            <span className="relative block">
                              <span
                            className={`block text-[13px] font-medium transition-colors duration-200 ${
                            active ? 'text-gold' : 'text-cream'}`
                            }>
                            
                                {reason.label}
                              </span>
                              <span className="mt-1 block text-[11px] leading-snug text-mist">
                                {reason.hint}
                              </span>
                            </span>
                          </motion.button>);

                  })}
                    </div>
                  </motion.fieldset>

                  <motion.div variants={sectionItem} className="grid gap-5 sm:grid-cols-2">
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
                  
                      <FieldError message={errors.customer_name} />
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
                  
                      <FieldError message={errors.mobile_number} />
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
                  
                      <FieldError message={errors.email} />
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
                  </motion.div>

                  <motion.div variants={sectionItem} className="mt-6">
                    <span className={labelClass}>Sizes required</span>
                    <div className="flex flex-wrap gap-2">
                      {SIZE_OPTIONS.map((size) => {
                    const active = sizes.includes(size);
                    return (
                      <motion.button
                        key={size}
                        whileTap={{ scale: 0.92 }}
                        transition={{ duration: 0.12, ease: 'easeOut' }}
                        type="button"
                        onClick={() => toggleSize(size)}
                        aria-pressed={active}
                        className={`min-w-[52px] border px-3 py-2 text-[12px] tracking-wide transition-colors duration-200 ${
                        active ?
                        'border-gold bg-gold text-ink' :
                        'border-steel text-mist hover:border-gold/60 hover:text-cream'}`
                        }>
                        
                            {size}
                          </motion.button>);

                  })}
                    </div>
                    <AnimatePresence initial={false}>
                      {sizesLabel &&
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="mt-2 overflow-hidden text-[11px] text-mist">
                    
                          Selected: {sizesLabel}
                        </motion.p>
                  }
                    </AnimatePresence>
                  </motion.div>

                  <motion.div variants={sectionItem} className="mt-6">
                    <span className={labelClass}>Upload logo or artwork</span>
                    <label className="flex cursor-pointer items-center justify-between border border-dashed border-steel bg-ink/40 px-4 py-4 transition-colors duration-200 hover:border-gold/60">
                      <span className="flex items-center gap-3 text-[13px] text-mist">
                        <PaperclipIcon className="h-4 w-4 text-gold" />
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                        key={fileName || 'placeholder'}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className={fileName ? 'text-cream' : ''}>
                        
                            {fileName || 'AI, PDF, PSD, SVG or high-resolution PNG'}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <span className="text-[11px] uppercase tracking-widest2 text-gold">Browse</span>
                      <input
                    type="file"
                    className="hidden"
                    accept=".ai,.pdf,.psd,.svg,.png,.jpg,.jpeg"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
                  
                    </label>
                    <p className="mt-2 text-[11px] leading-relaxed text-mist/80">
                      We note the file name with your request and collect the artwork itself over
                      WhatsApp or email when we reply.
                    </p>
                  </motion.div>

                  <motion.div variants={sectionItem} className="mt-6">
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
                
                  </motion.div>

                  <AnimatePresence>
                    {status === 'error' &&
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="mt-6 flex items-start gap-3 overflow-hidden border border-red-500/40 bg-red-500/10 px-4 py-3">
                  
                        <TriangleAlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        <p className="text-[12px] leading-relaxed text-red-200">
                          We couldn&apos;t send your request just now. Please try again, or reach us
                          directly on WhatsApp at {CONTACT.whatsapp} or {CONTACT.email}.
                        </p>
                      </motion.div>
                }
                  </AnimatePresence>

                  <motion.div
                variants={sectionItem}
                className="mt-8 flex flex-col gap-4 border-t border-steel pt-6 sm:flex-row sm:items-center sm:justify-between">
                
                    <p className="text-[11px] leading-relaxed text-mist">
                      We reply with pricing, fabric options and a production timeline. No payment is
                      taken online.
                    </p>
                    <motion.button
                  whileTap={{ scale: status === 'sending' ? 1 : 0.97 }}
                  transition={{ duration: 0.12, ease: 'easeOut' }}
                  type="submit"
                  disabled={status === 'sending'}
                  className="relative flex min-w-[190px] items-center justify-center gap-2 overflow-hidden border border-gold bg-gold px-8 py-3.5 text-[11px] uppercase tracking-widest2 text-ink transition-colors duration-200 hover:bg-gold-light disabled:cursor-not-allowed">
                  
                      {/* Light sweeps across the button while the request is in flight */}
                      {status === 'sending' &&
                  <motion.span
                    animate={{ x: ['-120%', '120%'] }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-y-0 w-1/2 bg-cream/30"
                    aria-hidden="true" />

                  }
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                      key={status === 'sending' ? 'sending' : 'idle'}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="relative flex items-center gap-2">
                      
                          {status === 'sending' ?
                      <>
                              <LoaderCircleIcon className="h-4 w-4 animate-spin" />
                              Sending
                            </> :

                      'Send Request'
                      }
                        </motion.span>
                      </AnimatePresence>
                    </motion.button>
                  </motion.div>
                </motion.form>
            }
            </AnimatePresence>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}

function FieldError({ message }: {message?: string;}) {
  return (
    <AnimatePresence initial={false}>
      {message &&
      <motion.p
        initial={{ opacity: 0, y: -6, height: 0 }}
        animate={{ opacity: 1, y: 0, height: 'auto' }}
        exit={{ opacity: 0, y: -6, height: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="mt-2 overflow-hidden text-[11px] text-red-400">
        
          {message}
        </motion.p>
      }
    </AnimatePresence>);

}