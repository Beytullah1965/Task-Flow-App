import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { CheckCircle2, Layout, ShieldCheck, Zap } from "lucide-react";

export default function LandingPage() {
  const handleSignIn = async () => {
    // This is a placeholder for a real auth flow.
    // In a real app, you'd show a form or use social auth.
    // For this example, we'll use the Supabase Auth UI or a simple email/password flow.
    // Since we don't have a login page, we'll prompt for email/password or use a guest login if allowed.
    const email = prompt("Enter email for Supabase demo:");
    const password = prompt("Enter password (min 6 chars):");
    
    if (email && password) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        const { error: signUpError } = await supabase.auth.signUp({ email, password });
        if (signUpError) alert(signUpError.message);
        else alert("Account created! Please sign in.");
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <div className="flex items-center gap-2 font-bold">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <span>TaskFlow</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Button variant="ghost" onClick={handleSignIn}>Sign In</Button>
          <Button onClick={handleSignIn}>Get Started</Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Manage tasks with ease
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  A simple, powerful task manager built with Supabase and React.
                  Organize your life and boost your productivity today.
                </p>
              </div>
              <div className="space-x-4">
                <Button size="lg" onClick={handleSignIn}>Start Now</Button>
                <Button variant="outline" size="lg">Learn More</Button>
              </div>
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <ShieldCheck className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Secure Auth</h2>
                <p className="text-muted-foreground">
                  Your data is protected by Supabase's enterprise-grade authentication.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Zap className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Real-time Sync</h2>
                <p className="text-muted-foreground">
                  Tasks stay synchronized across all your devices instantly.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Layout className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Clean Design</h2>
                <p className="text-muted-foreground">
                  A minimal, focused interface designed for high productivity.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">© 2026 TaskFlow Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
