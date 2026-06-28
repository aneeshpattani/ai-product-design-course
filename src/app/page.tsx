import Link from "next/link";
import { getModules } from "@/lib/content";
import { ModuleCard } from "@/components/course/ModuleCard";

export default function LandingPage() {
  const modules = getModules();

  return (
    <main>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-20 md:py-28">
          <p className="text-sm font-mono text-accent font-semibold uppercase tracking-widest mb-4">
            Course
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            AI for Product
            <br />
            Designers
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-8">
            Master AI-native design workflows. Learn to think, research,
            design, prototype, and execute with AI — without losing craft.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/course"
              className="inline-flex items-center px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Start Learning →
            </Link>
            <a
              href="#modules"
              className="inline-flex items-center px-6 py-3 border border-border font-semibold rounded-lg hover:bg-muted transition-colors"
            >
              View Curriculum
            </a>
          </div>
        </div>
      </section>

      {/* What you'll learn */}
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold mb-8">What you&apos;ll learn</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: "Think with AI", desc: "Develop an AI-first mindset for design decisions" },
              { label: "Research with AI", desc: "Accelerate user research and synthesis workflows" },
              { label: "Design with AI", desc: "Create high-fidelity interfaces using AI tools" },
              { label: "Prototype with AI", desc: "Build interactive prototypes with vibe coding" },
              { label: "Execute with AI", desc: "Ship faster using MCP, agents, and AI workflows" },
              { label: "Maintain Quality", desc: "Keep design judgment and craft in an AI-first world" },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-1">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold mb-2">Curriculum</h2>
          <p className="text-muted-foreground mb-8">
            {modules.filter((m) => m.status === "published").length} modules
            available · {modules.filter((m) => m.status === "coming-soon").length}{" "}
            coming soon
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.map((mod) => (
              <ModuleCard key={mod.slug} module={mod} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-8 text-center text-sm text-muted-foreground">
        <p>AI for Product Designers — Built for the modern design workflow.</p>
      </footer>
    </main>
  );
}
