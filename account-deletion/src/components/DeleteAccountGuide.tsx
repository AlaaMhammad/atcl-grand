import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/51089cccac112723992e4ce0933f2e84ad4482c2.png";
import step2Image from "figma:asset/ab30ece2d202a28a5d35f6ba1ae9ae2aa68c6bbe.png";
import step3Image from "figma:asset/008b0bc2edf4bea66b1e92f1d9f579fa64d45108.png";
import logoImage from "figma:asset/898a441f6f19dfbb5c1d157e1d93a61a3dbba9a8.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على صورة الحساب",
      description: "افتح القائمة الجانبية من أعلى الشاشة، ثم اضغط على \"الحساب\" (الموجود في أسفل القائمة) للوصول إلى صفحة معلومات الحساب الخاصة بك.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الحساب، قم بالتمرير للأسفل حتى نهاية الصفحة، ستجد زر "حذف الحساب" باللون الأحمر أسفل جميع الخيارات. اضغط عليه للمتابعة.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تأكيد بعنوان "تأكيد حذف الحساب". اقرأ التحذير بعناية، ثم اضغط على زر "نعم احذف حسابي" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-slate-800 text-white py-16 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="ATCL GRAND Logo" 
            className="w-56 h-56 mx-auto mb-6 object-contain drop-shadow-2xl bg-white rounded-3xl p-6"
          />
          <h1 className="text-4xl mb-2 font-bold">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">ATCL GRAND</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 border-r-4 border-red-500 p-6 rounded-3xl mb-12 flex gap-4 shadow-md">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-red-800 text-lg mb-2 font-semibold">تحذير هام</h3>
            <p className="text-red-700">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك الشخصية بشكل دائم من ATCL GRAND.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow border-2 border-teal-200">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-teal-600 via-teal-700 to-slate-700 text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0 shadow-lg">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-teal-600" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4 font-bold">{step.title}</h3>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-teal-50 to-cyan-100 rounded-3xl p-4 shadow-inner border-2 border-teal-200">
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-teal-600 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
