import { Link } from 'react-router';

export function Services() {
  const services = [
    {
      id: 1,
      title: 'تركيب أرضيات PVC',
      description: 'تركيب احترافي لجميع أنواع أرضيات PVC بأعلى معايير الجودة والدقة',
      image: 'https://images.unsplash.com/photo-1666418093542-95ef85253732?w=800',
    },
    {
      id: 2,
      title: 'صيانة الأرضيات',
      description: 'خدمات صيانة دورية وإصلاح شامل لضمان دوام أرضياتك لسنوات طويلة',
      image: 'https://images.unsplash.com/photo-1693948568453-a3564f179a84?w=800',
    },
    {
      id: 3,
      title: 'استشارة واختيار التصميم',
      description: 'نساعدك في اختيار التصميم المثالي والألوان المناسبة لمساحتك',
      image: 'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=800',
    },
  ];

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="bg-[#F9FAFB] py-12">
        <div className="max-w-[480px] mx-auto px-5">
          <h1 className="text-4xl font-bold text-[#1B4332] mb-4">
            خدماتنا
          </h1>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            نقدم مجموعة متكاملة من خدمات تركيب وصيانة أرضيات PVC بأعلى معايير الجودة
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-[480px] mx-auto px-5 py-10">
        <div className="space-y-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] hover:shadow-lg transition-shadow">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h2 className="text-2xl font-bold text-[#1B4332] mb-3">
                  {service.title}
                </h2>
                <p className="text-[#6B7280] leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  to={`/services/${service.id}`}
                  className="inline-block bg-[#1B4332] text-white py-3 px-8 rounded-lg font-bold hover:bg-[#2F5233] transition-colors"
                >
                  التفاصيل الكاملة
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-[480px] mx-auto px-5 mt-12">
        <div className="bg-[#F5E6D3] rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-[#1B4332] mb-3">
            هل تحتاج إلى استشارة؟
          </h3>
          <p className="text-[#6B7280] mb-6 leading-relaxed">
            تواصل معنا للحصول على استشارة مجانية واختيار الخدمة المناسبة
          </p>
          <Link
            to="/contact"
            className="inline-block bg-[#1B4332] text-white py-3 px-8 rounded-lg font-bold hover:bg-[#2F5233] transition-colors"
          >
            تواصل معنا
          </Link>
        </div>
      </div>
    </div>
  );
}
