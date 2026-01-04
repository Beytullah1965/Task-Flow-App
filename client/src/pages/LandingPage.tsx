import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/lib/supabase";
import { CheckCircle2, Layout, ShieldCheck, Zap } from "lucide-react";

type AuthMode = "signin" | "signup";

export default function LandingPage() {
  const [open, setOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signin");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [age, setAge] = useState("");

  const [resetMode, setResetMode] = useState(false);
  const [message, setMessage] = useState("");

  /* ---------------- SIGN IN ---------------- */
  const handleSignIn = async () => {
    if (!email || !password) return;

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (error.message.toLowerCase().includes("invalid")) {
        setMessage("Incorrect password.");
        return;
      }

      if (
        error.message.toLowerCase().includes("user") ||
        error.message.toLowerCase().includes("email")
      ) {
        setMessage("No account found with this email.");
        return;
      }

      setMessage(error.message);
      return;
    }

    closeModal();
  };

  /* ---------------- SIGN UP ---------------- */
  const handleSignUp = async () => {
    if (!email || !password || !name || !surname || !age) {
      setMessage("Please fill in all fields.");
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          surname,
          age,
        },
      },
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Account created! You can now sign in.");
    setAuthMode("signin");
  };

  /* ---------------- PASSWORD RESET ---------------- */
  const handlePasswordReset = async () => {
    if (!email) {
      setMessage("Please enter your email.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Password reset link sent to your email.");
    }
  };

  const closeModal = () => {
    setOpen(false);
    setEmail("");
    setPassword("");
    setName("");
    setSurname("");
    setAge("");
    setResetMode(false);
    setMessage("");
  };

  const scrollToFeatures = () => {
    document
      .getElementById("features")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <div className="flex items-center gap-2 font-bold">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <span>TaskFlow</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Button
            variant="ghost"
            onClick={() => {
              setAuthMode("signin");
              setOpen(true);
            }}
          >
            Sign In
          </Button>
          <Button
            onClick={() => {
              setAuthMode("signup");
              setOpen(true);
            }}
          >
            Get Started
          </Button>
        </nav>
      </header>

      {/* MAIN */}
      <main className="flex-1">
        {/* HERO */}
        <section className="w-full bg-muted/50 flex items-center justify-center min-h-[calc(100vh-56px)]">

          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-6">
              <img
                src="/logocan.png"
                alt="Task management illustration"
                className="w-[260px] md:w-[320px]"
              />

              <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
                Organize your tasks.
              </h1>

              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Plan, track, and complete your tasks in one place.
                Stay focused, work smarter, and get more done every day.
              </p>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  onClick={() => {
                    setAuthMode("signup");
                    setOpen(true);
                  }}
                >
                  Start Now
                </Button>
                <Button variant="outline" size="lg" onClick={scrollToFeatures}>
                  Learn More
                </Button>
              </div>

              <div className="flex gap-6 text-sm text-muted-foreground pt-6">
                <span>🚀 100+ early users</span>
                <span>🔒 Secure by design</span>
                <span>⚡ Early access available</span>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="w-full bg-background flex items-center justify-center min-h-[60vh]">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-3 mb-12">
              <h2 className="text-2xl font-bold md:text-3xl">
                How it works
              </h2>
              <p className="text-muted-foreground">
                Get started in three simple steps
              </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-3 place-items-center">
              <Step n="1" t="Sign up" d="Create your account securely with Supabase authentication." />
              <Step n="2" t="Create tasks" d="Add and organize your daily tasks effortlessly." />
              <Step n="3" t="Track progress" d="Mark tasks as completed and stay productive." />
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section
          id="features"
          className="w-full flex items-center justify-center min-h-[60vh]"
        >
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
              <Feature icon={<ShieldCheck />} title="Secure Auth" />
              <Feature icon={<Zap />} title="Real-time Sync" />
              <Feature icon={<Layout />} title="Clean Design" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="w-full bg-muted/30 flex items-center justify-center min-h-[70vh]">
          <div className="container px-4 md:px-6 max-w-4xl">
            <div className="text-center mb-12 space-y-2">
              <h2 className="text-3xl font-bold">
                Everything you need to know
              </h2>
              <p className="text-muted-foreground">
                Quick answers before you get started
              </p>
            </div>

            <div className="grid gap-6">
              <FaqItem
                icon={<CheckCircle2 className="w-5 h-5 text-primary" />}
                q="Is TaskFlow free to use?"
                a="Yes. TaskFlow is currently free during early access."
              />
              <FaqItem
                icon={<ShieldCheck className="w-5 h-5 text-primary" />}
                q="Is my data secure?"
                a="Absolutely. Authentication and data storage are handled securely via Supabase."
              />
              <FaqItem
                icon={<Zap className="w-5 h-5 text-primary" />}
                q="Do I need to install anything?"
                a="No installation required. TaskFlow works directly in your browser."
              />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="w-full bg-muted/50 flex items-center justify-center min-h-[50vh]">
          <div className="container px-4 md:px-6 text-center space-y-6">
            <h2 className="text-3xl font-bold">
              Ready to boost your productivity?
            </h2>
            <Button
              size="lg"
              onClick={() => {
                setAuthMode("signup");
                setOpen(true);
              }}
            >
              Get Started
            </Button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-6 text-center text-xs text-muted-foreground border-t">
        © 2026 TaskFlow Inc. All rights reserved.
      </footer>

      {/* AUTH MODAL */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {resetMode
                ? "Reset password"
                : authMode === "signup"
                ? "Create your account"
                : "Sign in to TaskFlow"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {authMode === "signup" && !resetMode && (
              <>
                <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <Input placeholder="Surname" value={surname} onChange={(e) => setSurname(e.target.value)} />
                <Input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
              </>
            )}

            <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

            {!resetMode && (
              <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            )}

            {message && <p className="text-sm text-muted-foreground">{message}</p>}

            <Button
              className="w-full"
              onClick={
                resetMode
                  ? handlePasswordReset
                  : authMode === "signup"
                  ? handleSignUp
                  : handleSignIn
              }
            >
              {resetMode ? "Send reset link" : authMode === "signup" ? "Create account" : "Continue"}
            </Button>

            {authMode === "signin" && !resetMode && (
              <button className="text-sm underline text-primary w-full" onClick={() => setResetMode(true)}>
                Forgot password?
              </button>
            )}

            {resetMode && (
              <button className="text-sm underline text-primary w-full" onClick={() => setResetMode(false)}>
                Back to sign in
              </button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* HELPERS */
function Feature({ icon, title }: { icon: JSX.Element; title: string }) {
  return (
    <div className="flex flex-col items-center space-y-4 text-center max-w-[280px]">
      <div className="p-4 bg-primary/10 rounded-full text-primary">{icon}</div>
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-muted-foreground">
        A minimal, focused interface designed for productivity.
      </p>
    </div>
  );
}

function Step({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <div className="text-center max-w-[220px] space-y-2">
      <div className="text-4xl font-bold text-primary">{n}</div>
      <h3 className="font-semibold">{t}</h3>
      <p className="text-sm text-muted-foreground">{d}</p>
    </div>
  );
}

function FaqItem({ icon, q, a }: { icon: JSX.Element; q: string; a: string }) {
  return (
    <div className="rounded-xl border bg-background p-6 hover:shadow-md transition">
      <h3 className="font-semibold text-lg flex items-center gap-2">
        {icon}
        {q}
      </h3>
      <p className="text-sm text-muted-foreground mt-2">{a}</p>
    </div>
  );
}




