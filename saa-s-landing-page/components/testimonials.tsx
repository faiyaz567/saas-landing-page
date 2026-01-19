import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "StreamLine transformed how we handle our daily operations. We've saved over 20 hours per week on manual tasks.",
    author: "Sarah Chen",
    role: "Head of Operations",
    company: "TechFlow",
  },
  {
    quote:
      "The automation capabilities are incredible. Our team can now focus on what matters most - building great products.",
    author: "Marcus Johnson",
    role: "CTO",
    company: "Innovate Labs",
  },
  {
    quote:
      "Implementation was seamless and the ROI was immediate. StreamLine paid for itself within the first month.",
    author: "Emily Rodriguez",
    role: "VP of Engineering",
    company: "ScaleUp Inc",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4 text-balance">
            Loved by teams everywhere
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            See what our customers have to say about their experience with StreamLine.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="p-8 rounded-xl bg-card border border-border"
            >
              <Quote className="w-8 h-8 text-muted-foreground/30 mb-4" />
              <blockquote className="text-foreground mb-6 leading-relaxed">
                {`"${testimonial.quote}"`}
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-lg font-semibold text-foreground">
                    {testimonial.author[0]}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
