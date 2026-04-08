export default function HomePage() {
  return (
    <main
      style={{
        maxWidth: 1120,
        margin: "0 auto",
        padding: "48px 24px 120px",
      }}
    >
      {/* HERO */}
      <section
        style={{
          minHeight: "78vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ maxWidth: 760 }}>
          <p
            style={{
              color: "#c7a44c",
              fontSize: 13,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 28,
              opacity: 0.95,
            }}
          >
            The Claude Workflow Playbook
          </p>

          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(56px, 9vw, 88px)",
              lineHeight: 1.02,
              fontWeight: 400,
              letterSpacing: "-0.03em",
              margin: 0,
              color: "#f3f0ea",
            }}
          >
            Learn Claude.
            <br />
            <span style={{ color: "#c7a44c", fontStyle: "italic" }}>
              Work differently.
            </span>
          </h1>

          <p
            style={{
              marginTop: 28,
              maxWidth: 700,
              color: "rgba(243,240,234,0.62)",
              fontSize: 28,
              lineHeight: 1.55,
              fontWeight: 400,
            }}
          >
            The practical guide to using Claude &mdash; Projects, Cowork,
            prompting, and real workflows that save hours every week.
          </p>

          <p
            style={{
              marginTop: 18,
              maxWidth: 660,
              color: "rgba(243,240,234,0.42)",
              fontSize: 18,
              lineHeight: 1.8,
            }}
          >
            Not a list of prompts. A complete system for anyone who wants to
            get serious about Claude &mdash; from setup to advanced automation.
          </p>

          <div
            style={{
              marginTop: 36,
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            <a
              href="/pricing"
              style={{
                display: "inline-block",
                background: "#f3f0ea",
                color: "#0a0a0a",
                textDecoration: "none",
                padding: "14px 22px",
                borderRadius: 999,
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              Get the Playbook &mdash; $19
            </a>

            <a
              href="#inside"
              style={{
                display: "inline-block",
                border: "1px solid rgba(243,240,234,0.14)",
                color: "#f3f0ea",
                textDecoration: "none",
                padding: "14px 22px",
                borderRadius: 999,
                fontWeight: 500,
                fontSize: 16,
                background: "rgba(255,255,255,0.02)",
              }}
            >
              See what&apos;s inside
            </a>
          </div>
        </div>
      </section>

      {/* WHAT THIS IS */}
      <section
        style={{
          paddingTop: 40,
          borderTop: "1px solid rgba(243,240,234,0.08)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: 56,
            alignItems: "start",
          }}
        >
          <div>
            <p
              style={{
                color: "#c7a44c",
                fontSize: 13,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              What this is
            </p>

            <h2
              style={{
                fontSize: "clamp(38px, 5vw, 58px)",
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                margin: 0,
                color: "#f3f0ea",
              }}
            >
              Claude, used properly.
            </h2>
          </div>

          <div>
            <p
              style={{
                color: "rgba(243,240,234,0.68)",
                fontSize: 19,
                lineHeight: 1.9,
                marginTop: 0,
              }}
            >
              Most people use Claude like a search engine. This playbook shows
              you how to use it like a system &mdash; with Projects, persistent
              memory, Cowork mode, and workflows built around how you actually
              work.
            </p>

            <ul
              style={{
                marginTop: 24,
                paddingLeft: 20,
                color: "rgba(243,240,234,0.56)",
                lineHeight: 2,
                fontSize: 17,
              }}
            >
              <li>Claude Projects &amp; memory setup from scratch</li>
              <li>Cowork mode and desktop automation</li>
              <li>Prompting patterns that actually change outputs</li>
              <li>Repeatable workflows for writing, research, and coding</li>
            </ul>
          </div>
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section id="inside" style={{ marginTop: 120 }}>
        <p
          style={{
            color: "#c7a44c",
            fontSize: 13,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          What&apos;s inside
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 20,
          }}
        >
          {[
            {
              label: "Part 01",
              title: "Claude Setup",
              body: "How to configure Claude properly from day one - model selection, system prompts, tone calibration, and the settings most people never touch.",
            },
            {
              label: "Part 02",
              title: "Projects & Memory",
              body: "A full walkthrough of Claude Projects: how to create them, what to store, how memory actually works, and why it changes everything about daily use.",
            },
            {
              label: "Part 03",
              title: "Cowork Mode",
              body: "Claude Cowork is the most powerful feature most users ignore. This section covers file access, desktop automation, and multi-step task execution.",
            },
            {
              label: "Part 04",
              title: "Prompting That Works",
              body: "Not a list of 100 prompts. A handful of repeatable patterns - with examples - that consistently improve Claude output across any task.",
            },
            {
              label: "Part 05",
              title: "Real Workflows",
              body: "Copy-ready workflows for writing, research, coding review, and content creation. Each one built around how professionals actually use Claude.",
            },
            {
              label: "Templates",
              title: "Ready to Use",
              body: "System prompts, Project setup docs, and workflow templates you can drop straight into your Claude account and customize in minutes.",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                border: "1px solid rgba(243,240,234,0.08)",
                borderRadius: 18,
                background: "rgba(255,255,255,0.018)",
                padding: 28,
                minHeight: 270,
              }}
            >
              <p
                style={{
                  color: "#c7a44c",
                  fontSize: 13,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginTop: 0,
                  marginBottom: 22,
                }}
              >
                {item.label}
              </p>

              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 36,
                  lineHeight: 1.15,
                  fontWeight: 400,
                  margin: 0,
                  color: "#f3f0ea",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  marginTop: 18,
                  color: "rgba(243,240,234,0.52)",
                  lineHeight: 1.9,
                  fontSize: 18,
                }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY THIS WORKS */}
      <section style={{ marginTop: 120 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            alignItems: "start",
          }}
        >
          <div>
            <p
              style={{
                color: "#c7a44c",
                fontSize: 13,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              Why this works
            </p>

            <h2
              style={{
                fontSize: "clamp(38px, 5vw, 58px)",
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                margin: 0,
                color: "#f3f0ea",
              }}
            >
              Built from
              <br />
              actual use
            </h2>
          </div>

          <div style={{ display: "grid", gap: 18 }}>
            {[
              "Written specifically for Claude - not generic AI advice recycled from 2023.",
              "Covers the features most tutorials skip: Projects, memory, Cowork, and automation.",
              "Fast to read and apply - designed for one focused afternoon.",
              "Built for professionals who use Claude daily and want to use it better.",
            ].map((line) => (
              <div
                key={line}
                style={{
                  borderTop: "1px solid rgba(243,240,234,0.08)",
                  paddingTop: 16,
                  color: "rgba(243,240,234,0.7)",
                  fontSize: 18,
                  lineHeight: 1.8,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ marginTop: 120 }}>
        <p
          style={{
            color: "#c7a44c",
            fontSize: 13,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          What readers say
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}
        >
          {[
            "Finally a Claude guide that goes beyond basic prompting.",
            "Set up Projects and Cowork mode properly for the first time - game changer.",
            "Concise, practical, and worth 10x the price.",
            "I restructured my entire Claude setup the same afternoon.",
          ].map((quote) => (
            <div
              key={quote}
              style={{
                border: "1px solid rgba(243,240,234,0.08)",
                borderRadius: 18,
                background: "rgba(255,255,255,0.018)",
                padding: 28,
              }}
            >
              <p
                style={{
                  color: "#f3f0ea",
                  fontSize: 22,
                  lineHeight: 1.65,
                  margin: 0,
                }}
              >
                &ldquo;{quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section
        style={{
          marginTop: 120,
          paddingTop: 40,
          borderTop: "1px solid rgba(243,240,234,0.08)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 40,
            alignItems: "end",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "clamp(38px, 5vw, 58px)",
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                margin: 0,
                color: "#f3f0ea",
              }}
            >
              Ready to use Claude
              <br />
              at full capacity?
            </h2>

            <p
              style={{
                marginTop: 18,
                color: "rgba(243,240,234,0.58)",
                fontSize: 18,
                lineHeight: 1.9,
                maxWidth: 620,
              }}
            >
              Get the playbook and unlock Projects, Cowork, and workflow
              systems that make Claude genuinely useful every single day.
            </p>
          </div>

          <div>
            <div
              style={{
                border: "1px solid rgba(243,240,234,0.08)",
                borderRadius: 18,
                background: "rgba(255,255,255,0.018)",
                padding: 28,
                maxWidth: 360,
              }}
            >
              <p
                style={{
                  color: "rgba(243,240,234,0.48)",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  fontSize: 12,
                  marginTop: 0,
                }}
              >
                The Claude Workflow Playbook
              </p>

              <h3
                style={{
                  fontSize: 44,
                  lineHeight: 1,
                  margin: "8px 0 14px",
                  color: "#f3f0ea",
                }}
              >
                $19
              </h3>

              <p
                style={{
                  color: "rgba(243,240,234,0.54)",
                  lineHeight: 1.8,
                  fontSize: 16,
                }}
              >
                One-time purchase. Instant access.
              </p>

              <a
                href="/pricing"
                style={{
                  display: "inline-block",
                  marginTop: 22,
                  background: "#f3f0ea",
                  color: "#0a0a0a",
                  textDecoration: "none",
                  padding: "14px 20px",
                  borderRadius: 999,
                  fontWeight: 600,
                  fontSize: 16,
                }}
              >
                Get the Playbook
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
