import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Redirect if already logged in
  if (user) {
    navigate("/admin/dashboard");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { error } = await login(email, password);

    if (error) {
      toast({
        title: "Login failed",
        description: error,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Welcome back!",
        description: "You are now logged in.",
      });
      navigate("/admin/dashboard");
    }

    setIsLoading(false);
  };

  return (
    <>
      <Helmet>
        <title>Admin Login | EpiqU</title>
      </Helmet>

      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden flex flex-col items-center justify-center">
        {/* Glow ambients */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />

        <Navbar />
        <main className="w-full relative z-10 flex items-center justify-center">
          <div className="w-full max-w-md px-6">
            <div className="bg-[#111]/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/5 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <h1 className="text-3xl font-display font-medium text-white text-center mb-8">
                Admin Secure Area
              </h1>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    required
                    className="bg-black/40 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-[#9CF08B]/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="bg-black/40 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-[#9CF08B]/50"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#9CF08B] text-black hover:bg-white transition-colors h-11 text-base font-semibold"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminLogin;
