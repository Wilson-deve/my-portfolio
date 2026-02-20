import { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Send,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";

interface ContactProps {
  darkMode: boolean;
}

interface ContactLink {
  icon: React.ElementType;
  label: string;
  value: string;
  href: string | null;
  color: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  [key: string]: string | undefined;
}

const CONTACT_LINKS: ContactLink[] = [
  {
    icon: Mail,
    label: "Email",
    value: "nshimiyimanawilson91@gmail.com",
    href: "mailto:nshimiyimanawilson91@gmail.com",
    color: "#00f5ff",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Wilson-deve",
    href: "https://github.com/Wilson-deve",
    color: "#8b5cf6",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/wilsondev26/",
    href: "https://www.linkedin.com/in/wilsondev26/",
    color: "#3b82f6",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kigali, Rwanda (open to remote)",
    href: null,
    color: "#10b981",
  },
];

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

export default function Contact({ darkMode }: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = () => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      errs.email = "Valid email required";
    if (!form.subject.trim()) errs.subject = "Subject is required";
    if (form.message.trim().length < 10)
      errs.message = "Message must be at least 10 characters";
    return errs;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: FormErrors = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStatus("loading");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setStatus("success");
      setForm(INITIAL_FORM);
      setTimeout(() => setStatus("idle"), 4000);
    } catch (error: any) {
      console.error("Email send failed:", error);
      console.error("Error details:", error.text || error.message);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/20 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(0,245,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="animate-on-scroll flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-[#00f5ff]/60 tracking-widest uppercase">
            05 /
          </span>
          <h2
            className={`section-heading text-4xl md:text-5xl ${darkMode ? "text-white" : "text-slate-900"}`}
          >
            Contact
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/20 to-transparent ml-4 hidden sm:block" />
        </div>

        <p
          className={`animate-on-scroll mb-16 text-lg max-w-xl ${darkMode ? "text-slate-400" : "text-slate-600"}`}
          style={{ transitionDelay: "80ms" }}
        >
          Have a project in mind or want to collaborate? I'd love to hear from
          you. I typically respond within 24 hours.
        </p>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left — contact info */}
          <div
            className="lg:col-span-2 space-y-5 animate-on-scroll"
            style={{ transitionDelay: "100ms" }}
          >
            {CONTACT_LINKS.map(({ icon: Icon, label, value, href, color }) => (
              <div
                key={label}
                className={`group flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 ${
                  darkMode
                    ? "border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02]"
                    : "border-slate-200 hover:border-slate-300 bg-white hover:shadow-sm"
                }`}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `${color}12`,
                    border: `1px solid ${color}25`,
                  }}
                >
                  <Icon size={14} style={{ color }} />
                </div>
                <div className="min-w-0">
                  <div
                    className={`font-mono text-xs mb-0.5 ${darkMode ? "text-slate-600" : "text-slate-400"}`}
                  >
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={`text-sm font-medium break-all flex items-center gap-1 group/link ${
                        darkMode
                          ? "text-slate-300 hover:text-white"
                          : "text-slate-700 hover:text-slate-900"
                      }`}
                    >
                      {value}
                      <ArrowUpRight
                        size={10}
                        className="opacity-0 group-hover/link:opacity-100 transition-opacity shrink-0"
                        style={{ color }}
                      />
                    </a>
                  ) : (
                    <span
                      className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-700"}`}
                    >
                      {value}
                    </span>
                  )}
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div
              className={`p-4 rounded-xl border mt-6 ${
                darkMode
                  ? "border-[#00f5ff]/15 bg-[#00f5ff]/[0.03]"
                  : "border-cyan-200 bg-cyan-50/50"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse" />
                <span
                  className={`font-mono text-xs font-medium text-[#00f5ff]`}
                >
                  Available for hire
                </span>
              </div>
              <p
                className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-500"}`}
              >
                Open to full-time roles, contracts, and freelance projects.
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div
            className={`lg:col-span-3 p-8 rounded-2xl border animate-on-scroll ${
              darkMode
                ? "border-white/[0.07] bg-white/[0.02]"
                : "border-slate-200 bg-white shadow-sm"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: "rgba(16,185,129,0.1)",
                    border: "1px solid rgba(16,185,129,0.2)",
                  }}
                >
                  <CheckCircle2 size={28} className="text-emerald-400" />
                </div>
                <h3
                  className={`font-display text-xl font-bold ${darkMode ? "text-white" : "text-slate-900"}`}
                >
                  Message Sent!
                </h3>
                <p
                  className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                >
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : status === "error" ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: "rgba(239,68,68,0.1)",
                    border: "1px solid rgba(239,68,68,0.2)",
                  }}
                >
                  <AlertCircle size={28} className="text-red-400" />
                </div>
                <h3
                  className={`font-display text-xl font-bold ${darkMode ? "text-white" : "text-slate-900"}`}
                >
                  Failed to Send
                </h3>
                <p
                  className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                >
                  Something went wrong. Please try again or email me directly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-[#00f5ff] text-sm hover:underline"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      className={`block font-mono text-xs mb-1.5 ${darkMode ? "text-slate-500" : "text-slate-500"}`}
                    >
                      name <span className="text-[#00f5ff]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`form-input ${!darkMode ? "!bg-slate-50 !border-slate-200 !text-slate-900 placeholder:!text-slate-400 focus:!border-cyan-400" : ""}`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className={`block font-mono text-xs mb-1.5 ${darkMode ? "text-slate-500" : "text-slate-500"}`}
                    >
                      email <span className="text-[#00f5ff]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`form-input ${!darkMode ? "!bg-slate-50 !border-slate-200 !text-slate-900 placeholder:!text-slate-400 focus:!border-cyan-400" : ""}`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    className={`block font-mono text-xs mb-1.5 ${darkMode ? "text-slate-500" : "text-slate-500"}`}
                  >
                    subject <span className="text-[#00f5ff]">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className={`form-input ${!darkMode ? "!bg-slate-50 !border-slate-200 !text-slate-900 placeholder:!text-slate-400 focus:!border-cyan-400" : ""}`}
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    className={`block font-mono text-xs mb-1.5 ${darkMode ? "text-slate-500" : "text-slate-500"}`}
                  >
                    message <span className="text-[#00f5ff]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className={`form-input resize-none ${!darkMode ? "!bg-slate-50 !border-slate-200 !text-slate-900 placeholder:!text-slate-400 focus:!border-cyan-400" : ""}`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary w-full py-3.5 rounded-xl flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-4 h-4 border border-[#00f5ff]/40 border-t-[#00f5ff] rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send
                        size={14}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
