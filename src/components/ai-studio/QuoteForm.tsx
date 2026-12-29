'use client';

import { FormEvent, useMemo, useState } from 'react';
import { AI_STUDIO_PATH } from '@/lib/ai-studio/content';
import { whatsappUrl } from '@/lib/ai-studio/whatsapp';
import { useAiLang } from './AiLang';

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  companySize: string;
  service: string;
  software: string;
  process: string;
  budget: string;
  notes: string;
  consent: boolean;
};

const initial: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  industry: '',
  companySize: '',
  service: '',
  software: '',
  process: '',
  budget: '',
  notes: '',
  consent: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fieldClass() {
  return 'mt-1.5 w-full rounded-[0.9rem] border border-[#E3EBE7] bg-white px-3 py-2.5 text-sm text-[#12201C] outline-none focus:border-[#0C3F34]';
}

export default function QuoteForm() {
  const { copy } = useAiLang();
  const { ui, quoteOptions } = copy;
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [prepared, setPrepared] = useState<string | null>(null);

  const set = (key: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const message = useMemo(() => {
    return [
      ui.messageIntro,
      '',
      `${ui.messageName}: ${form.name}`,
      `${ui.messageCompany}: ${form.company}`,
      `${ui.messageEmail}: ${form.email}`,
      `${ui.messagePhone}: ${form.phone}`,
      `${ui.messageIndustry}: ${quoteOptions.industries[Number(form.industry)] ?? form.industry}`,
      `${ui.messageSize}: ${form.companySize}`,
      `${ui.messageService}: ${quoteOptions.services[Number(form.service)] ?? form.service}`,
      `${ui.messageSoftware}: ${form.software}`,
      `${ui.messageProcess}: ${form.process}`,
      `${ui.messageBudget}: ${quoteOptions.budgets[Number(form.budget)] ?? form.budget}`,
      form.notes ? `${ui.messageNotes}: ${form.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }, [form, quoteOptions, ui]);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = ui.errorName;
    if (!form.company.trim()) next.company = ui.errorCompany;
    if (!EMAIL_RE.test(form.email.trim())) next.email = ui.errorEmail;
    if (form.phone.replace(/\D/g, '').length < 10) next.phone = ui.errorPhone;
    if (!form.industry) next.industry = ui.errorIndustry;
    if (!form.companySize) next.companySize = ui.errorSize;
    if (!form.service) next.service = ui.errorService;
    if (!form.software.trim()) next.software = ui.errorSoftware;
    if (!form.process.trim()) next.process = ui.errorProcess;
    if (!form.budget) next.budget = ui.errorBudget;
    if (!form.consent) next.consent = ui.errorConsent;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPrepared(message);
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="border-b border-[#E3EBE7] bg-[#F4F8F6] py-20 md:py-28">
      <div className="ai-wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="ai-kicker">{ui.contactKicker}</p>
          <h2 className="ai-display mt-4 text-[2rem] font-semibold leading-[1.1] md:text-[2.6rem]">
            {ui.contactHeading}
          </h2>
          <p className="mt-5 text-[#5F6F69]">{ui.contactLede}</p>
          <p className="mt-4 text-sm text-[#5F6F69]">{ui.contactNote}</p>
        </div>

        <form onSubmit={onSubmit} className="ai-card border border-[#E3EBE7] bg-white p-5 md:p-8" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              {ui.name}
              <input className={fieldClass()} value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
              {errors.name && <span className="mt-1 block text-xs text-[#B94335]">{errors.name}</span>}
            </label>
            <label className="text-sm">
              {ui.company}
              <input className={fieldClass()} value={form.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" />
              {errors.company && <span className="mt-1 block text-xs text-[#B94335]">{errors.company}</span>}
            </label>
            <label className="text-sm">
              {ui.email}
              <input className={fieldClass()} type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
              {errors.email && <span className="mt-1 block text-xs text-[#B94335]">{errors.email}</span>}
            </label>
            <label className="text-sm">
              {ui.phone}
              <input className={fieldClass()} type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />
              {errors.phone && <span className="mt-1 block text-xs text-[#B94335]">{errors.phone}</span>}
            </label>
            <label className="text-sm">
              {ui.industry}
              <select className={fieldClass()} value={form.industry} onChange={(e) => set('industry', e.target.value)}>
                <option value="">{ui.select}</option>
                {quoteOptions.industries.map((item, index) => (
                  <option key={item} value={String(index)}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.industry && <span className="mt-1 block text-xs text-[#B94335]">{errors.industry}</span>}
            </label>
            <label className="text-sm">
              {ui.companySize}
              <select className={fieldClass()} value={form.companySize} onChange={(e) => set('companySize', e.target.value)}>
                <option value="">{ui.select}</option>
                {quoteOptions.companySizes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              {errors.companySize && <span className="mt-1 block text-xs text-[#B94335]">{errors.companySize}</span>}
            </label>
            <label className="text-sm sm:col-span-2">
              {ui.serviceRequired}
              <select className={fieldClass()} value={form.service} onChange={(e) => set('service', e.target.value)}>
                <option value="">{ui.select}</option>
                {quoteOptions.services.map((item, index) => (
                  <option key={item} value={String(index)}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.service && <span className="mt-1 block text-xs text-[#B94335]">{errors.service}</span>}
            </label>
            <label className="text-sm sm:col-span-2">
              {ui.existingSoftware}
              <input className={fieldClass()} value={form.software} onChange={(e) => set('software', e.target.value)} placeholder={ui.softwarePlaceholder} />
              {errors.software && <span className="mt-1 block text-xs text-[#B94335]">{errors.software}</span>}
            </label>
            <label className="text-sm sm:col-span-2">
              {ui.processToAutomate}
              <textarea className={`${fieldClass()} min-h-[96px]`} value={form.process} onChange={(e) => set('process', e.target.value)} />
              {errors.process && <span className="mt-1 block text-xs text-[#B94335]">{errors.process}</span>}
            </label>
            <label className="text-sm sm:col-span-2">
              {ui.estimatedBudget}
              <select className={fieldClass()} value={form.budget} onChange={(e) => set('budget', e.target.value)}>
                <option value="">{ui.select}</option>
                {quoteOptions.budgets.map((item, index) => (
                  <option key={item} value={String(index)}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.budget && <span className="mt-1 block text-xs text-[#B94335]">{errors.budget}</span>}
            </label>
            <label className="text-sm sm:col-span-2">
              {ui.additionalInfo}
              <textarea className={`${fieldClass()} min-h-[80px]`} value={form.notes} onChange={(e) => set('notes', e.target.value)} />
            </label>
          </div>

          <label className="mt-5 flex items-start gap-3 text-sm text-[#5F6F69]">
            <input
              type="checkbox"
              className="mt-1"
              checked={form.consent}
              onChange={(e) => set('consent', e.target.checked)}
            />
            <span>
              {ui.consentBefore}{' '}
              <a href={`${AI_STUDIO_PATH}/privacy`} className="text-[#12201C] underline underline-offset-2">
                {ui.privacyNotice}
              </a>
              {ui.consentAfter}
            </span>
          </label>
          {errors.consent && <span className="mt-1 block text-xs text-[#B94335]">{errors.consent}</span>}

          <button type="submit" className="ai-btn ai-btn-primary mt-6 w-full sm:w-auto">
            {ui.prepareEnquiry}
          </button>

          {prepared && (
            <div className="ai-card mt-5 border border-[#0C3F34] bg-[#F4F8F6] p-4" role="status">
              <p className="font-medium text-[#12201C]">{ui.enquiryReady}</p>
              <p className="mt-2 text-sm text-[#5F6F69]">{ui.enquiryPending}</p>
              <a href={whatsappUrl(prepared)} target="_blank" rel="noopener noreferrer" className="ai-btn ai-btn-ghost mt-4">
                {ui.openWhatsApp}
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
