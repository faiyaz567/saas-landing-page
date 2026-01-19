import { Zap, Shield, BarChart3, Workflow } from "lucide-react";

const features = [
  {
    icon: Workflow,
    title: "Automated Workflows",
    description:
      "Build complex automation workflows with our intuitive drag-and-drop builder. No coding required.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Execute thousands of tasks per second with our optimized infrastructure. Scale without limits.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with end-to-end encryption. Your data is always protected.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Get real-time insights into your workflows with comprehensive dashboards and reports.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4 text-balance">
            Everything you need to streamline operations
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Powerful features designed to help your team work smarter, not harder.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 rounded-xl bg-background border border-border hover:border-foreground/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-6 group-hover:bg-foreground/10 transition-colors">
                <feature.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
