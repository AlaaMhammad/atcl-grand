import { Link, useParams } from 'react-router';

export function ServiceDetails() {
  const { id } = useParams();

  const servicesData: Record<string, any> = {
    '1': {
      title: 'تركيب أرضيات PVC',
      description: 'نقدم خدمات تركيب أرضيات PVC باحترافية عالية باستخدام أحدث التقنيات والأدوات المتخصصة. فريقنا المدرب يضمن تركيباً دقيقاً يدوم لسنوات طويلة.',
      image: 'https://images.unsplash.com/photo-1666418093542-95ef85253732?w=1200',
      features: [
        'تركيب احترافي بأعلى معايير الجودة',
        'استخدام مواد عازلة عالية الجودة',
        'فريق عمل مدرب ومعتمد',
        'ضمان على التركيب لمدة سنتين',
        'تسليم المشروع في الوقت المحدد',
        'أسعار تنافسية ومناسبة',
      ],
      gallery: [
        'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=800',
        'https://images.unsplash.com/photo-1590474504715-91ae491e4938?w=800',
        'https://images.unsplash.com/photo-1765766601467-30b5937fe417?w=800',
      ],
    },
    '2': {
      title: 'صيانة الأرضيات',
      description: 'نوفر خدمات صيانة شاملة للحفاظ على جمال ومتانة أرضياتك. نقوم بالتنظيف العميق والتلميع وإصلاح أي أضرار لضمان بقاء الأرضيات في أفضل حالة.',
      image: 'https://images.unsplash.com/photo-1693948568453-a3564f179a84?w=1200',
      features: [
        'تنظيف عميق وتلميع احترافي',
        'إصلاح الخدوش والتشققات',
        'استبدال القطع التالفة',
        'صيانة دورية منتظمة',
        'منتجات تنظيف آمنة وفعالة',
        'خدمة سريعة وموثوقة',
      ],
      gallery: [
        'https://images.unsplash.com/photo-1666418093542-95ef85253732?w=800',
        'https://images.unsplash.com/photo-1693948568453-a3564f179a84?w=800',
        'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=800',
      ],
    },
    '3': {
      title: 'استشارة واختيار التصميم',
      description: 'نساعدك في اختيار التصميم والألوان المثالية لمساحتك. فريقنا من المتخصصين يقدم استشارات احترافية تناسب ذوقك وميزانيتك.',
      image: 'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=1200',
      features: [
        'استشارة مجانية في الموقع',
        'عرض عينات متنوعة من الأرضيات',
        'مساعدة في اختيار الألوان المناسبة',
        'تصميم ثلاثي الأبعاد للمساحة',
        'نصائح احترافية للعناية',
        'عروض أسعار تفصيلية',
      ],
      gallery: [
        'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=800',
        'https://images.unsplash.com/photo-1590474504715-91ae491e4938?w=800',
        'https://images.unsplash.com/photo-1765766601467-30b5937fe417?w=800',
      ],
    },
  };

  const service = servicesData[id || '1'];

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Hero Image */}
      <div className="relative h-[50vh] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="max-w-[480px] mx-auto px-5 -mt-12 relative z-10">
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <h1 className="text-3xl font-bold text-[#1B4332] mb-4">
            {service.title}
          </h1>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Features */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            مميزات الخدمة
          </h2>
          <div className="space-y-3">
            {service.features.map((feature: string, index: number) => (
              <div key={index} className="flex items-start gap-3 bg-[#F9FAFB] p-4 rounded-xl">
                <div className="w-2 h-2 bg-[#1B4332] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#1B4332] leading-relaxed">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            معرض الصور
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {service.gallery.map((img: string, index: number) => (
              <div key={index} className="aspect-square rounded-xl overflow-hidden">
                <img
                  src={img}
                  alt={`صورة ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#1B4332] rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            احجز الخدمة الآن
          </h3>
          <p className="text-[#F5E6D3] mb-6 leading-relaxed">
            املأ نموذج الطلب وسنتواصل معك في أقرب وقت
          </p>
          <Link
            to="/order"
            className="inline-block bg-[#F5E6D3] text-[#1B4332] py-3 px-10 rounded-lg font-bold hover:bg-white transition-colors"
          >
            طلب الخدمة
          </Link>
        </div>
      </div>
    </div>
  );
}
