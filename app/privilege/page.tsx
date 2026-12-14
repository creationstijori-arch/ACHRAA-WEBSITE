import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MembershipTierCard } from "@/components/membership/MembershipTierCard";
import { privilegeProgramme } from "@/data/membership";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "ACHRAA Privilege Membership",
  description:
    "Join ACHRAA Privilege — Member, Insider and VIP membership with exclusive discounts, reward points and delivery privileges.",
  path: "/privilege",
});

export default function PrivilegePage() {
  return (
    <SiteShell>
      <div className="bg-ivory">
        <div className="container-luxury py-10 md:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "ACHRAA Privilege" },
            ]}
          />

          <div className="mx-auto max-w-3xl text-center">
            <p className="section-number">Privilege Programme</p>
            <h1 className="mt-4 font-display text-4xl tracking-[0.06em] text-emerald md:text-6xl">
              {privilegeProgramme.name}
            </h1>
            <p className="mt-4 font-display text-lg italic text-gold md:text-xl">
              {privilegeProgramme.tagline}
            </p>
            <div className="ornament-rule mt-6">
              <span className="ornament-diamond" />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
              {privilegeProgramme.introduction}
            </p>
          </div>

          <div
            id="benefits"
            className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6"
          >
            {privilegeProgramme.tiers.map((tier) => (
              <MembershipTierCard key={tier.id} tier={tier} />
            ))}
          </div>

          <div
            id="wallet"
            className="mx-auto mt-16 max-w-3xl border border-gold/25 bg-rose-gold/40 p-6 text-center md:p-10"
          >
            <p className="section-number">Reward Wallet</p>
            <h2 className="mt-3 font-display text-3xl text-emerald md:text-4xl">
              Points with lasting value
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              Earn 100 points for every complete ₹5,000 of eligible merchandise after discounts.
              Member and Insider redeem at 100 points = ₹50. VIP redeems at 100 points = ₹60.
              Points are credited only after delivery and the return period — never immediately
              after payment.
            </p>
          </div>

          <div id="faq" className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-center font-display text-3xl text-emerald md:text-4xl">
              Membership FAQ
            </h2>
            <div className="ornament-rule mt-5">
              <span className="ornament-diamond" />
            </div>
            <div className="mt-10 space-y-6">
              {privilegeProgramme.faqs.map((item) => (
                <div key={item.question} className="border-b border-gold/20 pb-6">
                  <h3 className="font-display text-2xl text-espresso">{item.question}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
