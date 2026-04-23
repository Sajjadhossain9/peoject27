import { useState } from 'react';
import { useApp } from '../context';
import { SectionHeader } from '../components/Sections';

export default function Contact() {
  const { lang } = useApp();
  const isBn = lang === 'bn';
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', budget: '', message: '' });

  if (submitted) {
    return (
      <div className="pt-32 pb-20 min-h-[70vh]">
        <div className="max-w-xl mx-auto px-4 text-center wx-fade-up">
          <div className="w-20 h-20 mx-auto wx-grad-bg rounded-full grid place-items-center text-4xl text-white shadow-2xl">✓</div>
          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold">{isBn ? 'ধন্যবাদ!' : 'Thank you!'}</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            {isBn ? 'আপনার মেসেজ পেয়েছি। আমরা ২ কর্মঘণ্টার মধ্যে উত্তর দেব।' : "We received your message and will get back within 2 working hours."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#/" className="wx-btn-secondary px-5 py-3 rounded-xl font-semibold">{isBn ? 'হোমে ফিরুন' : 'Back to home'}</a>
            <a href="https://wa.me/8801791453443" target="_blank" rel="noreferrer" className="wx-btn-primary px-5 py-3 rounded-xl font-semibold">💬 WhatsApp Now</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={isBn ? 'যোগাযোগ' : "Let's talk"}
          title={isBn ? 'আপনার প্রজেক্ট নিয়ে কথা বলি' : 'Tell us about your project'}
          sub={isBn ? 'একটি ফ্রি ৩০-মিনিটের কনসাল্টেশন বুক করুন।' : 'Book a free 30-minute consultation. We respond within 2 working hours.'}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 wx-card rounded-2xl p-6 sm:p-8">
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold mb-1.5 block">{isBn ? 'নাম *' : 'Name *'}</label>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="wx-input" placeholder={isBn ? 'আপনার নাম' : 'Your name'} />
              </div>
              <div>
                <label className="text-sm font-semibold mb-1.5 block">{isBn ? 'ইমেইল *' : 'Email *'}</label>
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="wx-input" placeholder="you@email.com" />
              </div>
              <div>
                <label className="text-sm font-semibold mb-1.5 block">{isBn ? 'ফোন / WhatsApp' : 'Phone / WhatsApp'}</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="wx-input" placeholder="017xxxxxxxx" />
              </div>
              <div>
                <label className="text-sm font-semibold mb-1.5 block">{isBn ? 'সার্ভিস' : 'Service interested in'}</label>
                <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className="wx-input">
                  <option value="">{isBn ? 'নির্বাচন করুন' : 'Select a service'}</option>
                  <option>Web Development</option>
                  <option>App Development</option>
                  <option>Custom Software</option>
                  <option>E-commerce</option>
                  <option>School / Madrasa System</option>
                  <option>AI / Automation</option>
                  <option>SEO / Marketing</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold mb-1.5 block">{isBn ? 'আনুমানিক বাজেট (BDT)' : 'Approximate budget (BDT)'}</label>
                <select value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} className="wx-input">
                  <option value="">{isBn ? 'নির্বাচন করুন' : 'Select range'}</option>
                  <option>Under ৳25,000</option>
                  <option>৳25,000 – ৳75,000</option>
                  <option>৳75,000 – ৳200,000</option>
                  <option>৳200,000+</option>
                  <option>{isBn ? 'নিশ্চিত নই' : 'Not sure yet'}</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold mb-1.5 block">{isBn ? 'প্রজেক্ট বিবরণ *' : 'Project details *'}</label>
                <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5} className="wx-input resize-none" placeholder={isBn ? 'কী তৈরি করতে চান, কাকে লক্ষ্য করছেন, কোনো রেফারেন্স?' : 'What do you want to build? Who is it for? Any references or links?'} />
              </div>
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-slate-500">🔒 {isBn ? 'আপনার তথ্য সম্পূর্ণ গোপনীয়।' : 'Your details are 100% confidential.'}</p>
                <button type="submit" className="wx-btn-primary px-6 py-3 rounded-xl font-semibold">
                  {isBn ? 'মেসেজ পাঠান →' : 'Send message →'}
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-4">
            <div className="wx-card rounded-2xl p-6">
              <div className="text-2xl">📍</div>
              <h3 className="mt-2 font-bold">{isBn ? 'অফিস' : 'Office'}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Dhaka, Bangladesh</p>
            </div>
            <a href="tel:01791453443" className="block wx-card rounded-2xl p-6">
              <div className="text-2xl">📞</div>
              <h3 className="mt-2 font-bold">{isBn ? 'কল করুন' : 'Call us'}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">01791453443</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">01761007535</p>
            </a>
            <a href="https://wa.me/8801791453443" target="_blank" rel="noreferrer" className="block wx-card rounded-2xl p-6">
              <div className="text-2xl">💬</div>
              <h3 className="mt-2 font-bold">WhatsApp</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">01791453443</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">● {isBn ? 'অনলাইন এখন' : 'Online now'}</span>
            </a>
            <a href="mailto:hello@wevnix.com" className="block wx-card rounded-2xl p-6">
              <div className="text-2xl">✉️</div>
              <h3 className="mt-2 font-bold">{isBn ? 'ইমেইল' : 'Email'}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">hello@wevnix.com</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
