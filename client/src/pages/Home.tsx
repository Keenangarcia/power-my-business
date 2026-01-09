import { Button } from "@/components/ui/button";
import FormModal from "@/components/FormModal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, BarChart3, CheckCircle2, ChevronRight, LineChart, PieChart, ShieldCheck, Target, TrendingUp, Users, Zap } from "lucide-react";
import { useState } from "react";
import Layout from "@/components/Layout";

export default function Home() {
  const [calculatorUsage, setCalculatorUsage] = useState("");
  const [calculatorRate, setCalculatorRate] = useState("");
  const [savings, setSavings] = useState<number | null>(null);

  const calculateSavings = () => {
    const usage = parseFloat(calculatorUsage);
    const rate = parseFloat(calculatorRate);
    if (!isNaN(usage) && !isNaN(rate)) {
      // Mock calculation: assume 20% efficiency improvement
      const currentCost = usage * rate;
      const potentialSavings = currentCost * 0.20;
      setSavings(potentialSavings);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Modern office skyline" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
        </div>

        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-3xl animate-in slide-in-from-left-10 duration-700 fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 border border-secondary/30 text-secondary font-medium text-sm mb-6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              Trusted by 500+ Texas Businesses
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              Outsmart Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Competition.</span> Engineer a Custom Strategy That Pays You Back.
            </h1>
            
            <p className="text-xl text-white/90 mb-10 max-w-2xl leading-relaxed font-light">
              At Power My Business, we analyze, forecast, and execute B2B marketing strategies designed to fit your growth goals and future—not just today's trends.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <FormModal size="lg" className="text-lg font-bold px-8 py-6 bg-secondary text-primary hover:bg-secondary/90 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all hover:scale-105">
                Run Your Free Audit <ArrowRight className="ml-2 h-5 w-5" />
              </FormModal>
              <FormModal size="lg" variant="outline" className="text-lg font-bold px-8 py-6 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
                Book Strategy Call
              </FormModal>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-white mb-1">$17.2M+</p>
                <p className="text-sm text-white/60">Client Revenue Generated</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">4.9★</p>
                <p className="text-sm text-white/60">Client Rating</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">11+</p>
                <p className="text-sm text-white/60">Years Expertise</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">100%</p>
                <p className="text-sm text-white/60">Transparent Advisory</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why PMB Outperforms */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-muted/30 skew-x-12 translate-x-20 z-0" />
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-primary">
                Why Power My Business Outperforms Traditional Agencies
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We don't just run ads—we engineer comprehensive strategies that optimize your total cost of customer acquisition. Most agencies show you vanity metrics. We engineer revenue solutions.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-4 group">
                  <div className="mt-1 bg-primary/5 p-3 rounded-lg h-fit group-hover:bg-primary/10 transition-colors">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">Strategy-First Approach</h3>
                    <p className="text-muted-foreground">
                      Our team analyzes your market position, customer lifecycle, and growth projections to create a custom strategy that evolves with your needs.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 group">
                  <div className="mt-1 bg-primary/5 p-3 rounded-lg h-fit group-hover:bg-primary/10 transition-colors">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">Transparent Advisory</h3>
                    <p className="text-muted-foreground">
                      No hidden agendas. Our revenue model is fully disclosed because your trust is worth more than any commission. We act as your partner, not a vendor.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 group">
                  <div className="mt-1 bg-primary/5 p-3 rounded-lg h-fit group-hover:bg-primary/10 transition-colors">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">Proven Results</h3>
                    <p className="text-muted-foreground">
                      From startups to enterprise operations, our clients consistently see 15-30% improvement in ROI through strategic optimization, not just ad spend.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10">
                <FormModal size="lg" className="font-bold">
                  Get Your Free Analysis
                </FormModal>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-secondary to-accent opacity-20 blur-2xl rounded-full" />
              <img 
                src="/images/strategy-meeting.jpg" 
                alt="Strategy meeting" 
                className="relative rounded-2xl shadow-2xl border border-white/20 object-cover aspect-[4/3]"
              />
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl border border-border max-w-xs animate-in slide-in-from-bottom-10 duration-1000 delay-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <TrendingUp size={20} />
                  </div>
                  <span className="font-bold text-primary">ROI Improvement</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-extrabold text-primary">+32%</span>
                  <span className="text-sm text-muted-foreground mb-1">avg. first year</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-primary">Comprehensive Growth Solutions</h2>
            <p className="text-lg text-muted-foreground">
              From market analysis to ongoing optimization, we provide end-to-end business development services that deliver measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart3 className="h-8 w-8" />,
                title: "Market Analysis",
                tag: "Core Service",
                desc: "Comprehensive analysis of market trends, competitor positioning, and growth opportunities to inform your strategy.",
                features: ["Real-time monitoring", "Competitor benchmarking", "Risk assessment", "Growth forecasting"]
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Lead Generation",
                tag: "Most Popular",
                desc: "Professional outreach services to secure high-quality leads and fill your sales pipeline with qualified prospects.",
                features: ["Targeted outreach", "Pipeline optimization", "Qualification framework", "Conversion tracking"]
              },
              {
                icon: <Target className="h-8 w-8" />,
                title: "Campaign Optimization",
                tag: "High Impact",
                desc: "Advanced analysis of your campaign performance to identify cost reduction opportunities and optimize ROI.",
                features: ["Performance analysis", "A/B testing", "Channel optimization", "Audience refinement"]
              },
              {
                icon: <ShieldCheck className="h-8 w-8" />,
                title: "Brand Management",
                tag: "Enterprise",
                desc: "Strategic brand positioning and reputation management to protect your business equity in the marketplace.",
                features: ["Reputation monitoring", "Brand consistency", "Crisis management", "Market positioning"]
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Digital Transformation",
                tag: "Innovation",
                desc: "Modernizing your sales and marketing stack to align with current digital standards and automation.",
                features: ["Tech stack audit", "Automation setup", "CRM integration", "Data flow optimization"]
              },
              {
                icon: <LineChart className="h-8 w-8" />,
                title: "Ongoing Monitoring",
                tag: "Long-term",
                desc: "Proactive monitoring and optimization services to ensure your strategy remains effective over time.",
                features: ["Monthly reports", "Market alerts", "Strategy adjustments", "Quarterly reviews"]
              }
            ].map((service, index) => (
              <Card key={index} className="border-none shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-3 bg-primary/5 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {service.icon}
                    </div>
                    <span className="text-xs font-bold px-2 py-1 bg-secondary/10 text-secondary-foreground rounded-full uppercase tracking-wide">
                      {service.tag}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-primary">{service.title}</CardTitle>
                  <CardDescription className="text-base mt-2">{service.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-secondary mr-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="link" className="mt-4 p-0 h-auto text-primary font-bold group-hover:text-secondary transition-colors">
                    Learn More <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/images/digital-marketing.jpg" alt="Background pattern" className="w-full h-full object-cover" />
        </div>
        
        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Our Proven Process</h2>
            <p className="text-lg text-white/80">
              A systematic approach that ensures every client receives a customized strategy designed for their specific needs and goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Assessment", desc: "We analyze your current situation, market position, and business goals." },
              { step: "02", title: "Strategy", desc: "Our experts develop a custom growth strategy tailored to your needs." },
              { step: "03", title: "Execution", desc: "We implement the strategy, launch campaigns, and manage the transition." },
              { step: "04", title: "Optimization", desc: "Ongoing monitoring and adjustments to maximize your ROI and efficiency." }
            ].map((item, index) => (
              <div key={index} className="relative group">
                <div className="text-6xl font-black text-white/10 mb-4 group-hover:text-secondary/20 transition-colors duration-500">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-secondary transition-colors">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">
                  {item.desc}
                </p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-primary">
                Calculate Your Potential ROI
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                See how much revenue you could generate with Power My Business. Enter your current marketing spend and conversion rate to get an instant estimate.
              </p>
              
              <Card className="border-border shadow-lg">
                <CardHeader className="bg-muted/30 border-b border-border">
                  <CardTitle>Your Current Metrics</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="usage">Monthly Marketing Spend ($)</Label>
                    <Input 
                      id="usage" 
                      placeholder="e.g. 5000" 
                      value={calculatorUsage}
                      onChange={(e) => setCalculatorUsage(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">Find this in your financial reports</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="rate">Avg. Customer Value ($)</Label>
                    <Input 
                      id="rate" 
                      placeholder="e.g. 1500" 
                      value={calculatorRate}
                      onChange={(e) => setCalculatorRate(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">Your average revenue per customer</p>
                  </div>
                  
                  <div className="pt-4 flex gap-4">
                    <FormModal className="flex-1 font-bold">Calculate Potential</FormModal>
                    <Button variant="outline" onClick={() => { setCalculatorUsage(""); setCalculatorRate(""); setSavings(null); }} className="flex-1">Reset</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="flex flex-col justify-center items-center text-center p-8 bg-primary rounded-2xl text-white shadow-2xl relative overflow-hidden min-h-[400px]">
              <div className="absolute inset-0 bg-[url('/images/digital-marketing.jpg')] opacity-10 bg-cover bg-center mix-blend-overlay" />
              
              {savings !== null ? (
                <div className="relative z-10 animate-in zoom-in duration-500">
                  <p className="text-xl text-white/80 mb-2">Your Estimated Monthly Upside</p>
                  <p className="text-6xl font-black text-secondary mb-6 drop-shadow-lg">
                    ${savings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                  <p className="text-white/90 max-w-md mx-auto mb-8">
                    Based on our average client performance of 20% efficiency improvement. Imagine what you could do with this extra revenue.
                  </p>
                  <FormModal variant="secondary" size="lg" className="font-bold text-primary">
                    Start Realizing These Gains
                  </FormModal>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="bg-white/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                    <PieChart className="h-10 w-10 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Your Growth Potential</h3>
                  <p className="text-white/70 max-w-md mx-auto">
                    Enter your metrics on the left to see your potential revenue upside with our optimized strategies.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="about" className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-primary">Meet Your Strategy Team</h2>
            <p className="text-lg text-muted-foreground">
              Our licensed professionals bring decades of combined experience to every client relationship. No junior staff, no outsourced support—just seasoned experts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-md overflow-hidden group">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/michael-rodriguez.jpg" 
                  alt="Michael Rodriguez" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <p className="font-bold">Expertise:</p>
                    <p className="text-sm opacity-90">Demand Optimization, Contract Negotiation, Market Analysis</p>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-primary">Michael Rodriguez</CardTitle>
                <CardDescription className="font-medium text-secondary">Principal Strategist</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  11+ years in B2B markets with expertise in demand optimization and contract negotiation. Former analyst who understands both sides of the market.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md overflow-hidden group">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/sarah-chen.jpg" 
                  alt="Sarah Chen" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <p className="font-bold">Expertise:</p>
                    <p className="text-sm opacity-90">Market Forecasting, Risk Management, Financial Analysis</p>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-primary">Sarah Chen</CardTitle>
                <CardDescription className="font-medium text-secondary">Market Intelligence Director</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Specializes in market forecasting and risk management. Helps clients navigate volatile markets with data-driven strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md overflow-hidden group">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/leah-johnson.png" 
                  alt="Leah Johnson" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <p className="font-bold">Expertise:</p>
                    <p className="text-sm opacity-90">Sustainable Growth, Brand Strategy, Customer Retention</p>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-primary">Leah Johnson</CardTitle>
                <CardDescription className="font-medium text-secondary">Growth Advisor</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Guides businesses toward sustainable growth solutions without compromising cost efficiency. Expert in long-term retention strategies.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Office background" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        </div>
        
        <div className="container relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Optimize Your Business Strategy?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Join hundreds of Texas businesses that have generated millions with our expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <FormModal size="lg" className="text-lg font-bold px-10 py-6 bg-secondary text-primary hover:bg-secondary/90 shadow-lg hover:scale-105 transition-transform">
              Start Your Free Assessment
            </FormModal>
            <FormModal size="lg" variant="outline" className="text-lg font-bold px-10 py-6 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
              Schedule Consultation
            </FormModal>
          </div>
        </div>
      </section>
    </Layout>
  );
}
