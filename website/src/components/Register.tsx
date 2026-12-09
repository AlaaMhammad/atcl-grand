import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

export function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }
    // Simulate registration
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5 py-16">
      <div className="max-w-[480px] w-full">
        {/* Logo/Title */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1B4332] mb-2">
            ATCL GRAND
          </h1>
          <p className="text-[#6B7280]">إنشاء حساب جديد</p>
        </div>

        {/* Register Form */}
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            إنشاء حساب
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[#1B4332] font-bold mb-2">
                الاسم الكامل
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                placeholder="أدخل اسمك الكامل"
              />
            </div>

            <div>
              <label className="block text-[#1B4332] font-bold mb-2">
                رقم الهاتف
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                placeholder="05XXXXXXXX"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-[#1B4332] font-bold mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-[#1B4332] font-bold mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                placeholder="••••••••"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-[#1B4332] font-bold mb-2">
                تأكيد كلمة المرور
              </label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                placeholder="••••••••"
                dir="ltr"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#1B4332] text-white py-4 rounded-xl font-bold hover:bg-[#2F5233] transition-colors"
            >
              إنشاء حساب
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#6B7280]">
              لديك حساب بالفعل؟{' '}
              <Link to="/login" className="text-[#1B4332] font-bold hover:underline">
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-[#6B7280] hover:text-[#1B4332] transition-colors"
          >
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
