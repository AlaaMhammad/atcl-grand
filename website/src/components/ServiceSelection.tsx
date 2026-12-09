import { ServiceType } from '../App';
import { Clock, CheckCircle, CreditCard, ChevronLeft, Droplets, Home, Building, Container, CheckSquare } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'bathroom-inspection' as ServiceType,
      imageUrl: 'https://images.unsplash.com/photo-1518201660989-894b770d6e3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYXRocm9vbSUyMHBsdW1iaW5nJTIwbGVhayUyMGRldGVjdGlvbnxlbnwxfHx8fDE3NzM0OTQ3NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      icon: <Droplets className="w-6 h-6" strokeWidth={2} />,
      name: 'فحص تسربات الحمامات',
      description: 'كشف تسربات الدش والحوض والمرحاض',
      details: 'فحص شامل لنظام الحمام بأجهزة الموجات فوق الصوتية',
      price: '150',
      duration: '30-60 دقيقة',
      color: '#14B8A6',
      bgColor: '#F0FDFA'
    },
    {
      id: 'kitchen-inspection' as ServiceType,
      imageUrl: 'https://images.unsplash.com/photo-1645343804676-c5edd2272f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwc2luayUyMGZhdWNldCUyMHdhdGVyJTIwfGVufDF8fHx8MTc3MzIyMzE4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      icon: <Home className="w-6 h-6" strokeWidth={2} />,
      name: 'فحص تسربات المطابخ',
      description: 'كشف تسربات الحوض والصنبور وغسالة الأطباق',
      details: 'فحص متقدم لأنظمة المياه في المطبخ',
      price: '120',
      duration: '30-45 دقيقة',
      color: '#0D9488',
      bgColor: '#CCFBF1'
    },
    {
      id: 'roof-inspection' as ServiceType,
      imageUrl: 'https://images.unsplash.com/photo-1609588959666-3cb46cabe3f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMHJvb2YlMjBpbnNwZWN0aW9ufGVufDF8fHx8MTc3MzIyMzE5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      icon: <Building className="w-6 h-6" strokeWidth={2} />,
      name: 'فحص تسربات الأسطح',
      description: 'فحص السطح والأسقف ونظام التصريف',
      details: 'تصوير حراري وكشف الرطوبة المتقدم',
      price: '250',
      duration: '60-120 دقيقة',
      color: '#F59E0B',
      bgColor: '#FEF3C7'
    },
    {
      id: 'tank-inspection' as ServiceType,
      imageUrl: 'https://images.unsplash.com/photo-1764344815153-3a356c392561?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHRhbmsglMjBzdG9yYWdlfGVufDF8fHx8MTc3MzE2ODIxM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      icon: <Container className="w-6 h-6" strokeWidth={2} />,
      name: 'كشف تسربات الخزانات',
      description: 'فحص خزانات المياه الأرضية والعلوية',
      details: 'اختبار الضغط وكشف التسربات الدقيق',
      price: '200',
      duration: '45-90 دقيقة',
      color: '#6366F1',
      bgColor: '#E0E7FF'
    },
    {
      id: 'complete-inspection' as ServiceType,
      imageUrl: 'https://images.unsplash.com/photo-1739527324181-e02978b400c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwY29tcGxldGUlMjBpbnNwZWN0aW9uJTIwY2hlY2tsaXN0fGVufDF8fHx8MTc3MzIyMzE5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      icon: <CheckSquare className="w-6 h-6" strokeWidth={2} />,
      name: 'فحص شامل للمنزل',
      description: 'فحص كامل لنظام المياه في العقار',
      details: 'فحص شامل لجميع أنظمة المياه في المنزل',
      price: '500',
      duration: '2-4 ساعات',
      color: '#10B981',
      bgColor: '#D1FAE5'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-32" dir="rtl">
      {/* Modern Header */}
      <div className="px-5 pt-8 pb-6 bg-gradient-to-br from-[#14B8A6] to-[#0D9488] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative animate-fade-in-up">
          <h1 className="text-white text-2xl font-bold mb-2">اختر الخدمة</h1>
          <p className="text-white/90 text-sm font-semibold">حدد نوع الفحص الذي تحتاجه</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-5 -mt-4">
        <div className="space-y-4">
          {services.map((service, index) => (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="w-full soft-card overflow-hidden hover:scale-[1.02] transition-all duration-300 animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Service Image */}
              <div className="relative h-[160px] overflow-hidden">
                <ImageWithFallback 
                  src={service.imageUrl}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="glass-overlay-dark">
                  <div className="w-full flex items-end justify-between">
                    <div className="flex-1">
                      <h3 className="text-white text-xl font-bold mb-1">{service.name}</h3>
                      <p className="text-white/90 text-sm font-medium">{service.description}</p>
                    </div>
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                      style={{ backgroundColor: service.color }}
                    >
                      {service.icon}
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-5">
                {/* Details Grid */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#6B7280]" strokeWidth={1.5} />
                      <span className="text-sm text-[#6B7280] font-medium">المدة</span>
                    </div>
                    <span className="text-sm text-[#111827] font-bold">{service.duration}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#6B7280]" strokeWidth={1.5} />
                      <span className="text-sm text-[#6B7280] font-medium">المعدات</span>
                    </div>
                    <span className="text-sm text-[#111827] font-bold">متقدمة</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#6B7280]" strokeWidth={1.5} />
                      <span className="text-sm text-[#6B7280] font-medium">السعر</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold" style={{ color: service.color }}>{service.price}</span>
                      <span className="text-sm text-[#6B7280] font-semibold">ر.س</span>
                    </div>
                  </div>
                </div>

                {/* Details Description */}
                <p className="text-xs text-[#6B7280] font-medium mb-4 p-3 rounded-xl" style={{ backgroundColor: service.bgColor }}>
                  {service.details}
                </p>

                {/* CTA Button */}
                <div className="premium-card p-4 flex items-center justify-between hover:shadow-lg transition-shadow">
                  <span className="text-sm font-bold text-[#111827]">احجز هذه الخدمة</span>
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: service.color }}
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-6 mb-6 glass-card p-5">
          <div className="flex items-start gap-4">
            <div className="icon-soft-teal flex-shrink-0">
              <CheckCircle className="w-5 h-5" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-[#111827] mb-2">ضمان احترافي</h4>
              <ul className="space-y-1.5 text-xs text-[#6B7280] font-medium">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]"></div>
                  <span>دقة كشف 99% بمعدات متطورة</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]"></div>
                  <span>فنيون معتمدون بمعايير ISO</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]"></div>
                  <span>تقرير كامل مع صور حرارية مرفقة</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}