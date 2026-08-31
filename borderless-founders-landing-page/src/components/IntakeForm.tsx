import { useState, type FormEvent } from "react";
import { WHATSAPP_URL } from "../content";
import type { Language } from "../content";
import { ArrowRightIcon, WhatsAppIcon, CheckIcon } from "./Icons";

interface FormLabels {
  kicker: string;
  title: string;
  desc: string;
  fullName: string;
  fullNamePh: string;
  email: string;
  emailPh: string;
  phone: string;
  phonePh: string;
  companyName: string;
  companyNamePh: string;
  packageLabel: string;
  packageDefault: string;
  packageOptions: string[];
  notes: string;
  notesPh: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successMsg: string;
  successCta: string;
  required: string;
  invalidEmail: string;
}

const labels: Record<Language, FormLabels> = {
  en: {
    kicker: "Get Started",
    title: "Start Your US Business Setup",
    desc: "Fill out the form below and our team will reach out within 24 hours to guide you through the process.",
    fullName: "Full Name",
    fullNamePh: "Enter your full legal name",
    email: "Email Address",
    emailPh: "your@email.com",
    phone: "WhatsApp / Phone Number",
    phonePh: "+966 5XX XXX XXXX",
    companyName: "Desired Company Name or Industry",
    companyNamePh: "e.g. Al Noor Tech LLC",
    packageLabel: "Select Package",
    packageDefault: "— Choose a package —",
    packageOptions: [
      "Launch — $399 (LLC + EIN)",
      "Complete Pro — $699 (LLC + EIN + Website)",
      "Digital Presence — $499 (Website Only)",
    ],
    notes: "Brief Business Description",
    notesPh: "Tell us about your business, target market, and goals...",
    submit: "Submit Application",
    submitting: "Sending...",
    successTitle: "Application Received!",
    successMsg: "Thank you! Our team will contact you within 24 hours via WhatsApp or email to discuss your setup.",
    successCta: "Chat with us now on WhatsApp",
    required: "This field is required",
    invalidEmail: "Please enter a valid email address",
  },
  ar: {
    kicker: "ابدأ الآن",
    title: "ابدأ تأسيس شركتك الأمريكية",
    desc: "أكمل النموذج أدناه وسيتواصل فريقنا معك خلال 24 ساعة لإرشادك خلال العملية.",
    fullName: "الاسم الكامل",
    fullNamePh: "أدخل اسمك القانوني الكامل",
    email: "البريد الإلكتروني",
    emailPh: "your@email.com",
    phone: "رقم واتساب / الهاتف",
    phonePh: "+966 5XX XXX XXXX",
    companyName: "اسم الشركة المقترح أو المجال",
    companyNamePh: "مثال: النور للتقنية LLC",
    packageLabel: "اختر الباقة",
    packageDefault: "— اختر باقة —",
    packageOptions: [
      "الانطلاق — $399 (LLC + EIN)",
      "الاحترافية المتكاملة — $699 (LLC + EIN + موقع)",
      "التواجد الرقمي — $499 (موقع فقط)",
    ],
    notes: "وصف موجز للمشروع",
    notesPh: "أخبرنا عن نشاطك التجاري، السوق المستهدف، وأهدافك...",
    submit: "إرسال الطلب",
    submitting: "جارٍ الإرسال...",
    successTitle: "تم استلام طلبك!",
    successMsg: "شكراً لك! سيتواصل فريقنا معك خلال 24 ساعة عبر واتساب أو البريد الإلكتروني لمناقشة تأسيسك.",
    successCta: "تحدث معنا الآن على واتساب",
    required: "هذا الحقل مطلوب",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح",
  },
};

export function IntakeForm({ lang, isRtl }: { lang: Language; isRtl: boolean }) {
  const t = labels[lang];
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    selectedPackage: "",
    notes: "",
  });

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = t.required;
    if (!form.email.trim()) errs.email = t.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t.invalidEmail;
    if (!form.phone.trim()) errs.phone = t.required;
    if (!form.selectedPackage) errs.selectedPackage = t.required;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);

    // Build WhatsApp message with form data
    const msg = encodeURIComponent(
      `🏢 *New Business Setup Inquiry*\n\n` +
      `👤 Name: ${form.fullName}\n` +
      `📧 Email: ${form.email}\n` +
      `📱 Phone: ${form.phone}\n` +
      `🏷 Company: ${form.companyName || "Not specified"}\n` +
      `📦 Package: ${form.selectedPackage}\n` +
      `📝 Notes: ${form.notes || "None"}`
    );

    // Open WhatsApp with pre-filled message
    window.open(`${WHATSAPP_URL}?text=${msg}`, "_blank");

    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-12 text-center sm:py-16">
        <div className="mb-6 grid h-16 w-16 place-items-center rounded-full border-2 border-gold/40 bg-gold/10">
          <CheckIcon className="h-8 w-8 text-gold" />
        </div>
        <h3 className="text-2xl font-black text-white sm:text-3xl">{t.successTitle}</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">{t.successMsg}</p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="gold-btn mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm tracking-wide"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {t.successCta}
        </a>
      </div>
    );
  }

  const fieldCls = "w-full rounded-xl border border-gold-border/50 bg-obsidian/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-gold/60 focus:ring-1 focus:ring-gold/30 sm:py-3.5";
  const labelCls = "mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300 sm:text-sm";
  const errorCls = "mt-1 text-xs text-red-400";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" dir={isRtl ? "rtl" : "ltr"}>
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label className={labelCls}>{t.fullName} *</label>
          <input type="text" value={form.fullName} onChange={set("fullName")} placeholder={t.fullNamePh} className={fieldCls} required />
          {errors.fullName && <p className={errorCls}>{errors.fullName}</p>}
        </div>
        {/* Email */}
        <div>
          <label className={labelCls}>{t.email} *</label>
          <input type="email" value={form.email} onChange={set("email")} placeholder={t.emailPh} className={fieldCls} required />
          {errors.email && <p className={errorCls}>{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Phone */}
        <div>
          <label className={labelCls}>{t.phone} *</label>
          <input type="tel" value={form.phone} onChange={set("phone")} placeholder={t.phonePh} className={fieldCls} required />
          {errors.phone && <p className={errorCls}>{errors.phone}</p>}
        </div>
        {/* Company Name */}
        <div>
          <label className={labelCls}>{t.companyName}</label>
          <input type="text" value={form.companyName} onChange={set("companyName")} placeholder={t.companyNamePh} className={fieldCls} />
        </div>
      </div>

      {/* Package Selection */}
      <div>
        <label className={labelCls}>{t.packageLabel} *</label>
        <select value={form.selectedPackage} onChange={set("selectedPackage")} className={`${fieldCls} appearance-none`} required>
          <option value="">{t.packageDefault}</option>
          {t.packageOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {errors.selectedPackage && <p className={errorCls}>{errors.selectedPackage}</p>}
      </div>

      {/* Notes */}
      <div>
        <label className={labelCls}>{t.notes}</label>
        <textarea value={form.notes} onChange={set("notes")} placeholder={t.notesPh} rows={3} className={`${fieldCls} resize-none`} />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={sending}
        className="gold-btn w-full rounded-full px-8 py-4 text-sm font-extrabold tracking-wide transition disabled:opacity-60 sm:text-base"
      >
        {sending ? t.submitting : t.submit}
        {!sending && <ArrowRightIcon className={`ms-2 inline h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />}
      </button>
    </form>
  );
}
