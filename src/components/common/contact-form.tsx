"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { companyDetails } from "@/data/company";

export function ContactForm() {
  const [product, setProduct] = useState("");

  useEffect(() => {
    setProduct(new URLSearchParams(window.location.search).get("product") ?? "");
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const fields = [
      `Name: ${formData.get("name")}`,
      `Company: ${formData.get("company") || "Not provided"}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone")}`,
      `Product or category: ${formData.get("product") || "Not provided"}`,
      "",
      "Requirements:",
      `${formData.get("message")}`,
    ];
    const subject = encodeURIComponent("Website enquiry");
    const body = encodeURIComponent(fields.join("\n"));

    window.location.href = `mailto:${companyDetails.email}?subject=${subject}&body=${body}`;
  }

  const inputClasses =
    "mt-2 min-h-11 w-full border border-steel-200 bg-white px-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-steel-500 focus:border-orange-500";
  const labelClasses = "block text-xs font-semibold text-navy-950";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClasses}>
          Full name <span className="text-orange-600">*</span>
          <input
            name="name"
            autoComplete="name"
            required
            className={inputClasses}
            placeholder="Your name"
          />
        </label>
        <label className={labelClasses}>
          Company
          <input
            name="company"
            autoComplete="organization"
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
            className={inputClasses}
            placeholder="you@company.com"
          />
        </label>
        <label className={labelClasses}>
          Phone number <span className="text-orange-600">*</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            className={inputClasses}
            placeholder="+91 00000 00000"
          />
        </label>
      </div>

      <label className={labelClasses}>
        Product or category
        <input
          name="product"
          value={product}
          onChange={(event) => setProduct(event.target.value)}
          className={inputClasses}
          placeholder="Product, valve type or application"
        />
      </label>

      <label className={labelClasses}>
        Your requirements <span className="text-orange-600">*</span>
        <textarea
          name="message"
          required
          rows={4}
          className="mt-2 w-full resize-y border border-steel-200 bg-white px-3 py-3 text-sm text-navy-950 outline-none transition-colors placeholder:text-steel-500 focus:border-orange-500"
          placeholder="Share the application, size, pressure rating, material or other requirements."
        />
      </label>

      <p className="text-xs leading-5 text-steel-500">
        Submitting opens your default email app. This form does not store or
        send data to a server.
      </p>

      <button type="submit" className="button-primary">
        Send request <ArrowUpRight size={15} aria-hidden="true" />
      </button>
    </form>
  );
}
