export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <div className="bg-[#1B4332] py-12">
        <div className="max-w-4xl mx-auto px-5">
          <h1 className="text-4xl font-bold text-white mb-3">
            سياسة الخصوصية
          </h1>
          <p className="text-[#F5E6D3] text-lg">
            آخر تحديث: 28 مارس 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 py-12">
        <div className="space-y-10">
          {/* Introduction */}
          <div>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              في ATCL GRAND، نحن ملتزمون بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك الشخصية عند استخدام تطبيقنا وخدماتنا.
            </p>
          </div>

          {/* Section 1 */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">
              المعلومات التي نجمعها
            </h2>
            <div className="space-y-5">
              <div className="bg-[#F9FAFB] rounded-2xl p-6 border-r-4 border-[#1B4332]">
                <h3 className="text-xl font-bold text-[#1B4332] mb-3">
                  المعلومات الشخصية
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  نجمع المعلومات التي تقدمها لنا مباشرة مثل الاسم والبريد الإلكتروني ورقم الهاتف وعنوان الموقع عند إنشاء حساب أو طلب خدمة. هذه المعلومات ضرورية لتقديم خدماتنا بشكل فعال وللتواصل معك بشأن طلباتك.
                </p>
              </div>

              <div className="bg-[#F9FAFB] rounded-2xl p-6 border-r-4 border-[#2F5233]">
                <h3 className="text-xl font-bold text-[#1B4332] mb-3">
                  معلومات الاستخدام
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  نجمع معلومات حول كيفية استخدامك للتطبيق، بما في ذلك الخدمات المطلوبة وتاريخ الطلبات وتفاعلاتك مع التطبيق. تساعدنا هذه المعلومات على تحسين خدماتنا وتوفير تجربة أفضل لك.
                </p>
              </div>

              <div className="bg-[#F9FAFB] rounded-2xl p-6 border-r-4 border-[#6B7280]">
                <h3 className="text-xl font-bold text-[#1B4332] mb-3">
                  معلومات الجهاز
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  قد نجمع معلومات عن الجهاز الذي تستخدمه للوصول إلى تطبيقنا، بما في ذلك نوع الجهاز ونظام التشغيل والمتصفح وعنوان IP. تساعدنا هذه المعلومات على تحسين توافق التطبيق وأدائه.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">
              كيفية استخدام المعلومات
            </h2>
            <p className="text-[#6B7280] leading-relaxed mb-5">
              نستخدم المعلومات التي نجمعها للأغراض التالية:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:border-[#1B4332] transition-colors">
                <div className="w-8 h-8 bg-[#1B4332] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">تقديم وتحسين خدماتنا</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    معالجة طلباتك وتقديم الخدمات المطلوبة وتحسين جودة خدماتنا باستمرار
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:border-[#1B4332] transition-colors">
                <div className="w-8 h-8 bg-[#1B4332] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">التواصل معك</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    إرسال تحديثات عن طلباتك، الرد على استفساراتك، وإرسال إشعارات مهمة
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:border-[#1B4332] transition-colors">
                <div className="w-8 h-8 bg-[#1B4332] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">تخصيص تجربتك</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    تقديم محتوى وتوصيات مخصصة بناءً على تفضيلاتك واستخدامك للتطبيق
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:border-[#1B4332] transition-colors">
                <div className="w-8 h-8 bg-[#1B4332] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">التسويق والعروض</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    إرسال معلومات عن عروضنا الخاصة والتحديثات (يمكنك إلغاء الاشتراك في أي وقت)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:border-[#1B4332] transition-colors">
                <div className="w-8 h-8 bg-[#1B4332] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">5</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">الأمان والامتثال</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    حماية التطبيق من الاحتيال وضمان الامتثال للقوانين واللوائح المعمول بها
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">
              حماية المعلومات
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-6">
              نتخذ إجراءات أمنية معقولة ومناسبة لحماية معلوماتك من الوصول غير المصرح به أو الاستخدام أو الكشف أو التعديل أو الإتلاف.
            </p>
            <div className="bg-gradient-to-br from-[#1B4332] to-[#2F5233] rounded-2xl p-8 text-white">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">إجراءات الأمان المتبعة</h3>
                  <ul className="space-y-2 text-[#F5E6D3]">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>تشفير البيانات باستخدام بروتوكولات SSL/TLS</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>تخزين آمن للبيانات في خوادم محمية</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>مراقبة مستمرة للأنظمة للكشف عن أي نشاط مشبوه</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>تحديثات أمنية منتظمة وفحوصات دورية</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>تقييد الوصول للمعلومات على الموظفين المصرح لهم فقط</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">
              مشاركة المعلومات
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-6">
              نحترم خصوصيتك ولا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التالية:
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-[#F5E6D3] rounded-xl p-6">
                <h4 className="font-bold text-[#1B4332] mb-3 text-lg">مقدمو الخدمات</h4>
                <p className="text-[#6B7280] leading-relaxed">
                  قد نشارك معلوماتك مع مقدمي خدمات موثوقين يساعدوننا في تشغيل التطبيق وتقديم الخدمات (مثل شركات الدفع والشحن)
                </p>
              </div>

              <div className="bg-[#F5E6D3] rounded-xl p-6">
                <h4 className="font-bold text-[#1B4332] mb-3 text-lg">متطلبات قانونية</h4>
                <p className="text-[#6B7280] leading-relaxed">
                  عندما يتطلب القانون ذلك أو للاستجابة لطلبات قانونية من السلطات المختصة
                </p>
              </div>

              <div className="bg-[#F5E6D3] rounded-xl p-6">
                <h4 className="font-bold text-[#1B4332] mb-3 text-lg">موافقتك</h4>
                <p className="text-[#6B7280] leading-relaxed">
                  عند الحصول على موافقتك الصريحة على مشاركة معلوماتك لأغراض محددة
                </p>
              </div>

              <div className="bg-[#F5E6D3] rounded-xl p-6">
                <h4 className="font-bold text-[#1B4332] mb-3 text-lg">نقل الملكية</h4>
                <p className="text-[#6B7280] leading-relaxed">
                  في حالة اندماج أو استحواذ أو بيع أصول الشركة، قد يتم نقل معلوماتك للجهة المالكة الجديدة
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">
              حقوقك
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-6">
              لديك الحقوق التالية فيما يتعلق بمعلوماتك الشخصية:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 bg-white border-2 border-[#E5E7EB] rounded-xl">
                <div className="w-10 h-10 bg-[#1B4332] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">الوصول والاطلاع</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    الحق في الوصول إلى معلوماتك الشخصية ومعرفة كيفية استخدامها
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white border-2 border-[#E5E7EB] rounded-xl">
                <div className="w-10 h-10 bg-[#1B4332] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">التصحيح والتحديث</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    الحق في تصحيح أو تحديث معلوماتك إذا كانت غير دقيقة أو قديمة
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white border-2 border-[#E5E7EB] rounded-xl">
                <div className="w-10 h-10 bg-[#1B4332] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">الحذف</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    الحق في طلب حذف معلوماتك الشخصية في ظروف معينة
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white border-2 border-[#E5E7EB] rounded-xl">
                <div className="w-10 h-10 bg-[#1B4332] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">إلغاء الاشتراك</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    الحق في إلغاء الاشتراك في الرسائل التسويقية في أي وقت
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white border-2 border-[#E5E7EB] rounded-xl">
                <div className="w-10 h-10 bg-[#1B4332] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">نقل البيانات</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    الحق في الحصول على نسخة من معلوماتك بصيغة قابلة للقراءة آلياً
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white border-2 border-[#E5E7EB] rounded-xl">
                <div className="w-10 h-10 bg-[#1B4332] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2">الاعتراض</h4>
                  <p className="text-[#6B7280] leading-relaxed">
                    الحق في الاعتراض على معالجة معلوماتك لأغراض معينة
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 6 - Cookies */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">
              ملفات تعريف الارتباط (Cookies)
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-6">
              نستخدم ملفات تعريف الارتباط وتقنيات مماثلة لتحسين تجربتك في استخدام التطبيق وتوفير محتوى مخصص.
            </p>
            <div className="bg-[#F9FAFB] rounded-2xl p-6">
              <h4 className="font-bold text-[#1B4332] mb-4 text-lg">أنواع ملفات تعريف الارتباط المستخدمة:</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#1B4332] font-bold">•</span>
                  <span className="text-[#6B7280]"><strong>ملفات ضرورية:</strong> لتشغيل وظائف التطبيق الأساسية</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#1B4332] font-bold">•</span>
                  <span className="text-[#6B7280]"><strong>ملفات تحليلية:</strong> لفهم كيفية استخدام التطبيق وتحسينه</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#1B4332] font-bold">•</span>
                  <span className="text-[#6B7280]"><strong>ملفات تفضيلات:</strong> لحفظ إعداداتك وتفضيلاتك</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Section 7 - Changes */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">
              التعديلات على السياسة
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإعلامك بأي تغييرات جوهرية عن طريق نشر السياسة الجديدة على هذه الصفحة وتحديث تاريخ "آخر تحديث" أعلاه. ننصحك بمراجعة هذه السياسة بشكل دوري للاطلاع على أي تحديثات.
            </p>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-br from-[#1B4332] via-[#2F5233] to-[#1B4332] rounded-3xl p-10 text-center shadow-2xl">
            <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              هل لديك أسئلة؟
            </h3>
            <p className="text-[#F5E6D3] text-lg mb-6 leading-relaxed max-w-2xl mx-auto">
              إذا كانت لديك أي استفسارات حول سياسة الخصوصية هذه أو ترغب في ممارسة حقوقك، يرجى عدم التردد في التواصل معنا
            </p>
            <div className="space-y-3">
              <a
                href="mailto:privacy@atclgrand.com"
                className="inline-block bg-white text-[#1B4332] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F5E6D3] transition-colors"
                dir="ltr"
              >
                privacy@atclgrand.com
              </a>
              <p className="text-[#F5E6D3] text-sm">
                نرد على جميع الاستفسارات خلال 48 ساعة عمل
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#F9FAFB] py-8 border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <p className="text-[#6B7280] text-sm">
            © 2026 ATCL GRAND. جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </div>
  );
}
