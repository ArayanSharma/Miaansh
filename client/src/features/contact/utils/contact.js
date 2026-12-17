export function secureUrl(value) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
}

export function officeDetails(settings) {
  const office = settings?.office ?? {};
  const phone = settings?.contact?.phones?.[0]?.number;
  const email = settings?.contact?.emails?.[0]?.email;
  const parts = [office.address, office.city, office.state, office.postalCode];
  const address = parts.some(Boolean) ? [...parts, office.country].filter(Boolean).join(", ") : "";
  const embed = secureUrl(office.mapEmbedUrl);
  const url = embed && new URL(embed);

  return {
    name: settings?.general?.siteName,
    address,
    hours: office.businessHours,
    directions: secureUrl(office.mapUrl),
    embed: url?.origin === "https://www.google.com" && url.pathname === "/maps/embed" && url.searchParams.get("pb") ? embed : undefined,
    phone,
    email,
    call: /^\+?[1-9]\d{7,14}$/.test(phone || "") ? `tel:${phone}` : undefined,
    mail: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : undefined,
  };
}

export function scrollToEnquiry(event) {
  const target = document.getElementById("contact-enquiry");
  if (!target || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

export function contactAction(button) {
  return button?.href === "/contact-us#contact-enquiry" && button.target !== "_blank" ? scrollToEnquiry : undefined;
}
