import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, ChevronLeft, Shield, Droplets } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImage from 'figma:asset/cee4367e9d1c20ecf0fd4c768cd8f7d838c2b713.png';
import logo from 'figma:asset/896f496789831c2be8aadd4bf2b78dc70b740b12.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }

    if (!agreedToTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: profileImage
    };

    onSignUp(newUser);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]" dir="rtl">
      {/* Hero Image Section */}
      <div className="relative h-[320px] overflow-hidden">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1681812490689-2bb9ab7ca660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bHRyYXNvbmljJTIwbGVhayUyMGRldGVjdGlvbiUyMGVxdWlwbWVudCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzM0OTYwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="أجهزة كشف التسربات الاحترافية"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/90 via-[#0D9488]/85 to-[#0F766E]/90"></div>
        
        {/* Back Button */}
        <div className="absolute top-8 right-5 z-10">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors backdrop-blur-sm bg-white/10 px-4 py-2 rounded-full"
            style={{ boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)' }}
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2} />
            <span className="text-sm font-bold">رجوع</span>
          </button>
        </div>

        {/* Logo & Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-4 mb-4 animate-fade-in-up">
            <div className="w-16 h-16 rounded-2xl bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-xl">
              <img src={logo} alt="شعار SBF" className="w-12 h-12 object-contain" />
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold mb-1" style={{ letterSpacing: '-0.02em' }}>
                إنشاء حساب جديد
              </h1>
              <p className="text-white/90 text-sm font-medium">
                انضم إلى SBF GLOBAL INVEST
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sign Up Form */}
      <div className="px-5 -mt-12 pb-8">
        <div className="max-w-[440px] mx-auto">
          <div className="premium-card p-6 mb-6 animate-scale-in">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#111827]">الاسم الكامل</label>
                <div className="relative">
                  <UserIcon className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-12 pr-12 pl-4 text-sm text-[#111827] font-medium rounded-2xl border-2 border-[#E5E7EB] bg-white/50 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all"
                    placeholder="أدخل اسمك الكامل"
                    required
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#111827]">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-12 pr-12 pl-4 text-sm text-[#111827] font-medium rounded-2xl border-2 border-[#E5E7EB] bg-white/50 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all"
                    placeholder="example@email.com"
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#111827]">كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full h-12 pr-12 pl-12 text-sm text-[#111827] font-medium rounded-2xl border-2 border-[#E5E7EB] bg-white/50 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all"
                    placeholder="••••••••"
                    dir="ltr"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] hover:text-[#14B8A6] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" strokeWidth={1.5} /> : <Eye className="w-5 h-5" strokeWidth={1.5} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#111827]">تأكيد كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full h-12 pr-12 pl-4 text-sm text-[#111827] font-medium rounded-2xl border-2 border-[#E5E7EB] bg-white/50 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all"
                    placeholder="••••••••"
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="soft-card p-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-[#14B8A6] text-[#14B8A6] focus:ring-[#14B8A6]"
                  />
                  <label htmlFor="terms" className="text-xs text-[#6B7280] cursor-pointer font-medium leading-relaxed">
                    أوافق على{' '}
                    <button type="button" onClick={onTerms} className="text-[#14B8A6] font-bold hover:underline">
                      الشروط والأحكام
                    </button>
                    {' '}و{' '}
                    <button type="button" onClick={onPrivacy} className="text-[#14B8A6] font-bold hover:underline">
                      سياسة الخصوصية
                    </button>
                  </label>
                </div>
              </div>

              {/* Sign Up Button */}
              <button
                type="submit"
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white font-bold text-base hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group"
                style={{ boxShadow: '0 8px 24px rgba(20, 184, 166, 0.35)' }}
              >
                <span>إنشاء الحساب</span>
                <ChevronLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" strokeWidth={2} />
              </button>
            </form>
          </div>

          {/* Security Note */}
          <div className="soft-card p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#14B8A6]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#111827] mb-1">حماية بياناتك</h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  جميع معلوماتك محمية بأعلى معايير الأمان والتشفير
                </p>
              </div>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-[#6B7280] text-sm font-medium">
              لديك حساب بالفعل؟{' '}
              <button
                onClick={onBack}
                className="text-[#14B8A6] font-bold hover:text-[#0D9488] transition-colors"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}