"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { companyDetails } from "@/data/company";

type FormField = "name" | "email" | "phone" | "quantity" | "message";
type FormErrors = Partial<Record<FormField, string>>;

type ProductContext = {
  name: string;
  brand: string;
  model: string;
};

function ContactFormFields() {
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const [product, setProduct] = useState("");
  const [productContext, setProductContext] = useState<ProductContext>({
    name: "",
    brand: "",
    model: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [emailDraftHref, setEmailDraftHref] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(search);
    const name = params.get("product") ?? "";
    const brand = params.get("brand") ?? "";
    const model = params.get("model") ?? "";

    setProduct(
      [
        name,
        brand && `Brand: ${brand}`,
        model && `Model / series: ${model}`,
      ]
        .filter(Boolean)
        .join(" · "),
    );
    setProductContext({ name, brand, model });
    setEmailDraftHref("");
  }, [search]);

  function clearFieldError(field: FormField) {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
    setEmailDraftHref("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const quantity = String(formData.get("quantity") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const emailInput = form.elements.namedItem("email");
    const phoneDigits = phone.replace(/\D/g, "");
    const nextErrors: FormErrors = {};

    if (!name) {
      nextErrors.name = "Enter your full name.";
    }
    if (!email) {
      nextErrors.email = "Enter your email address.";
    } else if (
      emailInput instanceof HTMLInputElement &&
      !emailInput.validity.valid
    ) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!phone) {
      nextErrors.phone = "Enter your phone number.";
    } else if (
      !/^\+?[0-9\s().-]+$/.test(phone) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone =
        "Enter a valid phone number with 7 to 15 digits.";
    }
    if (
      quantity &&
      (!/^\d+$/.test(quantity) || Number(quantity) < 1)
    ) {
      nextErrors.quantity = "Enter a whole quantity greater than zero.";
    }
    if (!message) {
      nextErrors.message = "Describe your product or technical requirements.";
    }

    setErrors(nextErrors);
    setEmailDraftHref("");

    const firstInvalidField = Object.keys(nextErrors)[0] as
      | FormField
      | undefined;
    if (firstInvalidField) {
      form.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }

    const fields = [
      `Name: ${name}`,
      `Company: ${formData.get("company") || "Not provided"}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Product / brand / model: ${formData.get("product") || "Not provided"}`,
      `Quantity: ${quantity || "Not provided"}`,
      "",
      "Requirements:",
      message,
    ];
    const subject = encodeURIComponent("Website enquiry");
    const body = encodeURIComponent(fields.join("\n"));

    setEmailDraftHref(
      `mailto:${companyDetails.email}?subject=${subject}&body=${body}`,
    );
  }

  const whatsappMessage = [
    "Hello Quantum India Engineering,",
    productContext.name
      ? `Product: ${productContext.name}`
      : product.trim()
        ? `Product / brand / model: ${product.trim()}`
        : "",
    productContext.brand ? `Brand: ${productContext.brand}` : "",
    productContext.model
      ? `Model / series: ${productContext.model}`
      : "",
    "I would like to discuss an enquiry.",
  ]
    .filter(Boolean)
    .join("\n");
  const whatsappHref = `https://wa.me/${companyDetails.phone.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;
  const inputClasses =
    "mt-2 min-h-11 w-full border border-steel-200 bg-white px-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-steel-500 focus:border-orange-500";
  const labelClasses = "block text-xs font-semibold text-navy-950";

  function fieldClasses(error?: string) {
    return `${inputClasses}${error ? " border-red-600" : ""}`;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClasses}>
          Full name <span className="text-orange-600">*</span>
          <input
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={() => clearFieldError("name")}
            className={fieldClasses(errors.name)}
            placeholder="Your name"
          />
          {errors.name && (
            <span id="name-error" role="alert" className="mt-1 block text-xs text-red-700">
              {errors.name}
            </span>
          )}
        </label>
        <label className={labelClasses}>
          Company
          <input
            name="company"
            autoComplete="organization"
            onChange={() => setEmailDraftHref("")}
            className={inputClasses}
            placeholder="Company / organization"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClasses}>
          Email address <span className="text-orange-600">*</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearFieldError("email")}
            className={fieldClasses(errors.email)}
            placeholder="you@company.com"
          />
          {errors.email && (
            <span id="email-error" role="alert" className="mt-1 block text-xs text-red-700">
              {errors.email}
            </span>
          )}
        </label>
        <label className={labelClasses}>
          Phone number <span className="text-orange-600">*</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onChange={() => clearFieldError("phone")}
            className={fieldClasses(errors.phone)}
            placeholder="+91 00000 00000"
          />
          {errors.phone && (
            <span id="phone-error" role="alert" className="mt-1 block text-xs text-red-700">
              {errors.phone}
            </span>
          )}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_150px]">
        <label className={labelClasses}>
          Product / brand / model
          <input
            name="product"
            value={product}
            onChange={(event) => {
              setProduct(event.target.value);
              setProductContext({ name: "", brand: "", model: "" });
              setEmailDraftHref("");
            }}
            className={inputClasses}
            placeholder="Product, manufacturer or model"
          />
        </label>
        <label className={labelClasses}>
          Quantity
          <input
            type="number"
            name="quantity"
            min="1"
            step="1"
            inputMode="numeric"
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={errors.quantity ? "quantity-error" : undefined}
            onChange={() => clearFieldError("quantity")}
            className={fieldClasses(errors.quantity)}
            placeholder="e.g. 2"
          />
          {errors.quantity && (
            <span id="quantity-error" role="alert" className="mt-1 block text-xs text-red-700">
              {errors.quantity}
            </span>
          )}
        </label>
      </div>

      <label className={labelClasses}>
        Message or technical requirements{" "}
        <span className="text-orange-600">*</span>
        <textarea
          name="message"
          required
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={() => clearFieldError("message")}
          className={`mt-2 w-full resize-y border border-steel-200 bg-white px-3 py-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-steel-500 focus:border-orange-500${errors.message ? " border-red-600" : ""}`}
          placeholder="Share the application, size, pressure rating, material or other requirements."
        />
        {errors.message && (
          <span id="message-error" role="alert" className="mt-1 block text-xs text-red-700">
            {errors.message}
          </span>
        )}
      </label>

      <p className="text-xs leading-5 text-steel-500">
        This static website does not store or send enquiries. Continue by
        reviewing and sending the prepared email, or use WhatsApp.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="submit" className="button-primary">
          Prepare email enquiry <ArrowUpRight size={15} aria-hidden="true" />
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 border border-steel-200 bg-white px-4 py-3 text-sm font-semibold text-navy-950 transition-colors hover:border-orange-500 hover:text-orange-600"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Continue in WhatsApp
        </a>
      </div>

      {emailDraftHref && (
        <div
          role="status"
          className="border border-steel-200 bg-paper p-4 text-sm leading-6 text-navy-950"
        >
          <p>
            This website has not sent your enquiry. Open your email app, review
            the prepared draft, and select Send.
          </p>
          <a
            href={emailDraftHref}
            className="mt-3 inline-flex min-h-10 items-center gap-2 font-bold text-orange-600 hover:text-navy-950"
          >
            Open email draft <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      )}
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense fallback={<p className="text-sm text-steel-500">Loading enquiry form…</p>}>
      <ContactFormFields />
    </Suspense>
  );
}
