import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto text-center p-12 sm:p-16 rounded-2xl bg-foreground">
          <h2 className="text-3xl sm:text-4xl font-semibold text-background tracking-tight mb-4 text-balance">
            Ready to streamline your workflows?
          </h2>
          <p className="text-lg text-background/70 max-w-2xl mx-auto mb-8 text-pretty">
            Join thousands of teams that have transformed their operations with StreamLine. 
            Start your free trial today — no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto px-8 bg-background text-foreground hover:bg-background/90"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-8 border-background/20 text-background hover:bg-background/10 bg-transparent"
            >
              Talk to Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
