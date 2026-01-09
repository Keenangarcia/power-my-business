import { Button } from "@/components/ui/button";
import FormModal from "@/components/FormModal";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Services", href: "/#services" },
    { name: "How It Works", href: "/#process" },
    { name: "About", href: "/#about" },
    { name: "Resources", href: "/#resources" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
          scrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-border py-3" : "bg-transparent py-5"
        )}
      >
        <div className="container flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg text-white">
                <Zap size={24} fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <span className={cn("font-heading font-bold text-xl leading-none tracking-tight", scrolled ? "text-foreground" : "text-white")}>
                  POWER MY
                </span>
                <span className={cn("font-heading font-bold text-xl leading-none tracking-tight text-secondary")}>
                  BUSINESS
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-secondary",
                  scrolled ? "text-foreground/80" : "text-white/90 hover:text-white"
                )}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:972-972-9931" className={cn("flex items-center gap-2 text-sm font-medium", scrolled ? "text-foreground" : "text-white")}>
              <Phone size={16} />
              <span>972-972-9931</span>
            </a>
            <FormModal variant={scrolled ? "default" : "secondary"} className="font-bold">
              Free Audit
            </FormModal>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={24} className={scrolled ? "text-foreground" : "text-white"} />
            ) : (
              <Menu size={24} className={scrolled ? "text-foreground" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border p-4 md:hidden shadow-lg animate-in slide-in-from-top-5">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium text-foreground/80 hover:text-primary py-2 border-b border-border/50"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4">
                <a href="tel:972-972-9931" className="flex items-center gap-2 text-lg font-medium text-foreground">
                  <Phone size={18} />
                  <span>972-972-9931</span>
                </a>
                <FormModal className="w-full font-bold">Free Audit</FormModal>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-white/10 p-2 rounded-lg text-white">
                  <Zap size={24} fill="currentColor" />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading font-bold text-xl leading-none tracking-tight text-white">
                    POWER MY
                  </span>
                  <span className="font-heading font-bold text-xl leading-none tracking-tight text-secondary">
                    BUSINESS
                  </span>
                </div>
              </div>
              <p className="text-primary-foreground/70 mb-6">
                Outsmart your competition. Engineer a custom marketing strategy that pays you back.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholders */}
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-heading font-bold text-lg mb-6">Services</h3>
              <ul className="space-y-3 text-primary-foreground/70">
                <li><a href="#" className="hover:text-secondary transition-colors">Market Analysis</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Campaign Strategy</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Lead Generation</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Brand Management</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Digital Transformation</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-bold text-lg mb-6">Company</h3>
              <ul className="space-y-3 text-primary-foreground/70">
                <li><a href="#" className="hover:text-secondary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Our Process</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
              <ul className="space-y-4 text-primary-foreground/70">
                <li className="flex items-start gap-3">
                  <Phone className="mt-1 shrink-0 text-secondary" size={18} />
                  <span>972-972-9931</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 shrink-0 text-secondary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </div>
                  <span>hello@powermybusiness.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 shrink-0 text-secondary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <span>Dallas, TX</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
            <p>&copy; {new Date().getFullYear()} Power My Business. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
