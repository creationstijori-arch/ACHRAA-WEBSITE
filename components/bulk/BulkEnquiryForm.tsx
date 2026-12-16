"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BUDGET_TIERS,
  BULK_CATEGORIES,
  MEMBER_ONLY_QUANTITY_MESSAGE,
  MEMBER_QUANTITY_TIERS,
  NON_MEMBER_QUANTITY_TIERS,
} from "@/data/bulk-order";
import { collections } from "@/data/collections";
import { isMemberOnlyQuantity } from "@/lib/bulk/eligibility";
import { syncMembershipToServer } from "@/lib/bulk/sync-membership-client";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth-store";
import { useMembershipStore } from "@/store/membership-store";
import type { BulkQuantityTier } from "@/types/bulk-order";
import { cn } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z
    .string()
    .regex(/^[+\d][\d\s-]{7,18}$/, "Enter a valid phone number"),
  companyName: z.string().optional(),
  address: z.string().optional(),
  quantityTier: z.string().min(1, "Select a quantity"),
  budgetTier: z.string().min(1, "Select a budget"),
  preferredDeliveryDate: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const ACCESS_KEY = "achraa-bulk-access";

export function BulkEnquiryForm() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const email = useAuthStore((s) => s.email);
  const name = useAuthStore((s) => s.name);
  const membership = useMembershipStore();
  const uiMember = membership.status === "active" && Boolean(membership.tier);

  const [categories, setCategories] = useState<string[]>([]);
  const [preferredCollections, setPreferredCollections] = useState<string[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [memberGate, setMemberGate] = useState(false);
  const [success, setSuccess] = useState<{
    enquiryId: string;
    accessToken: string;
    message: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const quantityOptions = useMemo(
    () => (uiMember ? MEMBER_QUANTITY_TIERS : NON_MEMBER_QUANTITY_TIERS),
    [uiMember],
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: name || "",
      email: email || "",
      phone: "",
      companyName: "",
      address: "",
      quantityTier: "",
      budgetTier: "",
      preferredDeliveryDate: "",
      message: "",
    },
  });

  useEffect(() => {
    if (name) setValue("fullName", name);
    if (email) setValue("email", email);
  }, [name, email, setValue]);

  useEffect(() => {
    if (!email) return;
    void syncMembershipToServer({
      email,
      status: membership.status,
      tier: membership.tier,
    });
  }, [email, membership.status, membership.tier]);

  const selectedQty = watch("quantityTier") as BulkQuantityTier | "";

  useEffect(() => {
    if (!selectedQty) {
      setMemberGate(false);
      return;
    }
    setMemberGate(!uiMember && isMemberOnlyQuantity(selectedQty as BulkQuantityTier));
  }, [selectedQty, uiMember]);

  const toggleCategory = (value: string) => {
    setCategories((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const toggleCollection = (slug: string) => {
    setPreferredCollections((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    setMemberGate(false);

    if (categories.length === 0) {
      setSubmitError("Select at least one product category.");
      return;
    }

    if (!uiMember && isMemberOnlyQuantity(values.quantityTier as BulkQuantityTier)) {
      setMemberGate(true);
      return;
    }

    setSubmitting(true);
    try {
      if (email) {
        await syncMembershipToServer({
          email,
          status: membership.status,
          tier: membership.tier,
        });
      }

      const response = await fetch("/api/bulk/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          categories,
          preferredCollections,
          claimedMember: uiMember,
        }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        code?: string;
        enquiryId?: string;
        accessToken?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        if (data.code === "MEMBERSHIP_REQUIRED") {
          setMemberGate(true);
          setSubmitError(data.error || MEMBER_ONLY_QUANTITY_MESSAGE);
        } else {
          setSubmitError(data.error || "Unable to submit enquiry.");
        }
        return;
      }

      if (data.enquiryId && data.accessToken) {
        const payload = {
          enquiryId: data.enquiryId,
          accessToken: data.accessToken,
          email: values.email,
        };
        try {
          const existing = JSON.parse(localStorage.getItem(ACCESS_KEY) || "[]") as unknown[];
          localStorage.setItem(ACCESS_KEY, JSON.stringify([payload, ...existing].slice(0, 20)));
        } catch {
          localStorage.setItem(ACCESS_KEY, JSON.stringify([payload]));
        }
        setSuccess({
          enquiryId: data.enquiryId,
          accessToken: data.accessToken,
          message: data.message || "Enquiry submitted.",
        });
      }
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  });

  if (success) {
    return (
      <div className="border border-gold/35 bg-ivory px-6 py-10 text-center md:px-10">
        <p className="text-[11px] tracking-[0.28em] uppercase text-gold">Enquiry Received</p>
        <h3 className="mt-4 font-display text-3xl text-emerald">Thank you</h3>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
          {success.message}
        </p>
        <p className="mt-6 text-sm text-espresso">
          Enquiry ID: <span className="font-medium tracking-wide">{success.enquiryId}</span>
        </p>
        <p className="mt-2 text-xs text-muted">
          Keep your enquiry ID safe. You can track progress in{" "}
          <Link href="/account/bulk" className="text-gold underline-offset-4 hover:underline">
            My Bulk Enquiries
          </Link>
          .
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/account/bulk" variant="primary">
            View My Enquiries
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setSuccess(null);
            }}
          >
            Submit Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="bulk-enquiry-form"
      onSubmit={onSubmit}
      className="space-y-8 border border-gold/30 bg-ivory/90 p-6 md:p-10"
    >
      {uiMember ? (
        <div className="border border-gold/40 bg-rose-gold/40 px-4 py-3 text-sm text-espresso">
          Exclusive member access — smaller-quantity bulk ordering from 1 piece is unlocked for your
          ACHRAA membership.
        </div>
      ) : (
        <div className="border border-espresso/15 bg-beige/30 px-4 py-3 text-sm text-muted">
          Non-members may enquire from 35 pieces.{" "}
          <Link href="/privilege" className="text-gold underline-offset-4 hover:underline">
            Explore membership
          </Link>{" "}
          for exclusive smaller quantities.
        </div>
      )}

      <div>
        <p className="text-[11px] tracking-[0.22em] uppercase text-gold">Customer Information</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Full Name*" error={errors.fullName?.message}>
            <input className={inputClass} {...register("fullName")} />
          </Field>
          <Field label="Email Address*" error={errors.email?.message}>
            <input className={inputClass} type="email" {...register("email")} />
          </Field>
          <Field label="Phone Number*" error={errors.phone?.message}>
            <input className={inputClass} {...register("phone")} />
          </Field>
          <Field label="Company / Boutique Name (Optional)">
            <input className={inputClass} {...register("companyName")} />
          </Field>
          <Field label="Business / Delivery Address (Optional)" className="md:col-span-2">
            <textarea className={cn(inputClass, "min-h-24")} {...register("address")} />
          </Field>
        </div>
      </div>

      <div>
        <p className="text-[11px] tracking-[0.22em] uppercase text-gold">Order Information</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Required Quantity*" error={errors.quantityTier?.message}>
            <select className={inputClass} {...register("quantityTier")}>
              <option value="">Please select</option>
              {quantityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                  {option.memberOnly ? " · Members" : ""}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Estimated Budget*" error={errors.budgetTier?.message}>
            <select className={inputClass} {...register("budgetTier")}>
              <option value="">Please select</option>
              {BUDGET_TIERS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Preferred Delivery Date (Optional)">
            <input className={inputClass} type="date" {...register("preferredDeliveryDate")} />
          </Field>
        </div>

        <div className="mt-6">
          <p className="text-sm text-espresso">Product Category*</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {BULK_CATEGORIES.map((category) => {
              const active = categories.includes(category.value);
              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => toggleCategory(category.value)}
                  className={cn(
                    "border px-3 py-2 text-[11px] tracking-[0.12em] uppercase transition",
                    active
                      ? "border-emerald bg-emerald text-ivory"
                      : "border-espresso/20 text-espresso hover:border-gold",
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-espresso">Preferred Collection (Optional)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {collections.map((collection) => {
              const active = preferredCollections.includes(collection.slug);
              return (
                <button
                  key={collection.slug}
                  type="button"
                  onClick={() => toggleCollection(collection.slug)}
                  className={cn(
                    "border px-3 py-2 text-[11px] tracking-[0.12em] uppercase transition",
                    active
                      ? "border-gold bg-rose-gold/50 text-espresso"
                      : "border-espresso/20 text-muted hover:border-gold",
                  )}
                >
                  {collection.name}
                </button>
              );
            })}
          </div>
        </div>

        <Field
          label="Special Requirements / Message (Optional)"
          className="mt-6"
        >
          <textarea
            className={cn(inputClass, "min-h-36")}
            placeholder="Fabric preferences, colours, weaving styles, embroidery, prints, design references, customisation or delivery notes."
            {...register("message")}
          />
        </Field>
      </div>

      {memberGate ? (
        <div className="border border-burgundy/30 bg-burgundy/5 p-5 text-sm text-burgundy">
          <p>{MEMBER_ONLY_QUANTITY_MESSAGE}</p>
          <Button href="/privilege" className="mt-4" variant="secondary">
            Explore Membership
          </Button>
        </div>
      ) : null}

      {submitError && !memberGate ? (
        <p className="text-sm text-burgundy">{submitError}</p>
      ) : null}

      {!isLoggedIn ? (
        <p className="text-xs text-muted">
          Optional:{" "}
          <Link
            href={`/account?next=${encodeURIComponent("/bulk-order#bulk-enquiry-form")}`}
            className="text-gold underline-offset-4 hover:underline"
          >
            sign in
          </Link>{" "}
          so we can link this enquiry to your ACHRAA account and membership privileges.
        </p>
      ) : null}

      <Button type="submit" disabled={submitting || memberGate}>
        {submitting ? "Submitting…" : "Submit Bulk Enquiry"}
      </Button>
    </form>
  );
}

const inputClass =
  "mt-2 w-full border border-espresso/15 bg-transparent px-3 py-3 text-sm text-espresso outline-none transition focus:border-gold";

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block text-sm text-espresso", className)}>
      {label}
      {children}
      {error ? <span className="mt-1 block text-xs text-burgundy">{error}</span> : null}
    </label>
  );
}
