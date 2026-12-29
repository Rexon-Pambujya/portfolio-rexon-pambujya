/**
 * The freelance offer shown on the homepage ("Work with me").
 *
 * `price`: the text on the price badge. A number ("$1,500") or a phrase
 * ("Pricing open to discuss"). Leave "" to hide the badge.
 */

export const services = {
  eyebrow: "Work with me",
  title: "AI Workflow Sprint",
  pitch:
    "Show me one task your team hates doing by hand. I build an AI agent that does it inside the tools you already use, with a human approval step before anything is written or sent.",

  price: "Pricing open to discuss",
  duration: "Live in 2 weeks",

  /** Workflows that fit a two-week sprint well. */
  fits: [
    "Meeting notes → requirement docs",
    "Lead and company research",
    "Content repurposing",
    "PDF and document data extraction",
    "Support ticket triage",
  ],

  /** What the client walks away with. */
  deliverables: [
    "A working agent in your stack",
    "A short demo video",
    "The full source code",
    "Two weeks of fixes after launch",
  ],

  /** Real work behind the offer. Keep these factual. */
  proof: [
    "**90%** less manual documentation with an LLM pipeline that turns meetings into requirement docs",
    "MCP agent layer with **12 agent skills**, where every write waits for user approval",
    "Fine-tuned **Gemma 2** on **10,000+** QA pairs and shipped it behind FastAPI and Docker",
  ],

  cta: {
    label: "Book a free 15-minute audit",
    subject: "Workflow audit",
  },
};

export default services;
