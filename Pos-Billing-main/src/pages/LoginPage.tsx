import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ArrowRight } from "lucide-react";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Card from "../components/common/Card";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("admin@pos.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate API call with static login
    setTimeout(() => {
      // Static credentials
      if (email === "admin@pos.com" && password === "admin123") {
        const mockUser = {
          id: 1,
          name: "Admin User",
          email: email,
          role: "admin",
        };
        localStorage.setItem("auth_token", "mock-token-" + Date.now());
        localStorage.setItem("user", JSON.stringify(mockUser));
        navigate("/dashboard");
      } else {
        setError("Invalid email or password. Try: admin@pos.com / admin123");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-primary-100 to-secondary-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-secondary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo/Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl shadow-lg mb-4">
            <Lock className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gradient mb-2">POS System</h1>
          <p className="text-neutral-600 font-medium">Briyani Restaurant Management</p>
        </div>

        {/* Login Card */}
        <Card variant="elevated" className="mb-6">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <Input
              type="email"
              label="Email Address"
              placeholder="admin@pos.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              icon={<Mail size={18} />}
            />

            {/* Password Input */}
            <Input
              type="password"
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              icon={<Lock size={18} />}
            />

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-danger-50 border-l-4 border-danger-500 text-danger-700 rounded-lg text-sm">
                <p className="font-semibold">Login Failed</p>
                <p>{error}</p>
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" />
                <span className="text-neutral-600">Remember me</span>
              </label>
              <a href="#" className="text-primary-600 font-medium hover:text-primary-700">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              icon={<ArrowRight size={20} />}
            >
              Sign In
            </Button>
          </form>
        </Card>

        {/* Demo Credentials Info */}
        <Card variant="outline" className="bg-blue-50">
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-neutral-800">Demo Credentials:</p>
            <div className="space-y-1 text-neutral-700">
              <p>📧 Email: <code className="bg-white px-2 py-1 rounded font-mono text-xs">admin@pos.com</code></p>
              <p>🔐 Password: <code className="bg-white px-2 py-1 rounded font-mono text-xs">admin123</code></p>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-neutral-600 text-xs mt-6">
          © 2025 Briyani POS System. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
