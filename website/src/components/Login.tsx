import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import logoImage from 'figma:asset/671556b5457e1e77471e6f286c3ffdd92542406a.png';

export function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - set localStorage flag
    localStorage.setItem('isLoggedIn', 'true');
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5 py-16">
      <div className="max-w-[480px] w-full">
        {/* Logo/Title */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <img src={logoImage} alt="ATCL GRAND" className="h-20" />
          </div>
          <h1 className="text-3xl font-bold text-[#1B4332] mb-3">
            تسجيل الدخول
          </h1>
          <p className="text-[#6B7280]">
            مرحباً بك في ATCL GRAND
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#1B4332] font-bold mb-3">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium"
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-[#1B4332] font-bold mb-3">
                كلمة المرور
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium"
                placeholder="••••••••"
                dir="ltr"
              />
            </div>

            <div className="text-left">
              <Link
                to="/forgot-password"
                className="text-[#1B4332] font-bold hover:underline"
              >
                نسيت كلمة المرور؟
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1B4332] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#2F5233] transition-colors"
            >
              تسجيل الدخول
            </button>
          </form>

          {/* Signup Link */}
          <div className="mt-8 pt-6 border-t border-[#E5E7EB] text-center">
            <p className="text-[#6B7280] mb-3">
              ليس لديك حساب؟
            </p>
            <Link
              to="/signup"
              className="inline-block bg-white border-2 border-[#1B4332] text-[#1B4332] py-3 px-8 rounded-xl font-bold hover:bg-[#F9FAFB] transition-colors"
            >
              إنشاء حساب جديد
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-[#6B7280] hover:text-[#1B4332] transition-colors"
          >
            العودة للموقع
          </Link>
        </div>
      </div>
    </div>
  );
}