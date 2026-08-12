'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { services } from '@/config/site';

const budgetOptions = [
  'Under $2,500',
  '$2,500–$5,000',
  '$5,000–$10,000',
  '$10,000–$25,000',
  '$25,000+',
  'Not Sure',
];

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  budget: string;
  startDate: string;
  description: string;
};

const initialState: FormState = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  service: '',
  budget: '',
  startDate: '',
  description: '',
};

type Errors = Partial<Record<keyof FormState, string>>;

export default function EstimateForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [photos, setPhotos] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!form.fullName.trim()) next.fullName = 'Enter your full name.';
    if (!form.phone.trim()) next.phone = 'Enter a phone number.';
    else if (!/^[\d\s()+-]{7,}$/.test(form.phone)) next.phone = 'Enter a valid phone number.';
    if (!form.email.trim()) next.email = 'Enter an email address.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.address.trim()) next.address = 'Enter the property address.';
    if (!form.service) next.service = 'Select a service.';
    if (!form.budget) next.budget = 'Select an approximate budget.';
    if (!form.description.trim()) next.description = 'Tell us a bit about the project.';
    return next;
  };

  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setPhotos(Array.from(e.target.files).slice(0, 6));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-charcoal-soft border border-forest-bright/40 p-10 text-center cut-br-sm">
        <span className="eyebrow">Request Received</span>
        <h3 className="font-display text-3xl text-offwhite tracking-wide mt-3">We&rsquo;ll Be In Touch Soon.</h3>
        <p className="text-stone mt-4 max-w-md mx-auto leading-relaxed">
          Thanks, {form.fullName.split(' ')[0] || 'there'} — someone from our team will reach out within one
          business day to talk through your project.
        </p>
      </div>
    );
  }

  const fieldClass = (hasError: boolean) =>
    `w-full bg-charcoal border ${
      hasError ? 'border-red-500' : 'border-charcoal-line'
    } text-offwhite placeholder:text-stone/60 px-4 py-3.5 focus-visible:outline-none focus-visible:border-forest-bright transition-colors text-sm`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="md:col-span-1">
        <label htmlFor="fullName" className="eyebrow block mb-2">
          Full Name
        </label>
        <input
          id="fullName"
          value={form.fullName}
          onChange={update('fullName')}
          className={fieldClass(!!errors.fullName)}
          placeholder="Jordan Wells"
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
        />
        {errors.fullName && <p id="fullName-error" className="text-red-400 text-xs mt-2">{errors.fullName}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="eyebrow block mb-2">
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={update('phone')}
          className={fieldClass(!!errors.phone)}
          placeholder="(416) 555-0148"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone && <p id="phone-error" className="text-red-400 text-xs mt-2">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="email" className="eyebrow block mb-2">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={update('email')}
          className={fieldClass(!!errors.email)}
          placeholder="you@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && <p id="email-error" className="text-red-400 text-xs mt-2">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="address" className="eyebrow block mb-2">
          Property Address
        </label>
        <input
          id="address"
          value={form.address}
          onChange={update('address')}
          className={fieldClass(!!errors.address)}
          placeholder="123 Concession Rd, Halton Hills"
          aria-invalid={!!errors.address}
          aria-describedby={errors.address ? 'address-error' : undefined}
        />
        {errors.address && <p id="address-error" className="text-red-400 text-xs mt-2">{errors.address}</p>}
      </div>

      <div>
        <label htmlFor="service" className="eyebrow block mb-2">
          Service Needed
        </label>
        <select
          id="service"
          value={form.service}
          onChange={update('service')}
          className={fieldClass(!!errors.service)}
          aria-invalid={!!errors.service}
          aria-describedby={errors.service ? 'service-error' : undefined}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Other">Other</option>
        </select>
        {errors.service && <p id="service-error" className="text-red-400 text-xs mt-2">{errors.service}</p>}
      </div>

      <div>
        <label htmlFor="budget" className="eyebrow block mb-2">
          Approximate Budget
        </label>
        <select
          id="budget"
          value={form.budget}
          onChange={update('budget')}
          className={fieldClass(!!errors.budget)}
          aria-invalid={!!errors.budget}
          aria-describedby={errors.budget ? 'budget-error' : undefined}
        >
          <option value="">Select a range</option>
          {budgetOptions.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        {errors.budget && <p id="budget-error" className="text-red-400 text-xs mt-2">{errors.budget}</p>}
      </div>

      <div className="md:col-span-2">
        <label htmlFor="startDate" className="eyebrow block mb-2">
          Preferred Start Date
        </label>
        <input
          id="startDate"
          type="date"
          value={form.startDate}
          onChange={update('startDate')}
          className={fieldClass(false) + ' md:w-1/2'}
        />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="description" className="eyebrow block mb-2">
          Project Description
        </label>
        <textarea
          id="description"
          value={form.description}
          onChange={update('description')}
          rows={5}
          className={fieldClass(!!errors.description)}
          placeholder="Tell us about your property and what you're looking to build."
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        {errors.description && <p id="description-error" className="text-red-400 text-xs mt-2">{errors.description}</p>}
      </div>

      <div className="md:col-span-2">
        <label htmlFor="photos" className="eyebrow block mb-2">
          Photo Upload
        </label>
        <label
          htmlFor="photos"
          className="flex flex-col items-center justify-center gap-2 border border-dashed border-charcoal-line hover:border-forest-bright transition-colors px-6 py-10 cursor-pointer text-center"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#A39C8C" strokeWidth="1.4">
            <path d="M12 16V4M12 4l-4 4M12 4l4 4" />
            <path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
          </svg>
          <span className="text-sm text-stone">
            {photos.length > 0 ? `${photos.length} photo${photos.length > 1 ? 's' : ''} selected` : 'Click to upload photos of your property'}
          </span>
          <input id="photos" type="file" accept="image/*" multiple onChange={onFiles} className="sr-only" />
        </label>
      </div>

      <div className="md:col-span-2 mt-2">
        <button
          type="submit"
          className="w-full md:w-auto inline-flex justify-center items-center bg-forest-bright text-charcoal font-mono text-sm tracking-widest2 uppercase font-bold px-10 py-5 cut-br hover:bg-offwhite transition-colors duration-300"
        >
          Request My Free Estimate
        </button>
      </div>
    </form>
  );
}
