import { useRef, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Container } from "@/shared/components/common/Container";
import RevealImage from "@/shared/components/RevealImage";
import { subscribe } from "../../api/newsletterApi";

const schema = z.object({
  email: z.string().trim().min(1, "Enter your email address.").max(254).email("Enter a valid email address."),
  consentAccepted: z.boolean().refine(value => value, "Please agree to receive aviation updates."),
  website: z.string().max(200),
});

function NewsletterForm({ content, source }) {
  const [receipt, setReceipt] = useState("");
  const pending = useRef(false);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "", consentAccepted: false, website: "" },
  });

  async function submit(values) {
    if (pending.current) return;
    pending.current = true;
    try {
      await subscribe({ ...values, source });
      reset();
      setReceipt("Thank you. Your request has been received.");
    } catch (error) {
      const message = error.response?.status === 429
        ? "Too many attempts. Please try again in 15 minutes."
        : "We couldn't save your request. Please try again later.";
      setError("root", { message });
    } finally {
      pending.current = false;
    }
  }

  if (!content.privacyText?.trim()) return <p>Subscriptions are temporarily unavailable.</p>;
  return (
    <form noValidate onSubmit={event => handleSubmit(submit)(event)} onChange={() => setReceipt("")} className="space-y-3">
      <input type="text" hidden tabIndex={-1} autoComplete="off" {...register("website")} />
      <div className="flex flex-col gap-4 sm:flex-row">
        <input type="email" autoComplete="email" aria-label="Newsletter email address" required
          aria-invalid={!!errors.email} placeholder={content.placeholder} {...register("email")}
          className="min-h-14 min-w-0 flex-1 rounded-full bg-white px-6 text-slate-950 placeholder:text-home-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-15" />
        <button type="submit" disabled={isSubmitting}
          className="site-action inline-flex min-h-14 items-center justify-center gap-1 rounded-full bg-home-coral px-8 font-bold transition-colors hover:bg-rose-700 disabled:opacity-70 xl:min-w-[210px]">
          {isSubmitting ? "Saving..." : content.submitButtonText}
          <ArrowUpRight className="site-action-icon size-4" aria-hidden="true" />
        </button>
      </div>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" required aria-invalid={!!errors.consentAccepted} {...register("consentAccepted")} className="mt-0.5 size-4 shrink-0 accent-home-medium" />
        I agree to receive aviation updates by email.
      </label>
      <p className="text-sm text-slate-300">{content.privacyText} <Link className="underline" to="/privacy-policy">Privacy Policy</Link> · <Link className="underline" to="/contact-us">Contact Us</Link></p>
      {(errors.email || errors.consentAccepted || errors.root) && (
        <p role="alert" className="text-sm text-rose-200">{errors.email?.message || errors.consentAccepted?.message || errors.root?.message}</p>
      )}
      {receipt && <p role="status">{receipt}</p>}
    </form>
  );
}

export default function NewsletterSection({ content, source = "blogs" }) {
  return (
    <Container as="section" className="pt-10 [--container-max-width:1296px]">
      <div className={`grid gap-6 rounded-[28px] bg-[#0c192b] p-5 text-white lg:gap-10 ${content.image?.url ? "lg:grid-cols-[minmax(0,1fr)_38%]" : ""}`}>
        <div className="min-w-0 self-center py-2 sm:px-6 lg:py-5">
          <Mail className="mb-7 size-[52px] rounded-full bg-home-medium p-4 lg:mb-10" aria-hidden="true" />
          {content.subheading && <p className="mb-2 font-semibold">{content.subheading}</p>}
          <h2 className="text-3xl leading-snug font-bold tracking-tight text-white lg:text-[clamp(2rem,3vw,42px)]">{content.heading}</h2>
          <p className="mt-4 mb-7 text-lg leading-snug">{content.description}</p>
          <NewsletterForm content={content} source={source} />
        </div>
        <RevealImage media={content.image} alt={content.image?.altText || ""} sizes="(min-width:1024px) 476px, 90vw"
          frameClassName="photo-motion relative aspect-[1.5] rounded-[20px] lg:aspect-auto lg:min-h-[430px]"
          className="absolute inset-0 size-full object-cover" />
      </div>
    </Container>
  );
}
