import { Link, useLocation } from "react-router-dom";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Mail, MapPin, MessageCircle, Phone, UserRound, Users } from "lucide-react";

import { useDirectory } from "@/features/services/hooks/useServices";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { submitEnquiry } from "../api/enquiryApi";
import { enquirySchema, todayInIndia } from "../schemas/enquirySchema";

const DEFAULTS = {
  name: "", phone: "", email: "", service: "", departure: "", destination: "",
  travelDate: "", passengers: "", message: "", consentAccepted: false, website: "",
};

const FIELDS = [
  { name: "name", label: "Full Name", placeholder: "Enter full name", icon: UserRound, autoComplete: "name", required: true, maxLength: 150 },
  { name: "phone", label: "Mobile Number", placeholder: "Enter mobile number", icon: Phone, type: "tel", autoComplete: "tel", required: true },
  { name: "email", label: "Email Address", placeholder: "Enter email address", icon: Mail, type: "email", autoComplete: "email", required: true, maxLength: 254 },
  { name: "service", label: "Select Service", icon: ChevronDown },
  { name: "departure", label: "Departure Location", placeholder: "Enter departure location", icon: MapPin, maxLength: 200 },
  { name: "destination", label: "Destination / Event Location", placeholder: "Enter destination", icon: MapPin, maxLength: 200 },
  { name: "travelDate", label: "Preferred Date", icon: CalendarDays, type: "date" },
  { name: "passengers", label: "Number of Passengers", placeholder: "Enter passengers", icon: Users, type: "number", min: 1, max: 500, step: 1 },
  { name: "message", label: "Additional Requirements", placeholder: "Tell us about your aviation requirements", icon: MessageCircle, maxLength: 5000 },
];

const byName = Object.fromEntries(FIELDS.map((field) => [field.name, field]));

const CONTACT_FIELDS = [
  { ...byName.name, placeholder: "Enter your full name" },
  byName.email,
  { ...byName.phone, label: "Phone Number", placeholder: "Enter phone number" },
  { name: "company", label: "Company Name (Optional)", icon: Users, placeholder: "Enter company name", autoComplete: "organization", maxLength: 150 },
  { ...byName.service, label: "Service Interested In", required: true },
  { ...byName.message, label: "Your Message", placeholder: "Tell us about your aviation requirements...", required: true },
];

const CONTACT_DEFAULTS = {
  name: "", email: "", phone: "", company: "", service: "", message: "", consentAccepted: false, website: "",
};

function CharterInput({ field, id, registration, error, services, contact }) {
  const { name, label, icon: Icon, ...inputProps } = field;
  const isService = name === "service";
  const isMessage = name === "message";
  const unavailable = Boolean(services.error) || (contact && !services.data?.length);
  const servicePrompt = contact ? "Select a service" : "Choose a service";
  const props = {
    id,
    ...registration,
    ...inputProps,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `min-h-12 w-full min-w-0 rounded-lg border bg-white py-3 pr-10 pl-3 text-sm text-home-heading shadow-xs focus:border-home-medium focus:outline-none focus:ring-1 focus:ring-home-medium ${error ? "border-[#b92335]" : "border-[#e2e8e9]"}`,
  };

  return (
    <div className={isMessage || (contact && isService) ? "sm:col-span-2" : undefined}>
      <label className="mb-1.5 block text-[13px] font-medium" htmlFor={id}>{label}{contact && field.required && " *"}</label>
      <div className="relative">
        {isService ? (
          <select {...props} className={`${props.className} appearance-none disabled:text-home-muted`} disabled={services.loading || unavailable}>
            <option value="">{services.loading ? "Loading services…" : unavailable ? "Services unavailable" : servicePrompt}</option>
            {(services.data || []).map((item) => <option key={item._id} value={item._id}>{item.title}</option>)}
          </select>
        ) : isMessage ? (
          <textarea {...props} rows={3} />
        ) : (
          <input {...props}
            type={inputProps.type || "text"}
            min={name === "travelDate" ? todayInIndia() : inputProps.min}
            className={name === "travelDate" ? `${props.className} pr-3 scheme-light` : props.className}
          />
        )}
        {name !== "travelDate" && <Icon className="pointer-events-none absolute top-4 right-3 size-4 text-home-medium" aria-hidden="true" />}
      </div>
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-[#a5192b]">{error}</p>}
    </div>
  );
}

export default function CharterForm({ content, contactSchema, consent }) {
  const contact = Boolean(contactSchema);
  const defaults = contact ? CONTACT_DEFAULTS : DEFAULTS;
  const SubmitIcon = contact ? ArrowUpRight : ArrowRight;
  const id = useId();
  const services = useDirectory();
  const { search } = useLocation();
  const slug = new URLSearchParams(search).get("service");
  const request = useRef(null);
  const [reference, setReference] = useState(null);
  const submitting = useRef(false);
  const { register, handleSubmit, reset, setError, setValue, formState: { isSubmitting, errors } } = useForm({
    defaultValues: defaults,
    resolver: zodResolver(contactSchema || enquirySchema),
  });

  useEffect(() => {
    if (!slug || !services.data) return;
    const selected = services.data.find(service => service.slug === slug);
    setValue("service", selected?._id || "");
  }, [slug, services.data, setValue]);

  const submit = async (values) => {
    if (submitting.current) return;
    setReference(null);
    if (contact && !services.data?.some((item) => item._id === values.service)) {
      setError("service", { message: "Select an available service" });
      return;
    }
    submitting.current = true;
    try {
      const payload = JSON.stringify(values);
      if (request.current?.payload !== payload) {
        request.current = { payload, id: crypto.randomUUID?.() };
      }
      const result = await submitEnquiry(values, contact ? "contact" : "home", request.current.id);
      request.current = null;
      reset();
      setReference(result.referenceNumber);
    } catch (error) {
      const issues = error.response?.data?.errors ?? [];
      for (const issue of issues) {
        if (Object.hasOwn(defaults, issue?.field) && issue.field !== "website") {
          setError(issue.field, { type: "server", message: issue.message });
        }
      }
      const fallback = "Your enquiry could not be submitted. Please try again.";
      const message = error.response?.status === 429
        ? "Too many submissions. Please wait a few minutes before trying again."
        : error.response?.status >= 500 ? fallback : getErrorMessage(error, fallback);
      setError("root.server", { message });
    } finally {
      submitting.current = false;
    }
  };

  return (
    <form onChange={() => { if (reference) setReference(null); }} className={contact ? "contact-form" : undefined} onSubmit={(event) => handleSubmit(submit)(event)} noValidate>
      <fieldset disabled={isSubmitting} className="min-w-0">
        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          {(contact ? CONTACT_FIELDS : FIELDS).map((field) => (
            <CharterInput contact={contact} key={field.name} field={field} id={`${id}-${field.name}`} services={services}
              registration={register(field.name)} error={errors[field.name]?.message} />
          ))}
        </div>
        {contact && !services.loading && !services.data?.length && (
          <div role="alert" className="mt-2 text-sm text-home-muted">
            {services.error ? "Services could not be loaded." : "No services are available at the moment."}
            <button type="button" onClick={services.retry} className="ml-2 min-h-11 font-bold text-home-teal underline">Retry</button>
          </div>
        )}
        {!contact && services.error && <p className="mt-2 text-sm text-home-muted">You can submit an enquiry without selecting a service.</p>}
        <div hidden aria-hidden="true">
          <label htmlFor={`${id}-website`}>Leave this field empty</label>
          <input id={`${id}-website`} autoComplete="off" tabIndex={-1} {...register("website")} />
        </div>
        <label className="mt-3 flex items-start gap-2.5 text-sm text-home-muted">
          <input type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-home-teal" {...register("consentAccepted")}
            aria-invalid={Boolean(errors.consentAccepted)}
            aria-describedby={errors.consentAccepted ? `${id}-consent-error` : undefined} />
          {consent || content.privacyText || "I consent to being contacted about this charter enquiry."}
        </label>
        {!contact && <Link className="text-sm underline" to="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>}
        {errors.consentAccepted && <p id={`${id}-consent-error`} className="mt-1 text-sm text-[#a5192b]">{errors.consentAccepted.message}</p>}
        {errors.root?.server && <p role="alert" className="mt-3 text-sm text-[#a5192b]">{errors.root.server.message}</p>}
        <button type="submit" disabled={isSubmitting || (contact && !services.data?.length)} className="mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-home-coral px-5 font-bold text-home-heading transition-colors hover:bg-[#ff6671] disabled:opacity-70 motion-reduce:transition-none">
          {isSubmitting ? "Submitting…" : content.submitButtonText || "Request a Free Quote"}
          <SubmitIcon className="size-[18px]" aria-hidden="true" />
        </button>
        {contact && content.privacyText && <p className="mt-4 text-sm text-slate-600">{content.privacyText}</p>}
      </fieldset>
      {reference && (
        <p role="status" className="mt-4 rounded-lg bg-home-cyan p-3 text-sm text-home-teal">
          {content.successMessage || "Your enquiry was submitted."} Reference <strong>{reference}</strong>
        </p>
      )}
    </form>
  );
}
