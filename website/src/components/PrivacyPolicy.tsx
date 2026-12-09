export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="bg-[#1B4332] py-12">
        <div className="max-w-[480px] mx-auto px-5">
          <h1 className="text-3xl font-bold text-white mb-2">
            سياسة الخصوصية
          </h1>
          <p className="text-[#F5E6D3]">
            آخر تحديث: 25 مارس 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[480px] mx-auto px-5 py-10">
        <div className="space-y-8">
          {/* Introduction */}
          <div>
            <p className="text-[#6B7280] leading-relaxed">
              في ATCL GRAND، نحن ملتزمون بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك الشخصية.
            </p>
          </div>

          {/* Section 1 */}
          <div>
            <h2 className="text-2xl font-bold text-[#1B4332] mb-4">
              المعلومات التي نجمعها
            </h2>
            <div className="space-y-4">
              <div className="bg-[#F9FAFB] rounded-xl p-5">
                <h3 className="text-lg font-bold text-[#1B4332] mb-3">
                  المعلومات الشخصية
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  نجمع المعلومات التي تقدمها لنا مباشرة مثل الاسم والبريد الإلكتروني ورقم الهاتف وعنوان الموقع عند إنشاء حساب أو طلب خدمة.
                </p>
              </div>

              <div className="bg-[#F9FAFB] rounded-xl p-5">
                <h3 className="text-lg font-bold text-[#1B4332] mb-3">
                  معلومات الاستخدام
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  نجمع معلومات حول كيفية استخدامك للتطبيق، بما في ذلك الخدمات المطلوبة وتاريخ الطلبات وتفاعلاتك مع التطبيق.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-2xl font-bold text-[#1B4332] mb-4">
              كيفية استخدام المعلومات
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  تقديم وتحسين خدماتنا
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  التواصل معك بشأن طلباتك وخدماتنا
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  تخصيص تجربتك في التطبيق
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  إرسال إشعارات حول العروض والتحديثات
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-2xl font-bold text-[#1B4332] mb-4">
              حماية المعلومات
            </h2>
            <p className="text-[#6B7280] leading-relaxed mb-4">
              نتخذ إجراءات أمنية معقولة لحماية معلوماتك من الوصول غير المصرح به أو الاستخدام أو الكشف أو التعديل أو الإتلاف.
            </p>
            <div className="bg-[#F5E6D3] rounded-xl p-5">
              <p className="text-[#1B4332] font-medium">
                نستخدم التشفير وبروتوكولات الأمان المتقدمة لحماية بياناتك.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-2xl font-bold text-[#1B4332] mb-4">
              مشاركة المعلومات
            </h2>
            <p className="text-[#6B7280] leading-relaxed">
              لا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التالية:
            </p>
            <div className="space-y-3 mt-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  عند الضرورة لتقديم الخدمات المطلوبة
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  عند الحصول على موافقتك الصريحة
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  عندما يتطلب القانون ذلك
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-2xl font-bold text-[#1B4332] mb-4">
              حقوقك
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  الوصول إلى معلوماتك الشخصية وتحديثها
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  طلب حذف معلوماتك
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  إلغاء الاشتراك في الرسائل التسويقية
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#6B7280] leading-relaxed">
                  الاعتراض على معالجة معلوماتك
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-[#1B4332] rounded-2xl p-6 text-center">
            <h3 className="text-xl font-bold text-white mb-3">
              هل لديك أسئلة؟
            </h3>
            <p className="text-[#F5E6D3] mb-4">
              إذا كانت لديك أي استفسارات حول سياسة الخصوصية، يرجى التواصل معنا
            </p>
            <a
              href="mailto:info@atclgrand.com"
              className="inline-block text-[#F5E6D3] font-bold hover:text-white transition-colors"
              dir="ltr"
            >
              info@atclgrand.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
