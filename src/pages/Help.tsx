import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Search, MessageCircle, Book, Video, Zap, HelpCircle, ExternalLink, Mail } from "lucide-react";

const helpCategories = [
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Getting Started",
    description: "Learn the basics of using our AI tools",
    articles: 12,
    popular: true
  },
  {
    icon: <Book className="h-5 w-5" />,
    title: "Model Documentation",
    description: "Detailed guides for each AI model",
    articles: 8,
    popular: false
  },
  {
    icon: <Video className="h-5 w-5" />,
    title: "Video Tutorials",
    description: "Step-by-step video guides",
    articles: 15,
    popular: true
  },
  {
    icon: <MessageCircle className="h-5 w-5" />,
    title: "API Reference",
    description: "Technical documentation for developers",
    articles: 6,
    popular: false
  }
];

const faqs = [
  {
    question: "How do I get started with WAN 2.2?",
    answer: "To get started with WAN 2.2, simply click on the 'Try WAN 2.2' button from the homepage. You'll be guided through a simple onboarding process that explains the model's capabilities and how to write effective prompts for the best results."
  },
  {
    question: "What's the difference between WAN 2.2 and FLUX.1 Krea?",
    answer: "WAN 2.2 is our latest proprietary model focusing on advanced image generation with superior prompt adherence. FLUX.1 Krea is an open-source model that's been fine-tuned by our team, offering great flexibility and customization options for developers and researchers."
  },
  {
    question: "Can I use the generated images commercially?",
    answer: "Yes, you can use images generated with our models for commercial purposes. However, please review our terms of service for specific guidelines and any limitations that may apply to certain use cases."
  },
  {
    question: "How do I write better prompts?",
    answer: "Writing effective prompts involves being specific about what you want, including details about style, composition, lighting, and mood. Use descriptive adjectives, specify artistic styles if desired, and mention technical aspects like camera angles or color schemes."
  },
  {
    question: "Is there an API available?",
    answer: "Yes, we offer a comprehensive API for developers who want to integrate our AI models into their applications. You can find detailed documentation, code examples, and authentication instructions in our API Reference section."
  },
  {
    question: "What are the usage limits?",
    answer: "Usage limits depend on your subscription plan. Free users get a certain number of generations per month, while premium users enjoy higher limits and priority processing. Check your account dashboard for current usage and limits."
  }
];

const Help = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8 max-w-screen-xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Find answers to common questions and learn how to get the most out of our AI tools
          </p>
          
          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for help articles, tutorials, or FAQs..."
                className="pl-12 h-14 text-lg"
              />
            </div>
          </div>
        </div>

        {/* Help Categories */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpCategories.map((category, index) => (
              <Card key={index} className="group hover:shadow-elevation transition-smooth cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {category.icon}
                    </div>
                    {category.popular && (
                      <Badge variant="default" className="text-xs">Popular</Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {category.articles} articles
                    </span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Popular Articles */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Popular Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Complete Guide to WAN 2.2",
              "Best Practices for Prompt Writing",
              "Understanding AI Model Capabilities",
              "API Integration Tutorial",
              "Troubleshooting Common Issues",
              "Advanced Techniques for Better Results"
            ].map((title, index) => (
              <Card key={index} className="hover:shadow-soft transition-smooth cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-base">{title}</CardTitle>
                  <CardDescription className="text-sm">
                    Learn essential tips and techniques to maximize your results...
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>5 min read</span>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      Read more
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Contact Support */}
        <section className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <HelpCircle className="h-5 w-5" />
                Still need help?
              </CardTitle>
              <CardDescription>
                Can't find what you're looking for? Our support team is here to help.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="gap-2">
                <MessageCircle className="h-4 w-4" />
                Start Live Chat
              </Button>
              <Button variant="outline" className="gap-2">
                <Mail className="h-4 w-4" />
                Email Support
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Help;