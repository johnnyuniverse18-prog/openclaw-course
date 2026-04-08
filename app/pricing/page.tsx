import { CheckoutButton } from "@/components/checkout-button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get the Playbook — $19 | Deep Claude",
  description:
    "One-time purchase. Instant access to the Claude Workflow Playbook — covering Projects, Cowork, prompting patterns, and ready-to-use workflow templates.",
};

export default function PricingPage() {
  return (
    <main className="container page-shell" style={{ maxWidth: 900 }}>
      <section style={{ paddingTop: 80 }}>
        <p className="eyebrow">Pricing</p>

        <h1 className="section-heading serif-display" style={{ fontSize: 48 }}>
          One simple offer.
        </h1>

        <p style={{ color: "rgba(243,240,234,0.62)", marginTop: 16, maxWidth: 620, lineHeight: 1.8 }}>
          Everything you need to start using Claude properly — Projects, Cowork,
          prompting, and workflow templates. One-time purchase, instant access.
        </p>
      </section>

      <section style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
        <div className="pricing-card">
          <p className="eyebrow">The Claude Workflow Playbook</p>

          <h2 className="price">$19</h2>

          <p className="price-sub">One-time purchase. Instant access. No subscription.</p>

          <ul className="feature-list" style={{ marginTop: 20 }}>
            <li>Full PDF playbook (Claude-specific)</li>
            <li>Claude Projects & memory setup guide</li>
            <li>Cowork mode walkthrough</li>
            <li>Prompting patterns that change outputs</li>
            <li>5 copy-ready workflow templates</li>
            <li>Future updates included</li>
          </ul>

          <div style={{ marginTop: 24 }}>
            <CheckoutButton label="Get Instant Access — $19" />
          </div>

          <p style={{ marginTop: 14, color: "rgba(243,240,234,0.38)", fontSize: 13, lineHeight: 1.7 }}>
            Delivered as a PDF. Works with any Claude plan, including free.
          </p>
        </div>

        <div style={{ display: "grid", gap: 16 }}>
          {[
            {
              q: "Who is this for?",
              a: "Anyone who uses Claude regularly and wants to get meaningfully more out of it — writers, researchers, developers, and operators building AI into their daily work.",
            },
            {
              q: "Do I need a paid Claude plan?",
              a: "No. The core techniques work on any plan. Some features like extended Projects storage work best on Claude Pro, but you can start immediately on a free account.",
            },
            {
              q: "Is this just a prompt list?",
              a: "No. It's a structured guide to how Claude actually works — Projects, memory, Cowork mode, and workflow design — with templates you can apply right away.",
            },
            {
              q: "What if I'm already an advanced user?",
              a: "The Cowork and Projects sections cover features that most advanced users haven't fully explored. If you've never set up a Project with a proper memory structure, there's material here for you.",
            },
          ].map((item) => (
            <div
              key={item.q}
              style={{
                borderTop: "1px solid rgba(243,240,234,0.08)",
                paddingTop: 16,
              }}
            >
              <p style={{ color: "#f3f0ea", fontWeight: 600, margin: "0 0 6px", fontSize: 16 }}>
                {item.q}
              </p>
              <p style={{ color: "rgba(243,240,234,0.58)", margin: 0, fontSize: 15, lineHeight: 1.8 }}>
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
