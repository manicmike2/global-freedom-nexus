import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client.ts";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  // Invisible to people; automated spam tools tend to fill every field.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const sending = status === "sending";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setStatus("sending");
    const { error } = await supabase.functions.invoke("send-newsletter-signup", {
      body: { email: email.trim(), website },
    });
    if (error) {
      console.error("Newsletter signup error:", error);
      setStatus("error");
      return;
    }
    setEmail("");
    setStatus("success");
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input
          type="email"
          name="email"
          required
          maxLength={254}
          pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
          title="Enter a full email address, such as name@example.com"
          aria-label="Your email address"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 min-w-0 px-4 py-3 bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground"
        />
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="newsletter-website">Leave this field empty</label>
          <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>
        <button type="submit" aria-disabled={sending} className="px-6 py-3 bg-primary text-primary-foreground text-xs tracking-[0.15em] uppercase hover:bg-primary/90 transition-colors aria-disabled:opacity-50">
          <span key={String(sending)}>{sending ? "Subscribing..." : "Subscribe"}</span>
        </button>
      </form>
      <div role="status" className="max-w-md mx-auto text-sm">
        {status === "success" && <p key="success" className="mt-4 text-foreground">Thank you for subscribing. We have received your email address.</p>}
        {status === "error" && (
          <p key="error" className="mt-4 text-destructive">
            We could not add your address. Please check it and try again, or write to contact@globalfreedomcapital.com.
          </p>
        )}
      </div>
    </>
  );
};

export default NewsletterSignup;
