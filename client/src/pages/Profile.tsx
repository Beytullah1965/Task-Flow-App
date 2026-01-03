import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, LogOut, Shield } from "lucide-react";

export default function Profile() {
  const { user, isLoading, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-muted/20">
      <Sidebar />
      
      <main className="flex-1 lg:pl-72">
        <div className="max-w-3xl mx-auto p-4 md:p-8 lg:p-12 space-y-8">
          
          <div>
            <h1 className="text-3xl font-bold font-display">Profile Settings</h1>
            <p className="text-muted-foreground mt-1">Manage your account information</p>
          </div>

          <Card className="border-none shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent border-b border-border/50">
              <div className="flex items-center gap-4">
                <img 
                  src={user.profileImageUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${user.firstName}`} 
                  alt="Profile" 
                  className="h-20 w-20 rounded-full border-4 border-white shadow-md"
                />
                <div>
                  <CardTitle className="text-xl">{user.firstName} {user.lastName}</CardTitle>
                  <CardDescription>Taskify Member</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input value={user.firstName || ''} disabled readOnly className="bg-muted/50" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input value={user.lastName || ''} disabled readOnly className="bg-muted/50" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Email Address</Label>
                <div className="relative">
                  <Input value={user.email || ''} disabled readOnly className="bg-muted/50 pl-10" />
                  <Shield className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Managed by Replit Auth. To change details, update your Replit profile.
                </p>
              </div>

              <div className="pt-4 flex justify-end">
                <Button 
                  variant="destructive" 
                  onClick={() => logout()}
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
