import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Sparkles, ArrowLeft, Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../lib/auth';
const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focused, setFocused] = useState<string | null>(null);

  const canSubmit = email.trim() && password.trim();
  const handleLogin = async () => {

  if (!canSubmit) return;

  try {

    const res = await loginUser(email, password);

    console.log("Login Success:", res);

    // Redirect after login
    navigate('/');

  } catch (error: any) {

    console.error("Login Error:", error);

    alert("Login failed. Check email/password.");

  }

};

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-5 pt-4">
        <button
          onClick={() => navigate('/welcome')}
          className="w-10 h-10 rounded-xl border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-muted transition-colors active:scale-95"
        >
          <ArrowLeft className="w-4.5 h-4.5 text-foreground" />
        </button>
      </header>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 max-w-[440px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Logo & Title */}
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-[18px] font-extrabold text-foreground tracking-tight">Odnix</span>
          </div>
          <h1 className="text-[32px] sm:text-[38px] font-extrabold text-foreground tracking-tight leading-[1.1] mt-6">
            Welcome back
          </h1>
          <p className="text-[15px] text-muted-foreground mt-2 leading-relaxed">
            Sign in to continue your conversations and connections.
          </p>

          {/* Form */}
          <div className="mt-10 space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">
                Email or Mobile
              </label>
              <div className={`relative rounded-xl border-2 transition-all duration-200 ${
                focused === 'email' ? 'border-primary bg-card shadow-glow' : 'border-border bg-card/60'
              }`}>
                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 transition-colors ${
                  focused === 'email' ? 'text-primary' : 'text-muted-foreground/50'
                }`} />
                <input
                  type="text"
                  placeholder="Enter your email or phone"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent pl-12 pr-4 py-4 text-[15px] text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">
                  Password
                </label>
                <button className="text-[12px] font-semibold text-primary hover:text-primary/80 transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className={`relative rounded-xl border-2 transition-all duration-200 ${
                focused === 'password' ? 'border-primary bg-card shadow-glow' : 'border-border bg-card/60'
              }`}>
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 transition-colors ${
                  focused === 'password' ? 'text-primary' : 'text-muted-foreground/50'
                }`} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent pl-12 pr-14 py-4 text-[15px] text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center hover:bg-muted/60 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4.5 h-4.5 text-muted-foreground" /> : <Eye className="w-4.5 h-4.5 text-muted-foreground" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              disabled={!canSubmit}
              className="w-full py-4 bg-primary text-primary-foreground text-[15px] font-bold rounded-xl shadow-glow disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-3"
            >
              Sign In
              <ArrowRight className="w-4 h-4" />
            </motion.button>

          </div>
        </motion.div>

        {/* Bottom link */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-[14px] text-muted-foreground mt-10 pb-8"
        >
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary font-bold hover:underline">
            Create one
          </Link>
        </motion.p>
      </div>
    </div>
  );
};

export default LoginPage;
