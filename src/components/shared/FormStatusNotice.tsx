import { CheckCircle2, Info, Mail } from "lucide-react";

interface FormStatusNoticeProps {
  mode: "live-sent" | "demo-ready";
  summaryLines: { label: string; value: string }[];
  fallbackEmail?: string;
  subjectLine?: string;
  onReset: () => void;
  accentClass?: string;
}

/**
 * Honestly communicates form state:
 * - "live-sent": shown ONLY when a real NEXT_PUBLIC_FORM_ENDPOINT returned 2xx.
 * - "demo-ready": shown when no backend is configured, avoiding false delivery claims.
 */
export function FormStatusNotice({
  mode,
  summaryLines,
  fallbackEmail,
  subjectLine = "New Website Enquiry",
  onReset,
  accentClass = "text-[#f9570e]",
}: FormStatusNoticeProps) {
  const mailtoBody = summaryLines.map((l) => `${l.label}: ${l.value}`).join("\n");
  const mailtoHref = fallbackEmail
    ? `mailto:${fallbackEmail}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(mailtoBody)}`
    : null;

  if (mode === "live-sent") {
    return (
      <div
        role="status"
        className="p-6 border border-emerald-600/30 bg-emerald-50 text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-base mb-1">Enquiry Sent</h3>
            <p className="text-sm text-emerald-900/80 mb-4">
              Your details have been submitted to the connected endpoint. Thank you for reaching out.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="text-sm font-medium underline underline-offset-4 hover:opacity-80 cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="p-6 border border-current/20 bg-black/[0.03]"
    >
      <div className="flex items-start gap-3">
        <Info className={`w-5 h-5 mt-0.5 shrink-0 ${accentClass}`} aria-hidden="true" />
        <div className="w-full">
          <h3 className="font-semibold text-base mb-1">
            Form Validated — Email Backend Not Connected Yet
          </h3>
          <p className="text-sm opacity-80 leading-relaxed mb-4">
            Your enquiry passed validation, but this preview does not have a live email server or
            API endpoint configured—so no message was sent over the internet. To activate live
            delivery, set <code className="px-1 py-0.5 bg-black/10 text-xs">NEXT_PUBLIC_FORM_ENDPOINT</code>{" "}
            (documented in <code className="px-1 py-0.5 bg-black/10 text-xs">README.md</code>).
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs border-t border-b border-current/15 py-3 mb-4">
            {summaryLines
              .filter((line) => line.value.trim().length > 0)
              .map((line) => (
                <div key={line.label}>
                  <dt className="uppercase tracking-wider opacity-60 font-medium">{line.label}</dt>
                  <dd className="font-medium mt-0.5 break-words">{line.value}</dd>
                </div>
              ))}
          </dl>

          <div className="flex flex-wrap items-center gap-4">
            {mailtoHref && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:opacity-80"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Open in your email app ({fallbackEmail})
              </a>
            )}
            <button
              type="button"
              onClick={onReset}
              className="text-sm font-medium opacity-75 hover:opacity-100 underline underline-offset-4 cursor-pointer"
            >
              Edit or clear form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
