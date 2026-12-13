import { useState } from "react";
import { Check, Copy, Globe, Mail, MapPin, Phone, PlayCircle } from "lucide-react";
import InstagramIcon from "../components/common/InstagramIcon";
import PageHero from "../components/common/PageHero";
import { SCHOOL_INFO } from "../data/schoolInfo";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [mailtoHref, setMailtoHref] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please write a brief message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const formatMessage = () =>
    [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      "",
      form.message.trim(),
    ]
      .filter((x) => x !== null)
      .join("\n");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const subj = encodeURIComponent(
      form.subject.trim() || `Website Enquiry — ${form.name.trim()}`
    );
    const body = encodeURIComponent(formatMessage());
    setMailtoHref(`mailto:${SCHOOL_INFO.email}?subject=${subj}&body=${body}`);
  };

  const handleCopy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(formatMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Gopal Saraswati Vidya Mandir"
        description="Official campus address, phone contact, email addresses, and verified location map for Sadar, Raebareli."
        breadcrumb="Contact Us"
      />

      <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Address Cards & Verified Map */}
            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-4 rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6">
                <h2 className="font-heading text-lg font-semibold text-[#231610]">
                  Official Campus Details
                </h2>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eedcc6] text-[#7c2d12]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5c4638] uppercase">
                      School Address
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#231610]">
                      {SCHOOL_INFO.fullName}
                    </p>
                    <p className="text-xs leading-relaxed text-[#5c4638]">
                      {SCHOOL_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eedcc6] text-[#d9530f]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5c4638] uppercase">
                      Contact Phone
                    </p>
                    <a
                      href={`tel:${SCHOOL_INFO.phone}`}
                      className="mt-0.5 block text-sm font-semibold text-[#7c2d12] hover:underline"
                    >
                      {SCHOOL_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eedcc6] text-[#7c2d12]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="text-xs font-semibold text-[#5c4638] uppercase">
                      Official Emails
                    </p>
                    <a
                      href={`mailto:${SCHOOL_INFO.email}`}
                      className="block font-semibold text-[#231610] hover:text-[#d9530f]"
                    >
                      {SCHOOL_INFO.email}
                    </a>
                    <a
                      href={`mailto:${SCHOOL_INFO.disclosureEmail}`}
                      className="block text-xs text-[#5c4638] hover:text-[#d9530f]"
                    >
                      CBSE Disclosure ID: {SCHOOL_INFO.disclosureEmail}
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#d8c0a2] pt-4">
                  <p className="text-xs font-semibold text-[#5c4638] uppercase">
                    Official Social Channels
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    <a
                      href={SCHOOL_INFO.externalLinks.instagramPage}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GSVM Official Instagram Page"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#d9530f] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#b43f09]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>Instagram</span>
                    </a>
                    <a
                      href={SCHOOL_INFO.externalLinks.facebookPage}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GSVM Official Facebook Page"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8c0a2] bg-[#eedcc6] px-3.5 py-2 text-xs font-semibold text-[#7c2d12] transition hover:bg-[#7c2d12] hover:text-white"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href={SCHOOL_INFO.externalLinks.youtubeInspection}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="School Campus Tour Video"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8c0a2] bg-[#eedcc6] px-3.5 py-2 text-xs font-semibold text-[#7c2d12] transition hover:bg-[#7c2d12] hover:text-white"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      <span>Campus Tour</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Verified Google Map Embed */}
              <div className="overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1]">
                <div className="border-b border-[#d8c0a2] px-5 py-3">
                  <p className="font-heading text-sm font-semibold text-[#231610]">
                    Campus Location Map — Raebareli
                  </p>
                </div>
                <div className="aspect-[16/10] w-full">
                  <iframe
                    title="Gopal Saraswati Vidya Mandir Raebareli Location"
                    src={SCHOOL_INFO.externalLinks.mapEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            {/* Frontend Contact Form (No backend / explicit mailto compose) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6 sm:p-8">
                <h2 className="font-heading text-xl font-semibold text-[#231610]">
                  Send a Message via Email
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5c4638]">
                  Validate your message locally and open it in your default email
                  client to send directly to{" "}
                  <span className="font-semibold text-[#7c2d12]">
                    {SCHOOL_INFO.email}
                  </span>
                  .
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="mb-1 block text-xs font-semibold text-[#231610]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#eedcc6]/55 px-3 text-sm text-[#231610]"
                        placeholder="Full name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#7c2d12]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="c-email"
                        className="mb-1 block text-xs font-semibold text-[#231610]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#eedcc6]/55 px-3 text-sm text-[#231610]"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#7c2d12]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-phone"
                        className="mb-1 block text-xs font-semibold text-[#231610]"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#eedcc6]/55 px-3 text-sm text-[#231610]"
                        placeholder="Mobile number"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-subject"
                        className="mb-1 block text-xs font-semibold text-[#231610]"
                      >
                        Subject (Optional)
                      </label>
                      <input
                        id="c-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, subject: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#eedcc6]/55 px-3 text-sm text-[#231610]"
                        placeholder="Admissions, TC, General..."
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-msg"
                      className="mb-1 block text-xs font-semibold text-[#231610]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[#d8c0a2] bg-[#eedcc6]/55 p-3 text-sm text-[#231610]"
                      placeholder="Write your question for the school office..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#7c2d12]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#7c2d12] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3e140e]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Prepare Email</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d8c0a2] bg-[#eedcc6] px-4 py-2.5 text-sm font-semibold text-[#231610] transition hover:border-[#682d36]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[#7c2d12]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      <span>{copied ? "Copied" : "Copy Message"}</span>
                    </button>
                  </div>

                  {mailtoHref && (
                    <div className="rounded-xl border border-[#7c2d12]/30 bg-[#eedcc6] p-4 text-xs text-[#7c2d12]">
                      <p className="font-semibold">
                        Message validated locally — launch your email client to send:
                      </p>
                      <a
                        href={mailtoHref}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#3e140e] px-3.5 py-2 font-semibold text-white hover:bg-[#3e140e]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Compose Mail to {SCHOOL_INFO.email}</span>
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
