import { useState } from 'react';
import { Mail, Lock, ArrowLeft, Droplets, Shield, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/896f496789831c2be8aadd4bf2b78dc70b740b12.png';

interface LoginScreenProps {
  onLogin: (user: { name: string; email: string; photoURL: string }) => void;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default user data
    const userData = {
      name: 'امجد سالم',
      email: email || 'demo@sbfglobalinvest.shop',
      photoURL: 'figma:asset/cee4367e9d1c20ecf0fd4c768cd8f7d838c2b713.png'
    };
    onLogin(userData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0FDFA] to-[#F9FAFB] flex flex-col" dir="rtl">
      {/* Hero Image Section */}
      <div className="relative h-[45vh] overflow-hidden">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1662374162155-2552f45b9f37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3YXRlciUyMHBpcGUlMjBzeXN0ZW0lMjBjbGVhbiUyMG1vZGVybnxlbnwxfHx8fDE3NzMyMjU2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="فحص المياه الاحترافي"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#14B8A6]/20 via-[#14B8A6]/40 to-[#0D9488]/90"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl animate-pulse-soft"></div>
          <div className="absolute top-32 left-10 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Logo & Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-4 mb-4 animate-fade-in-up max-w-[450px] mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-xl">
              <img src={logo} alt="شعار SBF" className="w-12 h-12 object-contain" />
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold mb-1">SBF GLOBAL INVEST</h1>
              <p className="text-white/90 text-sm font-semibold">كشف تربات المياه المتقدم</p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Form Section */}
      <div className="flex-1 px-6 -mt-6 relative z-10">
        <div className="max-w-[450px] mx-auto">
          <div className="soft-card p-6 mb-6 animate-scale-in">
            <h2 className="text-xl font-bold text-[#111827] mb-2">مرحباً بعودتك</h2>
            <p className="text-sm text-[#6B7280] font-medium mb-6">سجل دخولك للوصول إلى لوحة التحكم</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-[#111827] mb-2">
                  البريد الإلكتروني
                </label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <Mail className="w-5 h-5 text-[#9CA3AF]" strokeWidth={1.5} />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-soft w-full pr-12"
                    placeholder="demo@sbfglobalinvest.shop"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-bold text-[#111827] mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <Lock className="w-5 h-5 text-[#9CA3AF]" strokeWidth={1.5} />
                  </div>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-soft w-full pr-12"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <button type="button" className="text-sm font-bold text-[#14B8A6] hover:text-[#0D9488] transition-colors" onClick={onForgotPassword}>
                  نسيت كلمة المرور؟
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-teal flex items-center justify-center gap-2 group"
              >
                <span>تسجيل لدخول</span>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" strokeWidth={2} />
              </button>
            </form>

            {/* Sign Up Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-[#6B7280] font-medium">
                ليس لديك حساب؟{' '}
                <button
                  type="button"
                  onClick={onSignUp}
                  className="text-[#14B8A6] font-bold hover:text-[#0D9488] transition-colors"
                >
                  إنشاء حساب جديد
                </button>
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="premium-card p-4 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#F0FDFA] flex items-center justify-center">
                <Droplets className="w-6 h-6 text-[#14B8A6]" strokeWidth={2} />
              </div>
              <h4 className="text-xs font-bold text-[#111827] mb-1">دقة 99%</h4>
              <p className="text-[10px] text-[#6B7280] font-medium">كشف دقيق</p>
            </div>

            <div className="premium-card p-4 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#FEF3C7] flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#F59E0B]" strokeWidth={2} />
              </div>
              <h4 className="text-xs font-bold text-[#111827] mb-1">معتمد</h4>
              <p className="text-[10px] text-[#6B7280] font-medium">معايير ISO</p>
            </div>

            <div className="premium-card p-4 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#E0E7FF] flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#6366F1]" strokeWidth={2} />
              </div>
              <h4 className="text-xs font-bold text-[#111827] mb-1">خدمة 24/7</h4>
              <p className="text-[10px] text-[#6B7280] font-medium">دائماً جاهزون</p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pb-8">
            <p className="text-xs text-[#9CA3AF] font-medium">
              © 2026 SBF GLOBAL INVEST. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}