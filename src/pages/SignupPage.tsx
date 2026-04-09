import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Sparkles, ArrowLeft, User, AtSign, Phone, Lock, Check, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const termsContent = `Terms & Conditions\n\nLast updated: March 8, 2026\n\n1. Acceptance of Terms\nBy accessing or using Odnix, you agree to be bound by these Terms of Service.\n\n2. User Accounts\nYou must be at least 13 years old to use Odnix. You are responsible for maintaining the confidentiality of your account credentials.\n\n3. Content Guidelines\nYou agree not to post content that is illegal, harmful, threatening, abusive, harassing, defamatory, or otherwise objectionable.\n\n4. Intellectual Property\nYou retain ownership of content you post. By posting, you grant Odnix a non-exclusive license to display and distribute your content on the platform.\n\n5. Privacy\nYour privacy is important to us. Please review our Privacy Policy.\n\n6. Termination\nWe may terminate or suspend your account at any time for violations of these terms.\n\n7. Disclaimer\nOdnix is provided "as is" without warranties of any kind.\n\n8. Limitation of Liability\nOdnix shall not be liable for any indirect, incidental, or consequential damages.\n\n9. Changes to Terms\nWe reserve the right to modify these terms at any time.\n\n10. Contact\nFor questions about these terms, contact us at legal@odnix.com.`;

const SignupPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  const canProceed = step === 1 ? fullName.trim() && username.trim() : mobile.trim() && password.trim() && agreed;

  const passwordStrength = (() => {
    if (password.length === 0) return { level: 0, label: '', color: '' };
    if (password.length < 6) return { level: 1, label: 'Weak', color: 'bg-destructive' };
    if (password.length < 10) return { level: 2, label: 'Fair', color: 'bg-yellow-500' };
    return { level: 3, label: 'Strong', color: 'bg-green-500' };
  })();

  const inputClasses = (name: string) =>
    `relative rounded-xl border-2 transition-all duration-200 ${
      focused === name ? 'border-primary bg-card shadow-glow' : 'border-border bg-card/60'
    }`;

  const iconClasses = (name: string) =>
    `absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 transition-colors ${
      focused === name ? 'text-primary' : 'text-muted-foreground/50'
    }`;

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] right-[-100px] w-[500px] h-[500px] rounded-full bg-accent/6 blur-[120px]" />
        <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-5 pt-4 flex items-center justify-between">
        <button
          onClick={() => step === 2 ? setStep(1) : navigate('/welcome')}
          className="w-10 h-10 rounded-xl border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-muted transition-colors active:scale-95"
        >
          <ArrowLeft className="w-4.5 h-4.5 text-foreground" />
        </button>
        {/* Step indicator */}
        <div className="flex items-center gap-2">
          <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? 'w-8 bg-primary' : 'w-4 bg-border'}`} />
          <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? 'w-8 bg-primary' : 'w-4 bg-border'}`} />
        </div>
        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 max-w-[440px] mx-auto w-full">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {step === 1 ? (
            <>
              {/* Step 1: Identity */}
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-[18px] font-extrabold text-foreground tracking-tight">Odnix</span>
              </div>
              <h1 className="text-[32px] sm:text-[38px] font-extrabold text-foreground tracking-tight leading-[1.1] mt-6">
                Create your<br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">account</span>
              </h1>
              <p className="text-[15px] text-muted-foreground mt-2">
                Let's start with your name and username.
              </p>

              <div className="mt-10 space-y-5">
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">Full Name</label>
                  <div className={inputClasses('name')}>
                    <User className={iconClasses('name')} />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-transparent pl-12 pr-4 py-4 text-[15px] text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">Username</label>
                  <div className={inputClasses('username')}>
                    <AtSign className={iconClasses('username')} />
                    <input
                      type="text"
                      placeholder="your_username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      onFocus={() => setFocused('username')}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-transparent pl-12 pr-4 py-4 text-[15px] text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                    />
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(2)}
                  disabled={!fullName.trim() || !username.trim()}
                  className="w-full py-4 bg-primary text-primary-foreground text-[15px] font-bold rounded-xl shadow-glow disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-3"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </>
          ) : (
            <>
              {/* Step 2: Credentials */}
              <h1 className="text-[32px] sm:text-[38px] font-extrabold text-foreground tracking-tight leading-[1.1]">
                Almost there
              </h1>
              <p className="text-[15px] text-muted-foreground mt-2">
                Add your phone number and set a password.
              </p>

              <div className="mt-10 space-y-5">
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">Mobile Number</label>
                  <div className={inputClasses('mobile')}>
                    <Phone className={iconClasses('mobile')} />
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      onFocus={() => setFocused('mobile')}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-transparent pl-12 pr-4 py-4 text-[15px] text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">Password</label>
                  <div className={inputClasses('password')}>
                    <Lock className={iconClasses('password')} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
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
                  {/* Password strength */}
                  {password.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="flex items-center gap-2 pt-1"
                    >
                      <div className="flex-1 flex gap-1">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                              i <= passwordStrength.level ? passwordStrength.color : 'bg-border'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold text-muted-foreground">{passwordStrength.label}</span>
                    </motion.div>
                  )}
                </div>

                {/* Terms */}
                <div className="bg-muted/30 rounded-xl p-4 border border-border/50">
                  <label className="flex items-start gap-3 cursor-pointer" onClick={() => setAgreed(!agreed)}>
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-200 ${
                      agreed ? 'bg-primary border-primary scale-110' : 'border-muted-foreground/40 hover:border-muted-foreground/60'
                    }`}>
                      {agreed && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    <span className="text-[13px] text-muted-foreground leading-relaxed">
                      I agree to the{' '}
                      <button onClick={(e) => { e.stopPropagation(); setShowTerms(true); }} className="text-primary font-semibold hover:underline">
                        Terms & Conditions
                      </button>{' '}
                      and{' '}
                      <button onClick={(e) => e.stopPropagation()} className="text-primary font-semibold hover:underline">
                        Privacy Policy
                      </button>
                    </span>
                  </label>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/')}
                  disabled={!canProceed}
                  className="w-full py-4 bg-primary text-primary-foreground text-[15px] font-bold rounded-xl shadow-glow disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-1"
                >
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

              </div>
            </>
          )}
        </motion.div>

        {/* Bottom link */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-[14px] text-muted-foreground mt-10 pb-8"
        >
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-bold hover:underline">
            Sign in
          </Link>
        </motion.p>
      </div>

      {/* Terms Sheet */}
      {showTerms && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={() => setShowTerms(false)}
          />
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-3xl max-h-[85vh] flex flex-col border-t border-border"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div className="flex justify-center pt-2.5"><div className="w-10 h-1.5 rounded-full bg-muted-foreground/25" /></div>
            <div className="px-5 py-3 border-b border-border font-bold text-[16px] text-foreground">Terms & Conditions</div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <pre className="text-[12px] text-foreground/80 leading-relaxed whitespace-pre-wrap font-sans">{termsContent}</pre>
            </div>
            <div className="px-5 py-3 border-t border-border">
              <button
                onClick={() => { setAgreed(true); setShowTerms(false); }}
                className="w-full py-3 bg-primary text-primary-foreground text-[14px] font-bold rounded-xl active:scale-[0.98] transition-transform"
              >
                I Accept
              </button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default SignupPage;
