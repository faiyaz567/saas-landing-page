import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "29",
    description: "Perfect for small teams getting started with automation.",
    features: [
      "Up to 5 team members",
      "1,000 workflow runs/month",
      "Basic integrations",
      "Email support",
      "7-day data retention",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "99",
    description: "For growing teams that need more power and flexibility.",
    features: [
      "Up to 25 team members",
      "25,000 workflow runs/month",
      "Advanced integrations",
      "Priority support",
      "30-day data retention",
      "Custom workflows",
      "API access",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with advanced security and compliance needs.",
    features: [
      "Unlimited team members",
      "Unlimited workflow runs",
      "Enterprise integrations",
      "Dedicated support",
      "Unlimited data retention",
      "SSO & SAML",
      "Custom SLAs",
      "On-premise option",
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4 text-balance">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Choose the plan that fits your team. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "p-8 rounded-xl border transition-all duration-300",
                plan.highlighted
                  ? "bg-foreground text-background border-foreground scale-105"
                  : "bg-background border-border"
              )}
            >
              <h3
                className={cn(
                  "text-xl font-semibold mb-2",
                  plan.highlighted ? "text-background" : "text-foreground"
                )}
              >
                {plan.name}
              </h3>
              <div className="mb-4">
                {plan.price === "Custom" ? (
                  <span
                    className={cn(
                      "text-4xl font-semibold",
                      plan.highlighted ? "text-background" : "text-foreground"
                    )}
                  >
                    Custom
                  </span>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span
                      className={cn(
                        "text-4xl font-semibold",
                        plan.highlighted ? "text-background" : "text-foreground"
                      )}
                    >
                      ${plan.price}
                    </span>
                    <span
                      className={cn(
                        "text-sm",
                        plan.highlighted
                          ? "text-background/70"
                          : "text-muted-foreground"
                      )}
                    >
                      /month
                    </span>
                  </div>
                )}
              </div>
              <p
                className={cn(
                  "text-sm mb-6",
                  plan.highlighted ? "text-background/70" : "text-muted-foreground"
                )}
              >
                {plan.description}
              </p>
              <Button
                className={cn(
                  "w-full mb-8",
                  plan.highlighted
                    ? "bg-background text-foreground hover:bg-background/90"
                    : ""
                )}
                variant={plan.highlighted ? "secondary" : "default"}
              >
                {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
              </Button>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={cn(
                        "w-5 h-5 shrink-0 mt-0.5",
                        plan.highlighted ? "text-background/70" : "text-muted-foreground"
                      )}
                    />
                    <span
                      className={cn(
                        "text-sm",
                        plan.highlighted ? "text-background/90" : "text-foreground"
                      )}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
