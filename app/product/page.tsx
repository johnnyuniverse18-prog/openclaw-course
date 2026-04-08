import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Claude Workflow Playbook | Deep Claude",
  description:
    "A practical guide to using Claude at full capacity — Projects, memory setup, Cowork mode, prompting patterns, and workflow templates for professionals.",
};

export default function ProductPage() {
  return (
    <main className="container page-shell">
      <section className="product-hero">
        <p className="eyebrow">The Claude Workflow Playbook</p>

        <h1 className="serif-display product-title">
          Use Claude the way
          <br />
          <span className="accent">it was designed.</span>
        </h1>

        <p className="product-sub">
          Most people use Claude like a smarter search engine. This playbook
          shows you how to use it like a system — with Projects, persistent
          memory, Cowork automation, and workflows that compound over time.
        </p>
      </section>

      <section className="product-grid-two">
        <div className="soft-panel">
          <p className="eyebrow">What you get</p>
          <h2 className="section-heading">Inside the playbook</h2>

          <ul className="feature-list">
            <li>Full PDF guide, Claude-specific from page one</li>
            <li>Claude Projects setup and memory architecture</li>
            <li>Cowork mode and desktop file automation</li>
            <li>Prompting patterns with before/after examples</li>
            <li>5 ready-to-use workflow templates</li>
            <li>Future updates to this edition included</li>
          </ul>
        </div>

        <div className="soft-panel">
          <p className="eyebrow">Who it's for</p>
          <h2 className="section-heading">Built for daily users</h2>

          <ul className="feature-list">
            <li>Writers and researchers using Claude for deep work</li>
            <li>Developers integrating Claude into their toolchain</li>
            <li>Operators automating repetitive knowledge work</li>
            <li>Anyone who opens Claude every day and wants more from it</li>
          </ul>
        </div>
      </section>

      <section className="product-grid-two section-space">
        <div>
          <p className="eyebrow">What it covers</p>
          <h2 className="section-heading">Five focused sections</h2>

          <div className="stack-list">
            <div className="line-item">
              <strong>Claude Setup & Configuration</strong>
              <span>
                Model selection, system prompts, tone calibration, and the
                settings most users never find.
              </span>
            </div>

            <div className="line-item">
              <strong>Projects & Persistent Memory</strong>
              <span>
                How Claude Projects actually work, what to store, and how to
                build a memory structure that persists across every session.
              </span>
            </div>

            <div className="line-item">
              <strong>Cowork Mode</strong>
              <span>
                File access, multi-step task execution, and desktop automation
                — the most powerful Claude feature most users have never opened.
              </span>
            </div>

            <div className="line-item">
              <strong>Prompting Patterns</strong>
              <span>
                A handful of high-leverage patterns — with real examples — that
                consistently improve Claude's output across any type of task.
              </span>
            </div>

            <div className="line-item">
              <strong>Workflow Templates</strong>
              <span>
                Copy-ready setups for writing, research, code review, and
                content creation. Drop them in and customize in minutes.
              </span>
            </div>
          </div>
        </div>

        <div className="pricing-card">
          <p className="eyebrow">One-time purchase</p>
          <h2 className="price">$19</h2>
          <p className="price-sub">Instant access. No subscription.</p>

          <a href="/pricing" className="primary-button" style={{ display: "inline-block", marginTop: 8 }}>
            Get the Playbook
          </a>

          <p className="micro-copy">
            Delivered as a PDF. Works with any Claude plan.
            Future updates to this edition included.
          </p>
        </div>
      </section>

      <section className="section-space">
        <p className="eyebrow">FAQ</p>
        <div className="faq-list">
          <div className="faq-item">
            <h3>What format is it in?</h3>
            <p>
              A digital PDF you can read on any device. No account or special
              app required.
            </p>
          </div>

          <div className="faq-item">
            <h3>Do I need a paid Claude plan?</h3>
            <p>
              No. The core techniques work on any plan. Some features like
              extended Projects storage perform best on Claude Pro, but you can
              follow along and apply everything on a free account.
            </p>
          </div>

          <div className="faq-item">
            <h3>Is this beginner-friendly?</h3>
            <p>
              Yes — it starts from setup and builds up. But it's written for
              people who want to apply, not just read. Expect to open Claude
              alongside it.
            </p>
          </div>

          <div className="faq-item">
            <h3>Is this a course?</h3>
            <p>
              No. It's a concise, structured guide designed to get you from
              current setup to a properly configured Claude workflow in one
              focused afternoon.
            </p>
          </div>

          <div className="faq-item">
            <h3>I already use Claude daily. Will I learn anything new?</h3>
            <p>
              Almost certainly. The Cowork and Projects sections cover features
              that most regular Claude users have never fully explored. If
              you've never built a proper memory structure inside a Project,
              there's significant value here.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
