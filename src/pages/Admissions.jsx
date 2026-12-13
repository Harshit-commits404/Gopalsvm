import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import SectionHeader from "../components/common/SectionHeader";
import { SCHOOL_INFO } from "../data/schoolInfo";

const CLASS_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class XI",
];

export default function Admissions() {
  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    applyingClass: "Class VI",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [preparedMailto, setPreparedMailto] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.studentName.trim()) next.studentName = "Enter student full name.";
    if (!form.parentName.trim()) next.parentName = "Enter parent or guardian name.";
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
      next.phone = "Enter a valid 10-digit phone number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildSummaryText = () =>
    [
      `Admission Enquiry (2026-27) — ${SCHOOL_INFO.name}`,
      `Student Name: ${form.studentName.trim()}`,
      `Parent / Guardian: ${form.parentName.trim()}`,
      `Applying For Class: ${form.applyingClass}`,
      `Contact Phone: ${form.phone.trim()}`,
      form.message.trim() ? `Notes: ${form.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handlePrepare = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Admission Enquiry (2026-27) — ${form.studentName.trim()} (${form.applyingClass})`
    );
    const body = encodeURIComponent(buildSummaryText());
    setPreparedMailto(`mailto:${SCHOOL_INFO.email}?subject=${subject}&body=${body}`);
  };

  const handleCopy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Admissions 2026-27"
        title="Online Registration & Admission Information"
        description="Registration open for Class Nursery to 9th and 11th for Session 2026-27 at Gopal Saraswati Vidya Mandir, Raebareli."
        breadcrumb="Admissions"
      />

      <section className="border-b border-[#d8c0a2] bg-[#faf2e8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Verified Admission Details & Portals */}
            <div className="space-y-6 lg:col-span-6">
              <SectionHeader
                eyebrow="Official Registration"
                title="Apply via the Official School Portal"
                subtitle="Published on February 18, 2026 — Registration has started for Admission for Class Nursery to 9th and 11th for Session 2026-27."
              />

              <div className="rounded-2xl border border-[#d8c0a2] bg-[#7c2d12] p-6 text-white">
                <div className="flex items-center gap-2 text-[#fbbf24]">
                  <GraduationCap className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Official Admission System
                  </span>
                </div>
                <h3 className="font-heading mt-2 text-xl font-bold">
                  Online Application for Session 2026-27
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                  Complete and submit student registration directly on the
                  authorized admission portal managed by GSVM Raebareli.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={SCHOOL_INFO.externalLinks.admissionPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#b86f50] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b86f50]"
                  >
                    <span>Open Online Registration Portal</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#d8c0a2] bg-[#eedcc6] p-6">
                <h3 className="font-heading text-base font-semibold text-[#231610]">
                  Verified Reference Documents &amp; Contacts
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href="http://www.gopalsvm.org/wp-content/uploads/2026/05/Fee-Structure.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] px-4 py-3 text-xs font-semibold text-[#7c2d12] transition hover:border-[#682d36]"
                  >
                    <span>Fee Structure (PDF)</span>
                    <Download className="h-4 w-4" />
                  </a>
                  <a
                    href="http://www.gopalsvm.org/wp-content/uploads/2021/08/TC-1.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] px-4 py-3 text-xs font-semibold text-[#7c2d12] transition hover:border-[#682d36]"
                  >
                    <span>TC Format (PDF)</span>
                    <Download className="h-4 w-4" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-[#d8c0a2] pt-3 text-xs text-[#5c4638]">
                  <a
                    href={`tel:${SCHOOL_INFO.phone}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#231610] hover:text-[#d9530f]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#7c2d12]" />
                    Office: {SCHOOL_INFO.phone}
                  </a>
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#231610] hover:text-[#d9530f]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#7c2d12]" />
                    {SCHOOL_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Frontend Enquiry Composer (No backend / no fake submission) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#d8c0a2] bg-[#eedcc6]/65 p-6 sm:p-8">
                <h2 className="font-heading text-xl font-semibold text-[#231610]">
                  Admission Enquiry Draft Helper
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5c4638]">
                  Validate your enquiry details locally and open them directly in
                  your email client addressed to{" "}
                  <span className="font-semibold text-[#7c2d12]">
                    {SCHOOL_INFO.email}
                  </span>
                  .
                </p>

                <form onSubmit={handlePrepare} noValidate className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="adm-student"
                      className="mb-1 block text-xs font-semibold text-[#231610]"
                    >
                      Student Full Name *
                    </label>
                    <input
                      id="adm-student"
                      type="text"
                      value={form.studentName}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, studentName: e.target.value }))
                      }
                      className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] px-3 text-sm text-[#231610]"
                      placeholder="Enter student name"
                    />
                    {errors.studentName && (
                      <p className="mt-1 text-xs text-[#7c2d12]">
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="adm-parent"
                        className="mb-1 block text-xs font-semibold text-[#231610]"
                      >
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="adm-parent"
                        type="text"
                        value={form.parentName}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, parentName: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] px-3 text-sm text-[#231610]"
                        placeholder="Enter parent name"
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-xs text-[#7c2d12]">
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="adm-class"
                        className="mb-1 block text-xs font-semibold text-[#231610]"
                      >
                        Class Applying For *
                      </label>
                      <select
                        id="adm-class"
                        value={form.applyingClass}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, applyingClass: e.target.value }))
                        }
                        className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] px-3 text-sm text-[#231610]"
                      >
                        {CLASS_OPTIONS.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="adm-phone"
                      className="mb-1 block text-xs font-semibold text-[#231610]"
                    >
                      Guardian Phone Number *
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="h-10 w-full rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] px-3 text-sm text-[#231610]"
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#7c2d12]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-msg"
                      className="mb-1 block text-xs font-semibold text-[#231610]"
                    >
                      Questions or Hostel Requirement (Optional)
                    </label>
                    <textarea
                      id="adm-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] p-3 text-sm text-[#231610]"
                      placeholder="Optional stream preference or transport question..."
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#7c2d12] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3e140e]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Prepare Email Draft</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] px-4 py-2.5 text-sm font-semibold text-[#231610] transition hover:border-[#682d36]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[#7c2d12]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      <span>{copied ? "Copied Details" : "Copy Text"}</span>
                    </button>
                  </div>

                  {preparedMailto && (
                    <div className="rounded-xl border border-[#7c2d12]/30 bg-[#eedcc6] p-4 text-xs text-[#7c2d12]">
                      <p className="font-semibold">
                        Enquiry validated locally — ready to send via your email app:
                      </p>
                      <a
                        href={preparedMailto}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#3e140e] px-3.5 py-2 font-semibold text-white hover:bg-[#3e140e]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email App ({SCHOOL_INFO.email})</span>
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
