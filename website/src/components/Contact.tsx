import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="bg-[#F9FAFB] py-12">
        <div className="max-w-[480px] mx-auto px-5">
          <h1 className="text-4xl font-bold text-[#1B4332] mb-4">
            تواصل معنا
          </h1>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            نحن هنا للإجابة على جميع استفساراتك
          </p>
        </div>
      </div>

      <div className="max-w-[480px] mx-auto px-5 py-10">
        {/* Contact Info */}
        <div className="space-y-4 mb-10">
          <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-6">
            <h3 className="text-lg font-bold text-[#1B4332] mb-2">
              رقم الهاتف
            </h3>
            <a
              href="tel:+966501234567"
              className="text-[#6B7280] text-lg hover:text-[#1B4332] transition-colors"
              dir="ltr"
            >
              +966 50 123 4567
            </a>
          </div>

          <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-6">
            <h3 className="text-lg font-bold text-[#1B4332] mb-2">
              واتساب
            </h3>
            <a
              href="https://wa.me/966501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6B7280] text-lg hover:text-[#1B4332] transition-colors"
              dir="ltr"
            >
              +966 50 123 4567
            </a>
          </div>

          <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-6">
            <h3 className="text-lg font-bold text-[#1B4332] mb-2">
              البريد الإلكتروني
            </h3>
            <a
              href="mailto:info@atclgrand.com"
              className="text-[#6B7280] text-lg hover:text-[#1B4332] transition-colors"
              dir="ltr"
            >
              info@atclgrand.com
            </a>
          </div>

          <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-6">
            <h3 className="text-lg font-bold text-[#1B4332] mb-2">
              الموقع
            </h3>
            <p className="text-[#6B7280] text-lg">
              الرياض، المملكة العربية السعودية
            </p>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-[#F5E6D3] rounded-2xl h-64 mb-10 flex items-center justify-center">
          <p className="text-[#1B4332] font-bold text-lg">خريطة الموقع</p>
        </div>

        {/* Contact Form */}
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            أرسل رسالة
          </h2>

          {submitted ? (
            <div className="bg-[#F5E6D3] rounded-xl p-6 text-center">
              <h3 className="text-xl font-bold text-[#1B4332] mb-2">
                تم إرسال رسالتك بنجاح
              </h3>
              <p className="text-[#6B7280]">
                سنتواصل معك قريباً
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[#1B4332] font-bold mb-2">
                  الاسم
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                  placeholder="أدخل اسمك"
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
                  الرسالة
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none resize-none"
                  placeholder="اكتب رسالتك هنا"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B4332] text-white py-4 rounded-xl font-bold hover:bg-[#2F5233] transition-colors"
              >
                إرسال الرسالة
              </button>
            </form>
          )}
        </div>

        {/* Working Hours */}
        <div className="mt-8 bg-[#F5E6D3] rounded-2xl p-6">
          <h3 className="text-xl font-bold text-[#1B4332] mb-4">
            أوقات العمل
          </h3>
          <div className="space-y-3 text-[#6B7280]">
            <div className="flex justify-between">
              <span>السبت - الخميس</span>
              <span className="font-bold">8:00 ص - 6:00 م</span>
            </div>
            <div className="flex justify-between">
              <span>الجمعة</span>
              <span className="font-bold">مغلق</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
