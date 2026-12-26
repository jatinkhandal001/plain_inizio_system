import { useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";

export const CONTACT_EMAIL = "projects@inizio.in";
// Registered company name, shown in the footer and contact block.
export const LEGAL_NAME = "INZIO SALES AND SOLUTIONS PRIVATE LIMITED";
export const NOT_SURE = "Not sure";

const projectTypes = ["Residential", "Commercial", "Office / workplace", "Hospitality", "Architect / builder", "Other"];
const checkedFields = ["name", "phone", "email", "location", "message"] as const;
const MESSAGE_LIMIT = 2000;
const TIMEOUT_MS = 15000;

type CheckedField = (typeof checkedFields)[number];
type Errors = Partial<Record<CheckedField, string>>;
type Status = { type: "idle" | "sending" | "sent" } | { type: "failed"; message: string; mailto: string };

function validate(field: CheckedField, raw: string): string {
  const value = raw.trim();
  const hasLetter = /\p{L}/u.test(value);

  switch (field) {
    case "name":
      if (!value) return "Enter your name.";
      return value.length < 2 || !hasLetter ? "Enter your full name." : "";
    case "phone": {
      if (!value) return "Enter your phone number.";
      const digits = value.replace(/\D/g, "");
      const valid = /^\+?[\d\s().-]+$/.test(value) && digits.length >= 10 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
      return valid ? "" : "Enter a valid phone number with 10 to 15 digits.";
    }
    case "email":
      return value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? "Enter a valid email address, or leave this blank." : "";
    case "location":
      if (!value) return "Enter your city or state.";
      return value.length < 2 || !hasLetter ? "Enter a city or state name." : "";
    case "message":
      return value.length > MESSAGE_LIMIT ? `Keep this under ${MESSAGE_LIMIT} characters.` : "";
  }
}

function buildMailto(data: URLSearchParams) {
  const lines = [
    ["Name", "name"], ["Phone", "phone"], ["Email", "email"], ["City / State", "location"],
    ["Project type", "projectType"], ["Category", "category"], ["Requirement", "message"]
  ].map(([label, key]) => `${label}: ${data.get(key) || "-"}`);

  const subject = `Project enquiry from ${data.get("name")}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

type Props = {
  categories: string[];
  category: string;
  onCategoryChange: (category: string) => void;
};

function EnquiryForm({ categories, category, onCategoryChange }: Props) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [messageLength, setMessageLength] = useState(0);
  const result = useRef<HTMLDivElement>(null);

  // Bring the outcome on screen; on phones it can sit below the send button.
  useEffect(() => {
    if (status.type === "sent" || status.type === "failed") result.current?.scrollIntoView({ block: "nearest" });
  }, [status]);

  function setFieldError(field: CheckedField, value: string) {
    setErrors(current => ({ ...current, [field]: validate(field, value) }));
  }

  function fieldProps(field: CheckedField) {
    return {
      id: `enquiry-${field}`,
      name: field,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
      // Check on leaving a filled field; empty required fields wait for submit.
      onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (event.target.value) setFieldError(field, event.target.value);
      },
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (errors[field]) setFieldError(field, event.target.value);
        if (field === "message") setMessageLength(event.target.value.length);
      }
    };
  }

  function errorText(field: CheckedField) {
    return errors[field] ? <span className="error" id={`enquiry-${field}-error`}>{errors[field]}</span> : null;
  }

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.type === "sending") return;

    const form = event.currentTarget;
    const data = new URLSearchParams();
    new FormData(form).forEach((value, key) => data.append(key, String(value).trim()));

    const nextErrors: Errors = {};
    checkedFields.forEach(field => {
      const message = validate(field, data.get(field) ?? "");
      if (message) nextErrors[field] = message;
    });
    setErrors(nextErrors);

    const firstInvalid = checkedFields.find(field => nextErrors[field]);
    if (firstInvalid) {
      setStatus({ type: "idle" });
      form.querySelector<HTMLElement>(`#enquiry-${firstInvalid}`)?.focus();
      return;
    }

    if (["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)) {
      setStatus({ type: "failed", message: "Online sending works on the published site only.", mailto: buildMailto(data) });
      return;
    }

    setStatus({ type: "sending" });
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      form.reset();
      onCategoryChange(NOT_SURE);
      setMessageLength(0);
      setStatus({ type: "sent" });
    } catch (error) {
      console.error("Unable to submit project enquiry", error);
      setStatus({ type: "failed", message: "We could not send your enquiry online.", mailto: buildMailto(data) });
    } finally {
      window.clearTimeout(timer);
    }
  }

  const sending = status.type === "sending";

  return (
    <form className="form" name="project-enquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" noValidate onSubmit={submitEnquiry}>
      <input type="hidden" name="form-name" value="project-enquiry" />
      <p hidden><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

      <label>
        <span>Name</span>
        <input {...fieldProps("name")} autoComplete="name" maxLength={80} required />
        {errorText("name")}
      </label>
      <label>
        <span>Phone</span>
        <input {...fieldProps("phone")} type="tel" autoComplete="tel" maxLength={24} required />
        {errorText("phone")}
      </label>
      <label>
        <span>Email <em>optional</em></span>
        <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} />
        {errorText("email")}
      </label>
      <label>
        <span>City / State</span>
        <input {...fieldProps("location")} autoComplete="address-level2" maxLength={100} required />
        {errorText("location")}
      </label>
      <label>
        <span>Project type</span>
        <select name="projectType">
          {projectTypes.map(type => <option key={type}>{type}</option>)}
        </select>
      </label>
      <label>
        <span>Category</span>
        <select name="category" value={category} onChange={event => onCategoryChange(event.target.value)}>
          <option>{NOT_SURE}</option>
          {categories.map(title => <option key={title}>{title}</option>)}
        </select>
      </label>
      <label className="full">
        <span>Requirement <em>optional</em></span>
        <textarea {...fieldProps("message")} rows={5} maxLength={MESSAGE_LIMIT} placeholder="Product type, approximate dimensions, quantity, finish, project stage" />
        <span className="hint">{messageLength} / {MESSAGE_LIMIT}</span>
        {errorText("message")}
      </label>

      <div className="full form-foot">
        <button className="button primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send enquiry"}</button>
        <p className="hint">We use these details to respond to your enquiry.</p>
      </div>

      <div className="full" aria-live="polite" ref={result}>
        {status.type === "sent" && <p className="status">Thank you. Your enquiry has been received.</p>}
        {status.type === "failed" && (
          <p className="status failed">
            {status.message} <a href={status.mailto}>Email this enquiry instead</a>. Your details are filled in for you.
          </p>
        )}
      </div>
    </form>
  );
}

export default EnquiryForm;
