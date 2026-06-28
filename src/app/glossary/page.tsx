import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Foundations Glossary — AI for Product Designers",
};

interface GlossaryTerm {
  term: string;
  definition: string;
}

const essentialConcepts: GlossaryTerm[] = [
  { term: "LLM", definition: "Large Language Model — AI systems trained on vast amounts of text data that can generate, analyze, and transform language." },
  { term: "Prompt", definition: "Instructions provided to an AI system. The quality and specificity of your prompt directly affects the quality of the output." },
  { term: "Context", definition: "Information that helps AI understand the problem you're trying to solve. More context generally leads to better results." },
  { term: "Token", definition: "Units of information processed by AI. Roughly equivalent to ~4 characters or ~¾ of a word. Models have token limits for both input and output." },
  { term: "Hallucination", definition: "When AI generates confidently incorrect information. AI doesn't 'know' things — it predicts likely outputs, which can be wrong." },
  { term: "Reasoning", definition: "Step-by-step problem solving where AI shows its work. Reasoning models (like o1, Claude with thinking) produce more reliable outputs for complex tasks." },
  { term: "Agent", definition: "AI capable of executing multi-step tasks autonomously — browsing the web, writing code, using tools, and making decisions along the way." },
  { term: "MCP", definition: "Model Context Protocol — a standard for connecting AI models to external tools and data sources, allowing AI to interact with your design tools, databases, and APIs." },
  { term: "RAG", definition: "Retrieval-Augmented Generation — a technique where AI retrieves relevant information from a knowledge base before generating a response, reducing hallucinations." },
  { term: "Fine-Tuning", definition: "Customizing an AI model using specialized data to make it better at specific tasks or to align with your brand voice and design system." },
  { term: "Multimodal AI", definition: "AI that can understand and generate across multiple formats — text, images, audio, video, and documents." },
  { term: "Human in the Loop", definition: "A workflow where humans review and validate AI outputs before they're used. Critical for maintaining quality and catching hallucinations." },
];

const advancedConcepts: GlossaryTerm[] = [
  { term: "Agentic AI", definition: "AI systems that can plan, use tools, and execute multi-step tasks with minimal human intervention." },
  { term: "Copilots", definition: "AI assistants embedded in your workflow tools (like Figma, VS Code, or Notion) that provide contextual suggestions." },
  { term: "AI-Native Products", definition: "Products designed from the ground up with AI as a core capability, not just a feature bolted on." },
  { term: "Context Engineering", definition: "The practice of carefully structuring the information you provide to AI to get the best possible output." },
  { term: "Grounding", definition: "Connecting AI outputs to verified facts, data sources, or real-world constraints to reduce hallucinations." },
  { term: "Knowledge Bases", definition: "Structured collections of information that AI can reference when generating responses." },
  { term: "Memory", definition: "AI's ability to retain and recall information from previous conversations or sessions." },
  { term: "Personalization", definition: "Tailoring AI behavior and outputs based on user preferences, history, and context." },
  { term: "Latency", definition: "The time between sending a prompt and receiving a response. Critical for real-time AI-powered design tools." },
  { term: "Explainability", definition: "The ability to understand and articulate why an AI system produced a particular output." },
  { term: "Alignment", definition: "Ensuring AI systems behave in ways that are helpful, harmless, and honest — matching human values and intentions." },
  { term: "AI Orchestration", definition: "Coordinating multiple AI models, tools, and workflows to accomplish complex tasks." },
  { term: "Agent Experience (AX)", definition: "The design discipline focused on creating seamless, trustworthy interactions between humans and AI agents." },
  { term: "Design Compression", definition: "The reduction in time and effort required for design tasks thanks to AI — going from days to hours, hours to minutes." },
  { term: "Design Taste", definition: "The cultivated sense of what works and what doesn't — the human skill AI can't replicate." },
  { term: "Signal vs Noise", definition: "Distinguishing meaningful AI outputs from generic, unhelpful, or hallucinated content." },
  { term: "Evaluation", definition: "Systematic methods for assessing AI output quality — critical for maintaining design standards." },
  { term: "AI Literacy", definition: "Understanding AI's capabilities, limitations, and best practices well enough to use it effectively in professional work." },
];

function GlossarySection({ title, terms }: { title: string; terms: GlossaryTerm[] }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="space-y-4">
        {terms.map((t) => (
          <div key={t.term} className="border border-border rounded-lg p-4">
            <dt className="font-semibold text-foreground mb-1">{t.term}</dt>
            <dd className="text-sm text-muted-foreground leading-relaxed">
              {t.definition}
            </dd>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function GlossaryPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 block"
        >
          ← Back to home
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          AI Foundations Glossary
        </h1>
        <p className="text-muted-foreground mb-10">
          Key terms and concepts you&apos;ll encounter throughout this course and
          in AI-powered design workflows.
        </p>

        <GlossarySection title="Essential Concepts" terms={essentialConcepts} />
        <GlossarySection title="Advanced Concepts" terms={advancedConcepts} />
      </div>
    </main>
  );
}
