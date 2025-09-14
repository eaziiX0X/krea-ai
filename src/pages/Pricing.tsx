import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Check, Zap, Sparkles, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  "Unlimited image generations",
  "HD resolution up to 2048x2048",
  "Priority queue access",
  "Commercial usage rights",
  "Early access to new features",
  "Premium support"
];

const plans = [
  {
    name: "Starter",
    price: "$9",
    period: "/month",
    description: "Perfect for trying out KreaAI",
    buttonText: "Get Started",
    popular: false,
    features: [
      "100 generations/month",
      "Standard resolution (1024x1024)",
      "Basic support",
      "Personal use only"
    ]
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For professionals and creators",
    buttonText: "Go Pro",
    popular: true,
    features: [
      "1000 generations/month",
      "HD resolution (1536x1536)",
      "Priority support",
      "Commercial license"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For businesses with custom needs",
    buttonText: "Contact Sales",
    popular: false,
    features: [
      "Unlimited generations",
      "4K resolution (2048x2048)",
      "24/7 dedicated support",
      "Custom model training",
      "Team collaboration",
      "SLA guarantee"
    ]
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-12 max-w-screen-xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-sm font-medium px-3 py-1">
            Simple, transparent pricing
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Choose the perfect plan
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you're just getting started or need advanced features, we have a plan that fits your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl border p-6 transition-all duration-200 ${
                plan.popular 
                  ? 'border-primary/30 shadow-lg scale-[1.02]' 
                  : 'border-border hover:border-primary/20 hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary/10 text-primary text-xs font-medium px-3 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                <div className="flex items-baseline mb-2">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>
              
              <Button 
                className={`w-full mb-6 ${
                  plan.popular ? 'bg-primary' : 'bg-primary/90 hover:bg-primary'
                }`}
              >
                {plan.buttonText}
                {plan.popular && <Zap className="ml-2 h-4 w-4" />}
              </Button>
              
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-muted/30 rounded-2xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4 mr-2" />
              Looking for more?
            </div>
            <h2 className="text-2xl font-bold mb-3">Need a custom solution?</h2>
            <p className="text-muted-foreground mb-6">
              Our team can create a custom plan tailored to your specific needs with volume discounts for teams and enterprises.
            </p>
            <Button variant="outline" size="lg">
              Contact Sales
              <Rocket className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
