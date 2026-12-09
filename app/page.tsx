"use client";

import { useState } from "react";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ModalDemo from "@/components/ModalDemo";

const features = [
  {
    icon: "✦",
    number: "01",
    title: "Stay organized",
    description: "Bring your notes and everyday tasks together in one clear place.",
  },
  {
    icon: "◷",
    number: "02",
    title: "Make time for ideas",
    description: "Simple tools help you focus on the next thing that matters.",
  },
  {
    icon: "♡",
    number: "03",
    title: "Work at your pace",
    description: "A calm, friendly workspace that keeps progress feeling manageable.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <section id="home" className="home-section" aria-labelledby="home-title">
        <header className="site-header">
          <a className="logo" href="#home" aria-label="NOVA SPACE home">
            <span className="logo-mark" aria-hidden="true">N</span>
            <span>NOVA SPACE</span>
          </a>
          <button
            aria-controls="site-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            <span />
            <span />
          </button>
          <nav
            aria-label="Main navigation"
            className={menuOpen ? "is-open" : ""}
            id="site-navigation"
          >
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#components" onClick={() => setMenuOpen(false)}>Components</a>
          </nav>
          <Button href="#components" variant="secondary">Explore the page <span aria-hidden="true">↗</span></Button>
        </header>

        <div className="hero">
          <div className="hero-copy-block">
            <p className="eyebrow"><span className="eyebrow-dot" /> A simpler way to work</p>
            <h1 id="home-title">Simple Ideas,<br /><span>Better Solutions.</span></h1>
            <p className="hero-copy">
              Welcome to NOVA SPACE. A thoughtful little workspace to collect
              your ideas, plan your next steps, and make progress at your pace.
            </p>
            <div className="hero-actions">
              <Button href="#features">Get Started <span aria-hidden="true">→</span></Button>
              <a className="text-link" href="#features">See what you can do <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-proof">
              <span className="proof-icon" aria-hidden="true">✓</span>
              <span>Simple tools. A little more breathing room.</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Example NOVA SPACE workspace">
            <div className="visual-shape visual-shape-one" aria-hidden="true" />
            <div className="visual-shape visual-shape-two" aria-hidden="true" />
            <Card className="workspace-card">
              <div className="workspace-heading">
                <div>
                  <p className="workspace-label">YOUR WORKSPACE</p>
                  <h2>Today at a glance</h2>
                </div>
                <span className="workspace-menu" aria-hidden="true">•••</span>
              </div>
              <div className="workspace-progress">
                <div className="progress-copy"><span>Daily progress</span><strong>2 of 3</strong></div>
                <div className="progress-track"><span /></div>
              </div>
              <div className="workspace-tasks">
                <div className="task-row">
                  <span className="task-check task-done" aria-hidden="true">✓</span>
                  <span className="task-text task-complete">Write down a new idea</span>
                  <span className="task-tag">Done</span>
                </div>
                <div className="task-row">
                  <span className="task-check task-done" aria-hidden="true">✓</span>
                  <span className="task-text task-complete">Plan this week</span>
                  <span className="task-tag">Done</span>
                </div>
                <div className="task-row">
                  <span className="task-check" aria-hidden="true" />
                  <span className="task-text">Take one small step</span>
                  <span className="task-tag task-tag-next">Next</span>
                </div>
              </div>
              <div className="workspace-footer">
                <span className="workspace-spark" aria-hidden="true">✦</span>
                <span>You&apos;re doing just fine. Keep going.</span>
              </div>
            </Card>
            <div className="floating-note"><span aria-hidden="true">✦</span> One step at a time</div>
          </div>
        </div>
        <a className="scroll-cue" href="#features"><span /> Scroll to explore</a>
      </section>

      <section id="features" className="content-section features-section" aria-labelledby="features-title">
        <div className="section-heading">
          <p className="eyebrow">A little help goes a long way</p>
          <h2 id="features-title">Room to make good things happen.</h2>
          <p>Keep your focus on what matters with a few thoughtful essentials.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <Card key={feature.number} className="feature-card">
              <div className="feature-card-top">
                <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                <span className="feature-number">{feature.number}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow" aria-hidden="true">↗</span>
            </Card>
          ))}
        </div>
        <p className="features-note"><span aria-hidden="true">✳</span> Less clutter, more room for the next good idea.</p>
      </section>

      <section id="components" className="content-section components-section" aria-labelledby="components-title">
        <div className="section-heading">
          <p className="eyebrow">The little details</p>
          <h2 id="components-title">Simple pieces, working together.</h2>
          <p>A few reusable building blocks from the NOVA SPACE toolkit.</p>
        </div>

        <div className="showcase-grid">
          <Card className="showcase-card">
            <div className="showcase-title"><span className="showcase-number">01</span><h3>Buttons</h3></div>
            <p>Clear actions make the next step easy to find.</p>
            <div className="showcase-row">
              <Button>Get started <span aria-hidden="true">→</span></Button>
              <Button variant="secondary">Learn more</Button>
            </div>
          </Card>

          <Card className="showcase-card">
            <div className="showcase-title"><span className="showcase-number">02</span><h3>Badges</h3></div>
            <p>Small labels help useful information stand out.</p>
            <div className="showcase-row">
              <Badge>Ready to go</Badge>
              <Badge variant="soft">In progress</Badge>
            </div>
          </Card>

          <Card className="showcase-card">
            <div className="showcase-title"><span className="showcase-number">03</span><h3>Cards</h3></div>
            <p>Keep related content together in a tidy little space.</p>
            <Card className="mini-card">
              <span className="mini-card-icon" aria-hidden="true">✿</span>
              <span><strong>A small idea</strong><small>Ready to grow at your pace.</small></span>
              <span className="mini-card-arrow" aria-hidden="true">↗</span>
            </Card>
          </Card>

          <Card className="showcase-card modal-showcase">
            <div className="showcase-title"><span className="showcase-number">04</span><h3>Modal</h3></div>
            <p>A simple pop-up for a helpful little message.</p>
            <ModalDemo />
          </Card>
        </div>

        <footer className="site-footer">
          <a className="logo footer-logo" href="#home">
            <span className="logo-mark" aria-hidden="true">N</span>
            <span>NOVA SPACE</span>
          </a>
          <p>Simple Ideas, Better Solutions.</p>
          <a href="#home">Back to top ↑</a>
          <span>© NOVA SPACE</span>
        </footer>
      </section>
    </main>
  );
}
