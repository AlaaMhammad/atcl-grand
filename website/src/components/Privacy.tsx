import { ChevronRight, Shield, Lock, Eye, FileCheck } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
            سياسة الخصوصية
          </h1>
          <p className="text-[#6B7280] text-base font-medium">
            كيف نحمي بياناتك
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-6">
        <div className="premium-card p-6 mb-6 animate-fade-in-up">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-[#111827] mb-3">
              التزامنا بخصوصيتك
            </h2>
            <p className="text-sm text-[#6B7280] leading-relaxed font-medium">
              في SBF GLOBAL INVEST، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <h3 className="text-sm font-bold text-[#111827] mb-3">المعلومات التي نجمعها</h3>
              <div className="text-xs text-[#6B7280] space-y-2 font-medium leading-relaxed">
                <p>نقوم بجمع المعلومات التالية:</p>
                <ul className="space-y-2 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات العقار: نوع المبنى، العنوان، تفاصيل المنطقة المراد فحصها</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الحجز: نوع الخدمة، التاريخ والوقت المفضل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الاستخدام: كيفية استخدامك للتطبيق والخدمات</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#E5E7EB] to-transparent"></div>

            {/* Section 2 */}
            <div>
              <h3 className="text-sm font-bold text-[#111827] mb-3">كيف نستخدم معلوماتك</h3>
              <div className="text-xs text-[#6B7280] space-y-2 font-medium leading-relaxed">
                <p>نستخدم معلوماتك للأغراض التالية:</p>
                <ul className="space-y-2 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقديم خدمات كشف التسربات المطلوبة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إدارة وتأكيد المواعيد والخدمات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواصل معك بخصوص الخدمة والتقارير</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تحسين جودة خدماتنا وتطوير التطبيق</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إرسال إشعارات ومعلومات مهمة</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#E5E7EB] to-transparent"></div>

            {/* Section 3 */}
            <div>
              <h3 className="text-sm font-bold text-[#111827] mb-3">حماية معلوماتك</h3>
              <div className="text-xs text-[#6B7280] space-y-2 font-medium leading-relaxed">
                <p>نتخذ تدابير أمنية صارمة لحماية بياناتك:</p>
                <ul className="space-y-2 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تشفير SSL/TLS لجميع البيانات أثناء النقل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تخزين آمن للبيانات على خوادم محمية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول المحدود للبيانات للموظفين المصرح لهم فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مراجعة وتحديث إجراءات الأمان بشكل منتظم</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جدران نارية متقدمة وأنظمة حماية من الاختراق</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#E5E7EB] to-transparent"></div>

            {/* Section 4 */}
            <div>
              <h3 className="text-sm font-bold text-[#111827] mb-3">حقوقك</h3>
              <div className="text-xs text-[#6B7280] space-y-2 font-medium leading-relaxed">
                <p>لديك الحق في:</p>
                <ul className="space-y-2 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول إلى بياناتك الشخصية في أي وقت</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصحيح أو تحديث معلوماتك الخاصة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب حذف حسابك وبياناتك بالكامل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاعتراض على معالجة بياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب نسخة من بياناتك بصيغة قابلة للقراءة</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#E5E7EB] to-transparent"></div>

            {/* Section 5 */}
            <div>
              <h3 className="text-sm font-bold text-[#111827] mb-3">مشاركة المعلومات</h3>
              <div className="text-xs text-[#6B7280] space-y-2 font-medium leading-relaxed">
                <p>نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:</p>
                <ul className="space-y-2 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مع موافقتك الصريحة والمسبقة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لتلبية متطلبات قانونية أو أوامر قضائية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#14B8A6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لحماية حقوقنا وممتلكاتنا وسلامة عملائنا</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="soft-card p-4 text-center animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#14B8A6]" strokeWidth={2} />
            </div>
            <h4 className="text-xs font-bold text-[#111827] mb-1">حماية متقدمة</h4>
            <p className="text-[10px] text-[#6B7280] font-medium">تشفير SSL</p>
          </div>

          <div className="soft-card p-4 text-center animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-[#F59E0B]" strokeWidth={2} />
            </div>
            <h4 className="text-xs font-bold text-[#111827] mb-1">خصوصية تامة</h4>
            <p className="text-[10px] text-[#6B7280] font-medium">بيانات آمنة</p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="soft-card p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <h3 className="text-sm font-bold text-[#111827] mb-3">اتصل بنا</h3>
          <p className="text-xs text-[#6B7280] leading-relaxed mb-3 font-medium">
            إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
          </p>
          <div className="space-y-2 text-xs text-[#6B7280] font-medium">
            <p dir="ltr">info@sbfglobalinvest.shop</p>
            <p dir="ltr">https://sbfglobalinvest.shop</p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-[#9CA3AF] font-medium">آخر تحديث: 14 مارس 2026</p>
        </div>
      </div>
    </div>
  );
}