import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Shown instead of the default message; pass null for purely decorative content. */
  fallback?: ReactNode;
}

/** Keeps one failing part from blanking the whole site. */
class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Rendering failed:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background px-6 text-center">
        <div role="alert" className="max-w-lg">
          <h1 className="font-serif text-3xl text-foreground mb-4">This page didn't load properly</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            Please reload the page. If it happens again, email us at{" "}
            <a className="text-primary underline underline-offset-4" href="mailto:contact@globalfreedomcapital.com">
              contact@globalfreedomcapital.com
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Reload page
          </button>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
