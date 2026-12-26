import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageSEO from "@/components/PageSEO";
import { getPage } from "@/lib/page-content";
import InternalLink from "@/components/InternalLink";
import { MessageCircle, Phone, Mail, MapPin, CheckCircle } from "lucide-react";

const expectations = [
  "A confidential, obligation-free conversation with a senior advisor",
  "Assessment of your family's unique objectives and circumstances",
  "Overview of relevant programs and jurisdictions",
  "Transparent discussion of timelines, costs, and next steps",
  "No pressure, no hard sell — just informed, strategic guidance",
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageSEO
        title={getPage("contact").seo?.title || "Book a Private Investment Migration Consultation | GFC"}
        description={getPage("contact").seo?.description || "Schedule a confidential consultation with Global Freedom Capital on citizenship by investment and Golden Visa programs for HNW families and family offices."}
        canonical="https://www.globalfreedomcapital.com/contact"
      />
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">

      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
            {/* Left */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="text-xs tracking-[0.3em] uppercase text-primary mb-4 block">Contact</span>
              <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-[1.1] mb-6">
                Begin Your <span className="italic text-primary rounded-none">Private Consultation</span>
              </h1>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                Every engagement begins with a confidential, obligation-free conversation. 
                Share your objectives and we'll outline how Global Freedom Capital can help 
                you and your family achieve your global mobility goals.
              </p>

              {/* What to Expect */}
              <h2 className="font-serif text-xl text-foreground mb-4">What to Expect</h2>
              <ul className="space-y-3 mb-10">
                {expectations.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle size={14} className="text-primary flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="space-y-6">
                {[
                  { icon: Phone, label: "Phone", value: "+1 (445) 600 3206" },
                  { icon: MapPin, label: "Location", value: "New York, United States" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <item.icon className="w-5 h-5 text-primary mt-0.5" strokeWidth={1.5} />
                    <div>
                      <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground block mb-1">{item.label}</span>
                      <span className="text-sm text-foreground">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/14456003206"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 text-xs tracking-[0.15em] uppercase border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <MessageCircle size={16} />
                WhatsApp Us
              </a>

              {/* Additional Context */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="font-serif text-lg text-foreground mb-3">Not sure where to start?</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Explore our advisory services to learn more about your options:
                </p>
                <div className="flex flex-wrap gap-4">
                  <InternalLink to="/citizenship-by-investment">Citizenship by Investment</InternalLink>
                  <InternalLink to="/golden-visa">Golden Visas</InternalLink>
                  <InternalLink to="/destinations">All Destinations</InternalLink>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="p-6 sm:p-8 lg:p-10 bg-card border border-border">
                <Mail className="w-8 h-8 text-primary mb-6" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="font-serif text-2xl text-foreground mb-4">Email Us Directly</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  To arrange a private consultation, email our advisory team with your objectives and any questions.
                </p>
                <a href="mailto:contact@globalfreedomcapital.com" className="inline-block max-w-full text-base sm:text-lg text-primary underline underline-offset-4 break-words">
                  contact@globalfreedomcapital.com
                </a>
                <p className="text-xs text-muted-foreground leading-relaxed mt-6">
                  This link opens your email app. You can also copy the address into your preferred email service.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-card/30 border-t border-border">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">Trusted Advisory Since Inception</p>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-foreground/70">
            <span>Caribbean CBI Programs</span>
            <span>•</span>
            <span>European Golden Visas</span>
            <span>•</span>
            <span>Attorney Partnerships</span>
            <span>•</span>
            <span>Family Office Collaboration</span>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default Contact;
