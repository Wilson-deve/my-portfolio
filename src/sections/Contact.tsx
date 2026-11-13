import { useState } from "react";
import {
  Mail, Github, Linkedin, MapPin,
  Send, ArrowUpRight, CheckCircle2, AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";

interface ContactLink {
  icon: React.ElementType;
  label: string;
  value: string;
  href: string | null;
}

interface FormState   { name: string; email: string; subject: string; message: string; }
type    FormStatus    = "idle" | "loading" | "success" | "error";
interface FormErrors  { name?: string; email?: string; subject?: string; message?: string; [key: string]: string | undefined; }

const CONTACT_LINKS: ContactLink[] = [
  { icon: Mail,     label: "Email",    value: "nshimiyimanawilson91@gmail.com",          href: "mailto:nshimiyimanawilson91@gmail.com"       },
  { icon: Github,   label: "GitHub",   value: "github.com/Wilson-deve",                 href: "https://github.com/Wilson-deve"              },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/wilsondev26/",            href: "https://www.linkedin.com/in/wilsondev26/"    },
  { icon: MapPin,   label: "Location", value: "Kigali, Rwanda · open to remote",        href: null                                          },
];

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block font-mono text-[10px] uppercase tracking-wider
                      text-zinc-400 dark:text-zinc-600 mb-1.5">
      {children}
    </label>
  );
}

export default function Contact() {
  const [form,   setForm]   = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim())                                     e.name    = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))      e.email   = "Valid email required";
    if (!form.subject.trim())                                  e.subject = "Subject is required";
    if (form.message.trim().length < 10)                       e.message = "Message must be at least 10 characters";
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStatus("loading");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, subject: form.subject, message: form.message },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      setForm(INITIAL_FORM);
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err: any) {
      console.error("Email send failed:", err.text || err.message);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 border-t border-zinc-200/80 dark:border-zinc-800/60"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* ── Section label ── */}
        <div className="animate-on-scroll flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600 tracking-widest uppercase">04 /</span>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Contact</h2>
        </div>

        <p
          className="animate-on-scroll mb-12 text-base text-zinc-600 dark:text-zinc-400 max-w-lg"
          style={{ transitionDelay: "60ms" }}
        >
          Available for full-time roles, contracts, and freelance projects.
          Typically respond within 24 hours.
        </p>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* ── Left: contact info ── */}
          <div
            className="lg:col-span-2 space-y-2.5 animate-on-scroll"
            style={{ transitionDelay: "80ms" }}
          >
            {CONTACT_LINKS.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-3 p-3.5 rounded-lg
                           border border-zinc-200/80 dark:border-zinc-800/60
                           hover:border-zinc-300 dark:hover:border-zinc-700
                           hover:bg-zinc-50 dark:hover:bg-white/[0.02]
                           transition-all duration-200"
              >
                <Icon size={14} className="text-zinc-400 dark:text-zinc-500 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-zinc-400 dark:text-zinc-600
                                  mb-0.5 uppercase tracking-wider">
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm text-zinc-700 dark:text-zinc-300
                                 hover:text-zinc-900 dark:hover:text-zinc-100
                                 flex items-center gap-1 group/link break-all
                                 transition-colors duration-150"
                    >
                      {value}
                      <ArrowUpRight
                        size={10}
                        className="opacity-0 group-hover/link:opacity-100
                                   group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5
                                   transition-all duration-150 shrink-0"
                      />
                    </a>
                  ) : (
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">{value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div
              className="flex items-center gap-2 px-3.5 py-3 rounded-lg
                         border border-emerald-500/20 bg-emerald-500/10 mt-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" />
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                Available for hire
              </span>
            </div>
          </div>

          {/* ── Right: form ── */}
          <div
            className="lg:col-span-3 card p-6 animate-on-scroll"
            style={{ transitionDelay: "120ms" }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
                <div className="w-11 h-11 rounded-full bg-emerald-500/10 border border-emerald-500/20
                                flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="font-sans font-semibold text-zinc-900 dark:text-zinc-100">Message sent</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  I'll get back to you within 24 hours.
                </p>
              </div>

            ) : status === "error" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
                <div className="w-11 h-11 rounded-full bg-red-500/10 border border-red-500/20
                                flex items-center justify-center">
                  <AlertCircle size={20} className="text-red-500" />
                </div>
                <h3 className="font-sans font-semibold text-zinc-900 dark:text-zinc-100">Failed to send</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Something went wrong. Email me directly or try again.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100
                             underline underline-offset-2 transition-colors duration-150"
                >
                  Try again
                </button>
              </div>

            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">

                  {/* Name */}
                  <div>
                    <FieldLabel>name <span className="text-emerald-500">*</span></FieldLabel>
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} placeholder="Your name"
                      className="form-input"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <FieldLabel>email <span className="text-emerald-500">*</span></FieldLabel>
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} placeholder="your@email.com"
                      className="form-input"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <FieldLabel>subject <span className="text-emerald-500">*</span></FieldLabel>
                  <input
                    type="text" name="subject" value={form.subject}
                    onChange={handleChange} placeholder="What's this about?"
                    className="form-input"
                  />
                  {errors.subject && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <FieldLabel>message <span className="text-emerald-500">*</span></FieldLabel>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange} rows={5}
                    placeholder="Tell me about the role or project..."
                    className="form-input resize-none"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary w-full py-2.5 rounded-lg justify-center gap-2 group
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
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
