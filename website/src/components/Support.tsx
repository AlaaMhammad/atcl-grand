import { useState } from 'react';

export function Support() {
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const faqs = [
    {
      question: 'كيف يمكنني حجز خدمة تركيب أرضيات PVC؟',
      answer: 'يمكنك حجز الخدمة من خلال التطبيق عبر الضغط على "طلب خدمة" واختيار نوع الخدمة المطلوبة وملء النموذج. سيتواصل معك فريقنا خلال 24 ساعة لتأكيد الموعد.',
    },
    {
      question: 'ما هي مدة الضمان على التركيب؟',
      answer: 'نقدم ضمان على جودة التركيب لمدة سنتين من تاريخ إنجاز العمل. الضمان يشمل أي عيوب في التركيب أو المواد المستخدمة.',
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل الحجز؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد دون أي رسوم. للإلغاء بعد ذلك قد تطبق رسوم إلغاء.',
    },
    {
      question: 'كيف يتم تحديد السعر النهائي؟',
      answer: 'يتم تقديم عرض سعر أولي بناءً على المعلومات المقدمة. بعد المعاينة الميدانية، نقدم عرض سعر نهائي شامل يتضمن جميع التفاصيل والتكاليف.',
    },
    {
      question: 'متى يتم الدفع؟',
      answer: 'الدفع يتم بعد إنجاز الخدمة بالكامل وفحصها والتأكد من رضاك عن جودة العمل.',
    },
    {
      question: 'هل تقدمون خدمات الصيانة الدورية؟',
      answer: 'نعم، نقدم خدمات صيانة دورية للأرضيات تشمل التنظيف والتلميع وإصلاح أي أضرار بسيطة.',
    },
    {
      question: 'في أي مناطق تقدمون خدماتكم؟',
      answer: 'نقدم خدماتنا في جميع أنحاء المملكة العربية السعودية. تواصل معنا لتأكيد توفر الخدمة في منطقتك.',
    },
    {
      question: 'كم تستغرق عملية التركيب؟',
      answer: 'تعتمد مدة التركيب على حجم المساحة وحالة الأرضية. عادة يستغرق تركيب غرفة متوسطة من يوم إلى يومين عمل.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="bg-[#1B4332] py-12">
        <div className="max-w-[480px] mx-auto px-5">
          <h1 className="text-3xl font-bold text-white mb-2">
            المساعدة والدعم
          </h1>
          <p className="text-[#F5E6D3]">
            نحن هنا لمساعدتك في أي وقت
          </p>
        </div>
      </div>

      <div className="max-w-[480px] mx-auto px-5 py-10">
        {/* Quick Contact */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <a
            href="tel:+966501234567"
            className="bg-[#F5E6D3] rounded-xl p-5 text-center hover:bg-[#E8D4BA] transition-colors"
          >
            <h3 className="text-lg font-bold text-[#1B4332] mb-2">
              اتصل بنا
            </h3>
            <p className="text-sm text-[#6B7280]" dir="ltr">
              +966 50 123 4567
            </p>
          </a>

          <a
            href="https://wa.me/966501234567"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F5E6D3] rounded-xl p-5 text-center hover:bg-[#E8D4BA] transition-colors"
          >
            <h3 className="text-lg font-bold text-[#1B4332] mb-2">
              واتساب
            </h3>
            <p className="text-sm text-[#6B7280]" dir="ltr">
              +966 50 123 4567
            </p>
          </a>
        </div>

        {/* FAQs */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            الأسئلة الشائعة
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border-2 border-[#E5E7EB] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setSelectedFaq(selectedFaq === index ? null : index)}
                  className="w-full px-5 py-4 text-right hover:bg-[#F9FAFB] transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[#1B4332] font-bold text-right">
                      {faq.question}
                    </h3>
                    <span className="text-[#1B4332] text-xl flex-shrink-0">
                      {selectedFaq === index ? '−' : '+'}
                    </span>
                  </div>
                </button>
                {selectedFaq === index && (
                  <div className="px-5 pb-4 pt-2">
                    <p className="text-[#6B7280] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            أرسل استفسارك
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
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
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
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-[#1B4332] font-bold mb-2">
                  الموضوع
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                  placeholder="موضوع الاستفسار"
                />
              </div>

              <div>
                <label className="block text-[#1B4332] font-bold mb-2">
                  الرسالة
                </label>
                <textarea
                  rows={5}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none resize-none"
                  placeholder="اكتب استفسارك هنا"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B4332] text-white py-4 rounded-xl font-bold hover:bg-[#2F5233] transition-colors"
              >
                إرسال الاستفسار
              </button>
            </form>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-[#F5E6D3] rounded-2xl p-6">
          <h3 className="text-xl font-bold text-[#1B4332] mb-4">
            معلومات إضافية
          </h3>
          <div className="space-y-3 text-[#6B7280]">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">
                <span className="font-bold text-[#1B4332]">ساعات العمل:</span> السبت - الخميس من 8:00 ص إلى 6:00 م
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">
                <span className="font-bold text-[#1B4332]">البريد الإلكتروني:</span> <span dir="ltr">info@atclgrand.com</span>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">
                <span className="font-bold text-[#1B4332]">وقت الرد:</span> نرد على جميع الاستفسارات خلال 24 ساعة
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
