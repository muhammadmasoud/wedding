import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ADMIN_USER = "wedding";
const ADMIN_PASS = "Farah&Mohanad";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem("admin_auth", "true");
      navigate("/admin/dashboard");
    } else {
      setError(true);
    }
  };

  return (
    <main className="pt-16 min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Lock className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
          <h1 className="font-serif text-3xl text-foreground">Admin Access</h1>
          <p className="text-sm text-muted-foreground mt-2 font-sans">
            Farah & Mohanad's Dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="username" className="font-sans text-sm uppercase tracking-wide text-muted-foreground">
              Username
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(false); }}
              placeholder="Username"
              className="font-sans"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="font-sans text-sm uppercase tracking-wide text-muted-foreground">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="Password"
              className="font-sans"
            />
          </div>

          {error && (
            <p className="text-destructive text-sm font-sans text-center">
              Invalid credentials. Please try again.
            </p>
          )}

          <Button type="submit" size="lg" className="w-full tracking-[0.2em] uppercase text-sm py-6 font-sans">
            Log In
          </Button>
        </form>
      </div>
    </main>
  );
};

export default AdminLogin;
