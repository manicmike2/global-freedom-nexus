import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageSEO from "@/components/PageSEO";

const Unsubscribe = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageSEO title="Unsubscribe | GFC" description="Unsubscribe from Global Freedom Capital email communications." canonical="https://www.globalfreedomcapital.com/unsubscribe" noindex />
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-6 lg:px-12 max-w-lg text-center">
          <h1 className="font-serif text-3xl text-foreground mb-4">Unsubscribe</h1>
          <p className="text-muted-foreground text-sm mb-8">
            To request removal from our email communications, email us from the address you want removed.
          </p>
          <a href="mailto:contact@globalfreedomcapital.com?subject=Unsubscribe" className="inline-block max-w-full text-primary underline underline-offset-4 break-words">
            contact@globalfreedomcapital.com
          </a>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  );
};

export default Unsubscribe;
