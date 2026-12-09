import { useState } from 'react';
import { useNavigate } from 'react-router';

export function Order() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    service: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate('/profile');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-5">
        <div className="max-w-[480px] w-full text-center">
          <div className="bg-[#F5E6D3] rounded-2xl p-8">
            <div className="w-20 h-20 bg-[#1B4332] rounded-full mx-auto mb-6 flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-[#1B4332] mb-3">
              تم إرسال طلبك بنجاح
            </h2>
            <p className="text-[#6B7280] leading-relaxed">
              سنتواصل معك قريباً لتأكيد موعد الخدمة
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="bg-[#F9FAFB] py-12">
        <div className="max-w-[480px] mx-auto px-5">
          <h1 className="text-4xl font-bold text-[#1B4332] mb-4">
            طلب خدمة
          </h1>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-[480px] mx-auto px-5 py-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-[#1B4332] font-bold mb-3">
              الاسم الكامل
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium"
              placeholder="أدخل اسمك الكامل"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-[#1B4332] font-bold mb-3">
              رقم الهاتف
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium"
              placeholder="05XXXXXXXX"
              dir="ltr"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-[#1B4332] font-bold mb-3">
              الموقع
            </label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium"
              placeholder="المدينة والحي"
            />
          </div>

          {/* Service Type */}
          <div>
            <label className="block text-[#1B4332] font-bold mb-3">
              نوع الخدمة
            </label>
            <select
              required
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium"
            >
              <option value="">اختر نوع الخدمة</option>
              <option value="installation">تركيب أرضيات PVC</option>
              <option value="maintenance">صيانة الأرضيات</option>
              <option value="consultation">استشارة واختيار التصميم</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[#1B4332] font-bold mb-3">
              ملاحظات إضافية
            </label>
            <textarea
              rows={4}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none text-[#1B4332] font-medium resize-none"
              placeholder="أي تفاصيل إضافية تود إضافتها"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#1B4332] text-white py-5 rounded-xl font-bold text-lg hover:bg-[#2F5233] transition-colors"
          >
            إرسال الطلب
          </button>
        </form>

        {/* Info Box */}
        <div className="mt-8 bg-[#F5E6D3] rounded-2xl p-6">
          <h3 className="text-lg font-bold text-[#1B4332] mb-3">
            ماذا يحدث بعد إرسال الطلب؟
          </h3>
          <div className="space-y-3 text-[#6B7280]">
            <p className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[#1B4332] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</span>
              <span>سنتواصل معك خلال 24 ساعة</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[#1B4332] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</span>
              <span>نحدد موعد الزيارة والمعاينة</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[#1B4332] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</span>
              <span>نقدم عرض سعر مفصل</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[#1B4332] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">4</span>
              <span>نبدأ العمل فور الموافقة</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
