import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Clapperboard, Compass, Users, Shield, Zap, ArrowRight, Sparkles, Globe, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const features = [
  { icon: MessageCircle, title: 'Private & Public Chats', desc: 'Real-time messaging with image sharing and group conversations.', color: 'bg-gray-100 text-gray-700' },
  { icon: Clapperboard, title: 'Omzo Videos', desc: 'Short-form vertical video feed with likes and bookmarks.', color: 'bg-gray-100 text-gray-700' },
  { icon: Compass, title: 'Explore & Discover', desc: 'Find trending scribes and connect with creators.', color: 'bg-gray-100 text-gray-700' },
  { icon: Users, title: 'Community', desc: 'Follow creators, join groups, and build your network.', color: 'bg-gray-100 text-gray-700' },
  { icon: Shield, title: 'Privacy First', desc: 'Your data, your rules. Granular privacy controls.', color: 'bg-gray-100 text-gray-700' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Instant loading, smooth animations, zero lag.', color: 'bg-gray-100 text-gray-700' },
];

const termsContent = `Terms & Conditions

Last updated: March 8, 2026

1. Acceptance of Terms
By accessing or using Odnix, you agree to be bound by these Terms of Service.

2. User Accounts
You must be at least 13 years old to use Odnix. You are responsible for maintaining the confidentiality of your account credentials.

3. Content Guidelines
You agree not to post content that is illegal, harmful, threatening, abusive, harassing, defamatory, or otherwise objectionable.

4. Intellectual Property
You retain ownership of content you post. By posting, you grant Odnix a non-exclusive license to display and distribute your content on the platform.

5. Privacy
Your privacy is important to us. Please review our Privacy Policy to understand how we collect and use your information.

6. Termination
We may terminate or suspend your account at any time for violations of these terms.

7. Disclaimer
Odnix is provided "as is" without warranties of any kind.

8. Limitation of Liability
Odnix shall not be liable for any indirect, incidental, or consequential damages.

9. Changes to Terms
We reserve the right to modify these terms at any time. Continued use constitutes acceptance.

10. Contact
For questions about these terms, contact us at legal@odnix.com.`;

const LandingPage = () => {
  const navigate = useNavigate();
  const [showTerms, setShowTerms] = useState(false);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden md:px-8">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-lg md:max-w-[1280px] lg:max-w-[1400px] mx-auto px-5 md:px-8 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <h1 className="text-[20px] font-extrabold text-gray-900 tracking-tight">Odnix</h1>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate('/login')} className="px-4 py-2 text-[13px] font-semibold text-gray-900 hover:bg-muted rounded-xl transition-colors">Log In</button>
            <button onClick={() => navigate('/signup')} className="px-4 py-2 bg-gray-900 text-white text-[13px] font-semibold rounded-xl active:scale-95 transition-transform ">Sign Up</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-transparent" />
        <div className="relative max-w-lg md:max-w-[1280px] lg:max-w-[1400px] mx-auto px-6 md:px-8 pt-20 md:pt-28 pb-16 md:pb-24 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-bold rounded-full mb-6 bg-gray-100 text-gray-700 border border-gray-200">
              <Zap className="w-3.5 h-3.5" /> Now available for everyone
            </div>
              <h2 className="text-[36px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-extrabold tracking-tight text-gray-900 leading-[1.08]">
              Your social life,<br />
              <span className="text-gray-900">all in one place.</span>
            </h2>
            <p className="text-[15px] text-gray-500 mt-5 leading-relaxed max-w-xs md:max-w-lg mx-auto text-center">
              Chat, share scribes, watch omzos, and connect with your community — seamlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8 md:mt-10 justify-center">
              <button
                onClick={() => navigate('/signup')}
                className="px-7 py-3.5 bg-gray-900 text-white text-[14px] font-bold rounded-xl active:scale-95 transition-transform  flex items-center justify-center gap-2"
              >
                Get Started Free <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/')}
                className="px-7 py-3.5  text-[14px] font-semibold rounded-xl bg-gray-100 text-gray-900 border border-gray-200 hover:bg-gray-200 transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4" /> Explore without Log in
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Social proof */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="max-w-lg md:max-w-[900px] lg:max-w-[1000px] mx-auto px-6 md:px-8 pb-12">
        <div className="flex items-center justify-between md:justify-center gap-6 md:gap-12 py-6 md:py-8 px-6 md:px-10 bg-white border border-gray-200 rounded-2xl ">
          <div className="text-center"><span className="text-[22px] font-extrabold text-gray-900">50K+</span><p className="text-[11px] text-gray-500 mt-0.5 font-medium">Users</p></div>
          <div className="w-px h-10 bg-gray-200" />
          <div className="text-center"><span className="text-[22px] font-extrabold text-gray-900">1M+</span><p className="text-[11px] text-gray-500 mt-0.5 font-medium">Scribes</p></div>
          <div className="w-px h-10 bg-gray-200" />
          <div className="text-center"><span className="text-[22px] font-extrabold text-gray-900">500K+</span><p className="text-[11px] text-gray-500 mt-0.5 font-medium">Omzos</p></div>
        </div>
      </motion.div>

      {/* Features */}
      <div className="max-w-lg md:max-w-[1200px] lg:max-w-[1300px] mx-auto px-6 py-10">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Globe className="w-4 h-4 text-gray-600" />
          <h3 className="text-[13px] font-bold text-gray-500 uppercase tracking-wider">Why Odnix?</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8 lg:gap-10">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 md:p-6 bg-white border border-gray-200 rounded-2xl  transition-shadow">
              <div className={`w-10 h-10 rounded-xl ${f.color.split(' ')[0]} flex items-center justify-center mb-3`}>
                <f.icon className={`w-5 h-5 ${f.color.split(' ')[1]}`} />
              </div>
              <h4 className="font-bold text-[13px] text-gray-900">{f.title}</h4>
              <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-lg md:max-w-[800px] mx-auto px-6 md:px-8 py-10 md:py-14 text-center">
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <Lock className="w-8 h-8 text-gray-700 mx-auto mb-3" />
          <h3 className="text-[18px] font-extrabold text-gray-900 mb-2">Ready to join?</h3>
          <p className="text-[13px] text-gray-500 mb-5">Create your free account and start connecting.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/signup')} className="px-6 py-3 bg-gray-900 text-white text-[14px] font-bold rounded-xl active:scale-95 transition-transform ">
              Sign Up Now
            </button>
            <button onClick={() => navigate('/')} className="px-6 py-3 text-[14px] font-semibold rounded-xl bg-gray-100 text-gray-900 border border-gray-200 hover:bg-gray-200 transition-colors active:scale-95">
              Explore
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t  border-gray-200 py-8 md:py-10 text-center">
        <p className="text-[12px] text-gray-500">© 2026 Odnix. All rights reserved.</p>
        <div className="flex items-center justify-center gap-4 mt-2">
          <button onClick={() => setShowTerms(true)} className="text-[12px] text-gray-500 hover:text-gray-900 transition-colors">Terms of Service</button>
          <button className="text-[12px] text-gray-500 hover:text-gray-900 transition-colors">Privacy Policy</button>
          <button className="text-[12px] text-gray-500 hover:text-gray-900 transition-colors">Contact</button>
        </div>
      </div>

      {/* Terms Modal */}
      {showTerms && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/60 z-[60]"
            onClick={() => setShowTerms(false)}
          />
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-white rounded-t-3xl max-h-[85vh] flex flex-col border-t border-gray-200"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div className="flex justify-center pt-2.5"><div className="w-10 h-1.5 rounded-full bg-muted-foreground/25" /></div>
            <div className="px-5 py-3 border-b border-border font-bold text-[16px] text-gray-900">Terms & Conditions</div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <pre className="text-[12px] text-gray-900/80 leading-relaxed whitespace-pre-wrap font-sans">{termsContent}</pre>
            </div>
            <div className="px-5 py-3 border-t border-border">
              <button
                onClick={() => setShowTerms(false)}
                className="w-full py-3 bg-gray-900 text-white text-[14px] font-bold rounded-xl active:scale-[0.98] transition-transform"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default LandingPage;
