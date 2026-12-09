import { Calendar, Clock, FileText, TrendingUp, MapPin, ChevronLeft, Activity, Droplets, Radio, Gauge, AlertCircle, CheckCircle2, Zap } from 'lucide-react';
import { Order } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const completedOrders = orders.filter(order => order.status === 'completed');
  const nextAppointment = pendingOrders[0];

  // Mock equipment status data
  const equipmentStatus = [
    { name: 'جهاز الكشف بالموجات فوق الصوتية', status: 'operational', accuracy: 99 },
    { name: 'كاميرا التصوير الحراري', status: 'operational', accuracy: 97 },
    { name: 'مستشعر صوتي متقدم', status: 'operational', accuracy: 98 },
  ];

  // Mock scan results
  const recentScans = [
    { area: 'أنابيب الحمام', leaks: 0, confidence: 99.5, status: 'clear' },
    { area: 'نظام المطبخ', leaks: 0, confidence: 98.2, status: 'clear' },
    { area: 'تصريف السطح', leaks: 1, confidence: 94.7, status: 'warning' },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-32" dir="rtl">
      {/* Premium Header with Glass Effect */}
      <div className="px-5 pt-8 pb-6 bg-gradient-to-br from-[#14B8A6] to-[#0D9488] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative">
          <div className="flex items-center justify-between mb-6 animate-fade-in-up">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-white text-xl font-bold">SBF GLOBAL INVEST</h1>
                <p className="text-white/80 text-sm font-medium">لوحة التحكم · 11 مارس 2026</p>
              </div>
            </div>
            <button className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" strokeWidth={2} />
            </button>
          </div>

          {/* Quick Stats - Glass Cards */}
          <div className="grid grid-cols-3 gap-3 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="glass-card p-4 text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-white/30 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">{completedOrders.length}</p>
              <p className="text-xs text-white/80 font-semibold">فحص مكتمل</p>
            </div>
            
            <div className="glass-card p-4 text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-white/30 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">98.5%</p>
              <p className="text-xs text-white/80 font-semibold">نسبة الدقة</p>
            </div>
            
            <div className="glass-card p-4 text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-white/30 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">{pendingOrders.length}</p>
              <p className="text-xs text-white/80 font-semibold">قيد الانتظار</p>
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Status Dashboard */}
      <div className="px-5 -mt-4 mb-6">
        <div className="soft-card p-5 animate-scale-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="icon-soft-teal">
                <Radio className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111827]">حالة المعدات</h3>
                <p className="text-sm text-[#6B7280] font-medium">مراقبة فورية ومباشرة</p>
              </div>
            </div>
            <div className="status-badge-success">
              <CheckCircle2 className="w-4 h-4" strokeWidth={2} />
              <span>جميع الأنظمة تعمل</span>
            </div>
          </div>

          <div className="space-y-3">
            {equipmentStatus.map((equipment, index) => (
              <div key={index} className="premium-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-[#111827] mb-1">{equipment.name}</h4>
                    <p className="text-xs text-[#6B7280] font-medium">الدقة: {equipment.accuracy}%</p>
                  </div>
                  <div className="status-badge-teal">
                    <div className="w-2 h-2 rounded-full bg-[#14B8A6]"></div>
                    <span>جاهز</span>
                  </div>
                </div>
                <div className="progress-bar-teal">
                  <div className="progress-fill-teal" style={{ width: `${equipment.accuracy}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Scan Results */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#111827]">نتائج الفحوصات الأخيرة</h3>
          <button 
            onClick={onViewHistory}
            className="text-sm font-bold text-[#14B8A6] flex items-center gap-1"
          >
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-3">
          {recentScans.map((scan, index) => (
            <div 
              key={index} 
              className="dashboard-card p-5 animate-fade-in-up"
              style={{ animationDelay: `${0.2 + index * 0.05}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-base font-bold text-[#111827] mb-1">{scan.area}</h4>
                  <p className="text-sm text-[#6B7280] font-medium">نسبة الثقة: {scan.confidence}%</p>
                </div>
                <div className={scan.status === 'clear' ? 'status-badge-success' : 'status-badge-warning'}>
                  {scan.status === 'clear' ? (
                    <CheckCircle2 className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <AlertCircle className="w-4 h-4" strokeWidth={2} />
                  )}
                  <span>{scan.status === 'clear' ? 'سليم' : 'تحذير'}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-[#6B7280]" strokeWidth={1.5} />
                <span className="text-sm text-[#6B7280] font-medium">
                  {scan.leaks === 0 ? 'لم يتم اكتشاف تسربات' : `تم اكتشاف ${scan.leaks} تسرب`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Equipment Gallery */}
      <div className="px-5 mb-6">
        <h3 className="text-lg font-bold text-[#111827] mb-4">معدات الكشف المتقدمة</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="image-card-premium h-[180px] group animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1560961922-40d183c5babf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bHRyYXNvbmljJTIwbGVhayUyMGRldGVjdGlvbiUyMGVxdWlwbWVudCUyMGRpZ2l0YWx8ZW58MXx8fHwxNzczMjI1NTQyfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="جهاز الموجات فوق الصوتية"
              className="w-full h-full object-cover"
            />
            <div className="glass-overlay-teal">
              <div className="w-full">
                <h4 className="text-white text-sm font-bold mb-1">موجات فوق صوتية</h4>
                <p className="text-white/90 text-xs font-medium">دقة 99%</p>
              </div>
            </div>
          </div>

          <div className="image-card-premium h-[180px] group animate-scale-in" style={{ animationDelay: '0.35s' }}>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1694701478292-3f60eb30c3b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVybWFsJTIwaW1hZ2luZyUyMGNhbWVyYSUyMGluc3BlY3Rpb258ZW58MXx8fHwxNzczMjI1NTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="كاميرا حرارية"
              className="w-full h-full object-cover"
            />
            <div className="glass-overlay-gold">
              <div className="w-full">
                <h4 className="text-white text-sm font-bold mb-1">تصوير حراري</h4>
                <p className="text-white/90 text-xs font-medium">دقة 97%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Appointment - If Available */}
      {nextAppointment && (
        <div className="px-5 mb-6">
          <h3 className="text-lg font-bold text-[#111827] mb-4">الموعد القادم</h3>
          
          <div className="soft-card p-5 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="status-badge-teal">
                <div className="w-2 h-2 rounded-full bg-[#14B8A6]"></div>
                <span>مجدول</span>
              </div>
              <p className="text-sm font-bold text-[#F59E0B]">{nextAppointment.price} ر.س</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="icon-soft-teal">
                  <Calendar className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-[#6B7280] font-medium mb-1">التاريخ</p>
                  <p className="text-sm text-[#111827] font-bold">
                    {new Date(nextAppointment.date).toLocaleDateString('ar-SA', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
              
              <div className="divider-soft"></div>
              
              <div className="flex items-center gap-3">
                <div className="icon-soft-teal">
                  <Clock className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-[#6B7280] font-medium mb-1">الوقت</p>
                  <p className="text-sm text-[#111827] font-bold">{nextAppointment.time}</p>
                </div>
              </div>
              
              <div className="divider-soft"></div>
              
              <div className="flex items-center gap-3">
                <div className="icon-soft-teal">
                  <MapPin className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-[#6B7280] font-medium mb-1">الموقع</p>
                  <p className="text-sm text-[#111827] font-bold">{nextAppointment.address}</p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-5 btn-teal flex items-center justify-center gap-2">
              <span>عرض التفاصيل</span>
              <ChevronLeft className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      {/* CTA - Book New Inspection */}
      <div className="px-5 mb-6">
        <div className="image-card-premium h-[220px] group animate-scale-in" style={{ animationDelay: '0.45s' }}>
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1701448149957-b96dbd1926ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwcGlwaW5nJTIwc3lzdGVtJTIwY2xlYW58ZW58MXx8fHwxNzczMjI1NTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="حجز فحص جديد"
            className="w-full h-full object-cover"
          />
          <div className="glass-overlay-dark">
            <div className="w-full">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="text-white text-xl font-bold mb-2">احجز فحص جديد</h4>
                  <p className="text-white/90 text-sm font-medium mb-4">
                    كشف احترافي للتسربات بأحدث التقنيات المتطورة
                  </p>
                  <button 
                    onClick={onSelectService}
                    className="btn-gold flex items-center gap-2"
                  >
                    <span>اختر الخدمة</span>
                    <ChevronLeft className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}