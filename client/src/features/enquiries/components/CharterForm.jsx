import { useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, ChevronDown, Mail, MapPin, MessageCircle, Phone, UserRound, Users } from "lucide-react";

import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { getServiceOptions } from "@/features/services/api/serviceApi";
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

function CharterInput({ field, id, registration, error, services }) {
  const { name, label, icon: Icon, ...inputProps } = field;
  const isService = name === "service";
  const isMessage = name === "message";
  const props = {
    id,
    ...registration,
    ...inputProps,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `min-h-12 w-full rounded-lg border bg-white py-3 pr-10 pl-3 text-sm text-home-heading shadow-xs focus:border-home-medium focus:outline-none focus:ring-1 focus:ring-home-medium ${error ? "border-[#b92335]" : "border-[#e2e8e9]"}`,
  };

  return (
    <div className={isMessage ? "sm:col-span-2" : undefined}>
      <label className="mb-1.5 block text-[13px] font-medium" htmlFor={id}>{label}</label>
      <div className="relative">
        {isService ? (
          <select {...props} className={`${props.className} appearance-none disabled:text-home-muted`} disabled={services.loading || Boolean(services.error)}>
            <option value="">{services.loading ? "Loading services…" : services.error ? "Services unavailable" : "Choose a service"}</option>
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

export default function CharterForm({ content }) {
  const id = useId();
  const services = usePublicResource(getServiceOptions);
  const [reference, setReference] = useState(null);
  const submitting = useRef(false);
  const { register, handleSubmit, reset, setError, formState: { isSubmitting, errors } } = useForm({
    defaultValues: DEFAULTS,
    resolver: zodResolver(enquirySchema),
  });

  const submit = async (values) => {
    if (submitting.current) return;
    setReference(null);
    submitting.current = true;
    try {
      const result = await submitEnquiry(values);
      reset();
      setReference(result.referenceNumber);
    } catch (error) {
      const issues = error.response?.data?.errors ?? [];
      for (const issue of issues) {
        if (Object.hasOwn(DEFAULTS, issue?.field) && issue.field !== "website") {
          setError(issue.field, { type: "server", message: issue.message });
        }
      }
      setError("root.server", { message: getErrorMessage(error, "Your enquiry could not be submitted. Please try again.") });
    } finally {
      submitting.current = false;
    }
  };

  return (
    <form onSubmit={(event) => handleSubmit(submit)(event)} noValidate>
      <fieldset disabled={isSubmitting} className="min-w-0">
        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <CharterInput key={field.name} field={field} id={`${id}-${field.name}`} services={services}
              registration={register(field.name)} error={errors[field.name]?.message} />
          ))}
        </div>
        {services.error && <p className="mt-2 text-sm text-home-muted">You can submit an enquiry without selecting a service.</p>}
        <div hidden aria-hidden="true">
          <label htmlFor={`${id}-website`}>Leave this field empty</label>
          <input id={`${id}-website`} autoComplete="off" tabIndex={-1} {...register("website")} />
        </div>
        <label className="mt-3 flex items-start gap-2.5 text-sm text-home-muted">
          <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-home-teal" {...register("consentAccepted")}
            aria-invalid={Boolean(errors.consentAccepted)}
            aria-describedby={errors.consentAccepted ? `${id}-consent-error` : undefined} />
          {content.privacyText || "I consent to being contacted about this charter enquiry."}
        </label>
        {errors.consentAccepted && <p id={`${id}-consent-error`} className="mt-1 text-sm text-[#a5192b]">{errors.consentAccepted.message}</p>}
        {errors.root?.server && <p role="alert" className="mt-3 text-sm text-[#a5192b]">{errors.root.server.message}</p>}
        <button type="submit" disabled={isSubmitting} className="mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-home-coral px-5 font-bold text-home-heading transition-colors hover:bg-[#ff6671] disabled:opacity-70 motion-reduce:transition-none">
          {isSubmitting ? "Submitting…" : content.submitButtonText || "Request a Free Quote"}
          <ArrowRight className="size-[18px]" aria-hidden="true" />
        </button>
      </fieldset>
      {reference && (
        <p role="status" className="mt-4 rounded-lg bg-home-cyan p-3 text-sm text-home-teal">
          {content.successMessage || "Your enquiry was submitted."} Reference <strong>{reference}</strong>
        </p>
      )}
    </form>
  );
}
