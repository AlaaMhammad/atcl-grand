import { ChevronRight, Phone, Mail, Globe, Clock, MessageCircle, Droplets } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز خدمة فحص التسربات؟',
      answer: 'يمكنك حجز الخدمة بسهولة عن طريق اختيار نوع الفحص من الصفحة الرئيسية، ثم تعبئة معلومات الحجز واختيار الموعد المناسب. سيتم تأكيد الموعد فوراً وإرسال رسالة تأكيد.'
    },
    {
      question: 'ما هي مدة الفحص؟',
      answer: 'تعتمد المدة على نوع الفحص. فحص الحمامات والمطابخ يستغرق 30-45 دقيقة، الأسطح والخزانات 45-60 دقيقة، بينما الفحص الشامل قد يستغرق 2-3 ساعات لضمان فحص جميع المناطق بدقة.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل الدفع نقداً أو بالبطاقة عند انتهاء الخدمة. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة. يمكنك أيضاً الدفع بالتحويل البنكي للمشاريع الكبيرة.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل الموعد؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الموعد قبل 24 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'ما هي الأجهزة المستخدمة في الكشف؟',
      answer: 'نستخدم أحدث أجهزة الكشف بالموجات فوق الصوتية، كاميرات التصوير الحراري، وأجهزة قياس الرطوبة الإلكترونية المتطورة لضمان دقة الكشف بنسبة 99%.'
    },
    {
      question: 'هل تقدمون خدمة الإصلاح؟',
      answer: 'نحن متخصصون في الكشف والتشخيص الدقيق. بعد الفحص، نقدم تقريراً مفصلاً بالمشاكل المكتشفة والحلول الموصى بها، ويمكننا ترشيح فنيين محترفين للإصلاح.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-32" dir="rtl">
      {/* Header */}
      <div className="px-5 pt-8 pb-6 bg-white border-b border-[#E5E7EB]">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-[#14B8A6] hover:text-[#0D9488] transition-colors"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2} />
          <span className="text-sm font-bold">رجوع</span>
        </button>

        <div className="animate-fade-in-up">
          <h1 className="text-3xl font-bold text-[#111827] mb-2" style={{ letterSpacing: '-0.02em' }}>
            المساعدة والدعم
          </h1>
          <p className="text-[#6B7280] text-base font-medium">
            نحن هنا لخدمتك على مدار الساعة
          </p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="px-5 pt-6">
        <div className="premium-card p-6 mb-6 animate-fade-in-up">
          <h2 className="text-lg font-bold text-[#111827] mb-4">
            تواصل معنا
          </h2>

          <div className="space-y-3">
            <a
              href="tel:+966501234567"
              className="flex items-center gap-4 p-4 rounded-2xl soft-card hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#14B8A6]/20 transition-colors">
                <Phone className="w-5 h-5 text-[#14B8A6]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-[#6B7280] font-medium mb-1">اتصل بنا</p>
                <p className="text-sm text-[#111827] font-bold" dir="ltr">+966 50 123 4567</p>
              </div>
            </a>

            <a
              href="mailto:info@sbfglobalinvest.shop"
              className="flex items-center gap-4 p-4 rounded-2xl soft-card hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#F59E0B]/20 transition-colors">
                <Mail className="w-5 h-5 text-[#F59E0B]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-[#6B7280] font-medium mb-1">البريد الإلكتروني</p>
                <p className="text-sm text-[#111827] font-bold" dir="ltr">info@sbfglobalinvest.shop</p>
              </div>
            </a>

            <a
              href="https://sbfglobalinvest.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl soft-card hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#6366F1]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#6366F1]/20 transition-colors">
                <Globe className="w-5 h-5 text-[#6366F1]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-[#6B7280] font-medium mb-1">الموقع الإلكتروني</p>
                <p className="text-sm text-[#111827] font-bold" dir="ltr">sbfglobalinvest.shop</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-[#14B8A6]/10 to-[#0D9488]/5">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Clock className="w-5 h-5 text-[#14B8A6]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-[#6B7280] font-medium mb-1">ساعات العمل</p>
                <p className="text-sm text-[#111827] font-bold">24/7 - على مدار الساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="premium-card p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          <h2 className="text-lg font-bold text-[#111827] mb-4">
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="soft-card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#F0FDFA] transition-colors"
                >
                  <span className="text-right text-sm text-[#111827] font-bold flex-1">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#14B8A6] transform transition-transform flex-shrink-0 mr-3 ${
                      openFaq === index ? 'rotate-90' : ''
                    }`}
                    strokeWidth={2}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-4 pb-4 text-xs text-[#6B7280] leading-relaxed font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="soft-card p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#0D9488] flex items-center justify-center flex-shrink-0 shadow-lg">
              <Droplets className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#111827] mb-1">SBF GLOBAL INVEST</h3>
              <p className="text-xs text-[#6B7280] font-medium">كشف تسربات المياه المتقدم</p>
            </div>
          </div>
          <p className="text-xs text-[#6B7280] leading-relaxed mb-4 font-medium">
            نحن متخصصون في تقديم خدمات كشف تسربات المياه باستخدام أحدث التقنيات والأجهزة المتطورة. فريقنا من الخبراء المعتمدين جاهز لخدمتك.
          </p>
          <ul className="space-y-2 text-xs text-[#6B7280] font-medium">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>أجهزة كشف بالموجات فوق الصوتية عالية الدقة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>فنيون متخصصون ومعتمدون بخبرة واسعة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>أسعار تنافسية وشفافة بدون رسوم خفية</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>تقارير مفصلة مع توصيات الحلول</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}