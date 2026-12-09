import { useState } from 'react';
import { Link } from 'react-router';
import logoImage from 'figma:asset/671556b5457e1e77471e6f286c3ffdd92542406a.png';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-5">
        <div className="max-w-[480px] w-full text-center">
          <div className="bg-[#F5E6D3] rounded-2xl p-8 mb-6">
            <div className="flex justify-center mb-6">
              <img src={logoImage} alt="ATCL GRAND" className="h-16" />
            </div>
            <div className="w-20 h-20 bg-[#1B4332] rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#1B4332] mb-3">
              تم إرسال الرابط
            </h2>
            <p className="text-[#6B7280] leading-relaxed mb-6">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني
            </p>
            <Link
              to="/login"
              className="inline-block bg-[#1B4332] text-white py-3 px-8 rounded-xl font-bold hover:bg-[#2F5233] transition-colors"
            >
              العودة لتسجيل الدخول
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5 py-16">
      <div className="max-w-[480px] w-full">
        {/* Logo/Title */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <img src={logoImage} alt="ATCL GRAND" className="h-20" />
          </div>
          <h1 className="text-3xl font-bold text-[#1B4332] mb-3">
            نسيت كلمة المرور
          </h1>
          <p className="text-[#6B7280] leading-relaxed">
            أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور
          </p>
        </div>

        {/* Form */}
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#1B4332] font-bold mb-3">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium"
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#1B4332] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#2F5233] transition-colors"
            >
              إرسال رابط إعادة التعيين
            </button>
          </form>

          {/* Back to Login */}
          <div className="mt-8 pt-6 border-t border-[#E5E7EB] text-center">
            <Link
              to="/login"
              className="text-[#1B4332] font-bold hover:underline"
            >
              العودة لتسجيل الدخول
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