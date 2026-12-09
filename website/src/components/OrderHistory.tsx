import { Order } from '../App';
import { Droplets, Home, Building, Container, CheckSquare, Calendar, Clock, MapPin, AlertTriangle, CheckCircle2, Activity, TrendingUp, Zap, Radio } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  // Enhanced scan data with leak detection info
  const enhancedScans = orders.map((order, index) => ({
    ...order,
    leaksDetected: order.serviceType === 'roof-inspection' ? 1 : 0,
    confidence: order.serviceType === 'roof-inspection' ? 94.7 : 99.2,
    waveIntensity: order.serviceType === 'roof-inspection' ? 'high' : 'low',
    equipmentImage: getEquipmentImage(order.serviceType, index),
    scanDuration: order.tourDuration || '45 دقيقة',
    dataPoints: Math.floor(Math.random() * 500) + 800,
  }));

  function getEquipmentImage(type: string, index: number) {
    const images = [
      'https://images.unsplash.com/photo-1600065621653-2f1de87d0f43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwcGlwZSUyMHN5c3RlbSUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzczMjI3NzYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1768724058866-4c33efbd50a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRocm9vbSUyMHBsdW1iaW5nJTIwZml4dHVyZXMlMjBjaHJvbWV8ZW58MXx8fHwxNzczMjI3NzYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1773177930141-4159d1cf900c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwc2luayUyMGZhdWNldCUyMG1vZGVybnxlbnwxfHx8fDE3NzMyMjc3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1553169507-38833977274b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb29mJTIwZHJhaW5hZ2UlMjBzeXN0ZW0lMjBwaXBlc3xlbnwxfHx8fDE3NzMyMjc3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1765410848575-063a741bfcab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVybWFsJTIwaW1hZ2luZyUyMGxlYWslMjBkZXRlY3Rpb258ZW58MXx8fHwxNzczMjI3NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ];
    return images[index % images.length];
  }

  const getServiceName = (type: string) => {
    switch (type) {
      case 'bathroom-inspection':
        return 'فحص الحمامات';
      case 'kitchen-inspection':
        return 'فحص المطابخ';
      case 'roof-inspection':
        return 'فحص الأسطح';
      case 'tank-inspection':
        return 'فحص الخزانات';
      case 'complete-inspection':
        return 'فحص شامل';
      default:
        return type;
    }
  };

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'bathroom-inspection':
        return <Droplets className="w-5 h-5" strokeWidth={2} />;
      case 'kitchen-inspection':
        return <Home className="w-5 h-5" strokeWidth={2} />;
      case 'roof-inspection':
        return <Building className="w-5 h-5" strokeWidth={2} />;
      case 'tank-inspection':
        return <Container className="w-5 h-5" strokeWidth={2} />;
      case 'complete-inspection':
        return <CheckSquare className="w-5 h-5" strokeWidth={2} />;
      default:
        return <Droplets className="w-5 h-5" strokeWidth={2} />;
    }
  };

  const getServiceColor = (type: string) => {
    switch (type) {
      case 'bathroom-inspection':
        return '#14B8A6';
      case 'kitchen-inspection':
        return '#0D9488';
      case 'roof-inspection':
        return '#F59E0B';
      case 'tank-inspection':
        return '#6366F1';
      case 'complete-inspection':
        return '#10B981';
      default:
        return '#14B8A6';
    }
  };

  // Sort by date descending
  const sortedScans = [...enhancedScans].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  // Wave animation component for leak visualization
  const WaveVisualization = ({ intensity, hasLeak }: { intensity: string; hasLeak: boolean }) => {
    if (!hasLeak) {
      return (
        <div className="absolute top-0 right-0 w-full h-full opacity-10">
          <svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none">
            <path
              d="M0,50 Q50,45 100,50 T200,50 L200,100 L0,100 Z"
              fill="url(#gradient-normal)"
            >
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M0,50 Q50,45 100,50 T200,50 L200,100 L0,100 Z;
                  M0,50 Q50,55 100,50 T200,50 L200,100 L0,100 Z;
                  M0,50 Q50,45 100,50 T200,50 L200,100 L0,100 Z
                "
              />
            </path>
            <defs>
              <linearGradient id="gradient-normal" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );
    }

    return (
      <div className="absolute top-0 right-0 w-full h-full opacity-15">
        <svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none">
          <path
            d="M0,30 Q50,10 100,30 T200,30 L200,100 L0,100 Z"
            fill="url(#gradient-leak)"
          >
            <animate
              attributeName="d"
              dur="2s"
              repeatCount="indefinite"
              values="
                M0,30 Q50,10 100,30 T200,30 L200,100 L0,100 Z;
                M0,40 Q50,60 100,40 T200,40 L200,100 L0,100 Z;
                M0,30 Q50,10 100,30 T200,30 L200,100 L0,100 Z
              "
            />
          </path>
          <path
            d="M0,50 Q50,35 100,50 T200,50 L200,100 L0,100 Z"
            fill="url(#gradient-leak-2)"
            opacity="0.6"
          >
            <animate
              attributeName="d"
              dur="2.5s"
              repeatCount="indefinite"
              values="
                M0,50 Q50,35 100,50 T200,50 L200,100 L0,100 Z;
                M0,55 Q50,70 100,55 T200,55 L200,100 L0,100 Z;
                M0,50 Q50,35 100,50 T200,50 L200,100 L0,100 Z
              "
            />
          </path>
          <defs>
            <linearGradient id="gradient-leak" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="gradient-leak-2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-32" dir="rtl">
      {/* Tech-Inspired Header */}
      <div className="px-5 pt-8 pb-8 bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#111827] relative overflow-hidden">
        {/* Animated Grid Background */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(20, 184, 166, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(20, 184, 166, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            animation: 'gridPulse 8s ease-in-out infinite'
          }}
        ></div>

        {/* Floating Tech Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-8 right-8 w-32 h-32 rounded-full bg-[#14B8A6]/10 blur-3xl animate-pulse-soft"></div>
          <div className="absolute bottom-8 left-8 w-40 h-40 rounded-full bg-[#F59E0B]/10 blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative">
          {/* Title Section */}
          <div className="flex items-center justify-between mb-6 animate-fade-in-up">
            <div className="flex items-center gap-4">
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 0 30px rgba(20, 184, 166, 0.3)'
                }}
              >
                <Activity className="w-7 h-7 text-[#14B8A6]" strokeWidth={2} />
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/20 to-transparent animate-pulse-soft"></div>
              </div>
              <div>
                <h1 className="text-white text-2xl font-bold mb-1 tracking-tight">سجل الفحوصات التقني</h1>
                <p className="text-[#9CA3AF] text-sm font-semibold tracking-wide">ADVANCED SCAN TIMELINE LOG</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full bg-[#10B981] animate-pulse"
                style={{ boxShadow: '0 0 10px rgba(16, 185, 129, 0.8)' }}
              ></div>
              <span className="text-[#10B981] text-xs font-bold uppercase tracking-wider">مباشر</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-3 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div 
              className="p-3 rounded-xl text-center relative overflow-hidden"
              style={{
                background: 'rgba(20, 184, 166, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(20, 184, 166, 0.2)',
              }}
            >
              <div className="relative z-10">
                <p className="text-2xl font-bold text-[#14B8A6] mb-1">{sortedScans.length}</p>
                <p className="text-[10px] text-[#9CA3AF] font-bold uppercase">فحوصات</p>
              </div>
            </div>

            <div 
              className="p-3 rounded-xl text-center relative overflow-hidden"
              style={{
                background: 'rgba(245, 158, 11, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
              }}
            >
              <div className="relative z-10">
                <p className="text-2xl font-bold text-[#F59E0B] mb-1">
                  {sortedScans.filter(s => s.leaksDetected > 0).length}
                </p>
                <p className="text-[10px] text-[#9CA3AF] font-bold uppercase">تحذيرات</p>
              </div>
            </div>

            <div 
              className="p-3 rounded-xl text-center relative overflow-hidden"
              style={{
                background: 'rgba(16, 185, 129, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
              }}
            >
              <div className="relative z-10">
                <p className="text-2xl font-bold text-[#10B981] mb-1">
                  {sortedScans.filter(s => s.status === 'completed').length}
                </p>
                <p className="text-[10px] text-[#9CA3AF] font-bold uppercase">مكتملة</p>
              </div>
            </div>

            <div 
              className="p-3 rounded-xl text-center relative overflow-hidden"
              style={{
                background: 'rgba(99, 102, 241, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
              }}
            >
              <div className="relative z-10">
                <p className="text-2xl font-bold text-[#6366F1] mb-1">98.9%</p>
                <p className="text-[10px] text-[#9CA3AF] font-bold uppercase">دقة</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Grid Modules */}
      <div className="px-5 py-6">
        {/* Timeline Indicator */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-l from-[#14B8A6]/30 to-transparent"></div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E5E7EB]">
            <Clock className="w-4 h-4 text-[#6B7280]" strokeWidth={2} />
            <span className="text-xs font-bold text-[#111827] uppercase tracking-wider">الجدول الزمني</span>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-[#14B8A6]/30 to-transparent"></div>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="space-y-4">
          {sortedScans.map((scan, index) => {
            const hasLeak = scan.leaksDetected > 0;
            const serviceColor = getServiceColor(scan.serviceType);
            
            return (
              <div
                key={scan.id}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {/* Timeline Connector */}
                {index > 0 && (
                  <div className="absolute -top-2 right-8 w-px h-2 bg-gradient-to-b from-[#E5E7EB] to-transparent"></div>
                )}

                {/* Timeline Dot */}
                <div 
                  className="absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full z-20"
                  style={{
                    background: serviceColor,
                    boxShadow: `0 0 0 4px #F9FAFB, 0 0 0 6px ${serviceColor}40, 0 0 15px ${serviceColor}60`
                  }}
                ></div>

                {/* Image Background Card */}
                <div
                  className="mr-8 rounded-3xl overflow-hidden relative group cursor-pointer transition-all duration-500 hover:scale-[1.02]"
                  onClick={() => onReorder(scan)}
                  style={{
                    height: '280px',
                    border: hasLeak 
                      ? '2px solid rgba(245, 158, 11, 0.5)' 
                      : '1.5px solid rgba(229, 231, 235, 0.8)',
                    boxShadow: hasLeak
                      ? '0 12px 48px rgba(245, 158, 11, 0.25), 0 0 60px rgba(245, 158, 11, 0.15)'
                      : '0 8px 32px rgba(20, 184, 166, 0.12)',
                  }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <ImageWithFallback
                      src={scan.equipmentImage}
                      alt={getServiceName(scan.serviceType)}
                      className="w-full h-full object-cover"
                    />
                    {/* Dark Overlay for better text readability */}
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: hasLeak
                          ? 'linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.85) 100%)'
                          : 'linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.75) 100%)'
                      }}
                    ></div>
                  </div>

                  {/* Wave Visualization */}
                  <WaveVisualization intensity={scan.waveIntensity} hasLeak={hasLeak} />

                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">
                    {/* Top Section */}
                    <div className="flex items-start justify-between">
                      {/* Service Info */}
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{
                            background: `${serviceColor}30`,
                            backdropFilter: 'blur(10px)',
                            border: `1.5px solid ${serviceColor}60`
                          }}
                        >
                          <div style={{ color: serviceColor }}>
                            {getServiceIcon(scan.serviceType)}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-white text-lg font-bold mb-0.5">{getServiceName(scan.serviceType)}</h3>
                          <p className="text-white/70 text-xs font-semibold uppercase tracking-wider">SCAN #{scan.id.slice(0, 6)}</p>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div>
                        {scan.status === 'completed' ? (
                          <div 
                            className="px-3 py-1.5 rounded-full flex items-center gap-1.5"
                            style={{
                              background: 'rgba(16, 185, 129, 0.25)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(16, 185, 129, 0.5)'
                            }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={2.5} />
                            <span className="text-xs font-bold text-white uppercase tracking-wide">مكتمل</span>
                          </div>
                        ) : scan.status === 'in-progress' ? (
                          <div 
                            className="px-3 py-1.5 rounded-full flex items-center gap-1.5"
                            style={{
                              background: 'rgba(245, 158, 11, 0.25)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(245, 158, 11, 0.5)'
                            }}
                          >
                            <Radio className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={2.5} />
                            <span className="text-xs font-bold text-white uppercase tracking-wide">قيد التنفيذ</span>
                          </div>
                        ) : (
                          <div 
                            className="px-3 py-1.5 rounded-full flex items-center gap-1.5"
                            style={{
                              background: 'rgba(20, 184, 166, 0.25)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(20, 184, 166, 0.5)'
                            }}
                          >
                            <Clock className="w-3.5 h-3.5 text-[#14B8A6]" strokeWidth={2.5} />
                            <span className="text-xs font-bold text-white uppercase tracking-wide">انتظار</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Section - Data Grid */}
                    <div className="space-y-3">
                      {/* Alert for Leaks */}
                      {hasLeak && (
                        <div 
                          className="p-3 rounded-2xl flex items-center gap-3 animate-pulse-soft"
                          style={{
                            background: 'rgba(245, 158, 11, 0.3)',
                            backdropFilter: 'blur(15px)',
                            border: '1.5px solid rgba(245, 158, 11, 0.6)',
                            boxShadow: '0 0 30px rgba(245, 158, 11, 0.4)'
                          }}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#F59E0B] flex items-center justify-center flex-shrink-0">
                            <AlertTriangle className="w-5 h-5 text-white" strokeWidth={2.5} />
                          </div>
                          <div className="flex-1">
                            <p className="text-white text-sm font-bold">تم اكتشاف تسر��</p>
                            <p className="text-white/80 text-xs font-semibold">يتطلب تدخل فوري</p>
                          </div>
                        </div>
                      )}

                      {/* Info Grid */}
                      <div className="grid grid-cols-3 gap-2">
                        {/* Date */}
                        <div 
                          className="p-3 rounded-xl"
                          style={{
                            background: 'rgba(255, 255, 255, 0.15)',
                            backdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.25)'
                          }}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <Calendar className="w-3 h-3 text-white/70" strokeWidth={2} />
                            <span className="text-[9px] font-bold text-white/70 uppercase">التاريخ</span>
                          </div>
                          <p className="text-xs font-bold text-white">
                            {new Date(scan.date).toLocaleDateString('ar-SA', { 
                              day: 'numeric',
                              month: 'short'
                            })}
                          </p>
                        </div>

                        {/* Time */}
                        <div 
                          className="p-3 rounded-xl"
                          style={{
                            background: 'rgba(255, 255, 255, 0.15)',
                            backdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.25)'
                          }}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <Clock className="w-3 h-3 text-white/70" strokeWidth={2} />
                            <span className="text-[9px] font-bold text-white/70 uppercase">الوقت</span>
                          </div>
                          <p className="text-xs font-bold text-white">{scan.time}</p>
                        </div>

                        {/* Confidence */}
                        <div 
                          className="p-3 rounded-xl"
                          style={{
                            background: hasLeak 
                              ? 'rgba(245, 158, 11, 0.25)'
                              : 'rgba(20, 184, 166, 0.25)',
                            backdropFilter: 'blur(15px)',
                            border: hasLeak 
                              ? '1px solid rgba(245, 158, 11, 0.4)'
                              : '1px solid rgba(20, 184, 166, 0.4)'
                          }}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <TrendingUp className="w-3 h-3 text-white/70" strokeWidth={2} />
                            <span className="text-[9px] font-bold text-white/70 uppercase">دقة</span>
                          </div>
                          <p className="text-xs font-bold text-white">{scan.confidence}%</p>
                        </div>
                      </div>

                      {/* Location Bar */}
                      <div 
                        className="p-3 rounded-xl"
                        style={{
                          background: 'rgba(255, 255, 255, 0.15)',
                          backdropFilter: 'blur(15px)',
                          border: '1px solid rgba(255, 255, 255, 0.25)'
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-white/70" strokeWidth={2} />
                          <p className="text-sm font-bold text-white flex-1 truncate">{scan.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: hasLeak
                        ? 'radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.15) 0%, transparent 70%)'
                        : 'radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.15) 0%, transparent 70%)'
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {sortedScans.length === 0 && (
          <div 
            className="mt-12 p-12 rounded-3xl text-center"
            style={{
              background: 'rgba(255, 255, 255, 0.6)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(229, 231, 235, 0.8)'
            }}
          >
            <div 
              className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)',
                border: '2px dashed rgba(20, 184, 166, 0.3)'
              }}
            >
              <Activity className="w-12 h-12 text-[#14B8A6]" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-[#111827] mb-2">لا توجد فحوصات مسجلة</h3>
            <p className="text-sm text-[#6B7280] font-medium">
              ابدأ أول عملية فحص لعرض السجل التقني المتقدم
            </p>
          </div>
        )}

        {/* Tech Footer Info */}
        <div className="mt-8 p-5 rounded-2xl" style={{
          background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.05) 0%, rgba(245, 158, 11, 0.05) 100%)',
          border: '1px solid rgba(20, 184, 166, 0.2)'
        }}>
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-[#14B8A6] flex-shrink-0 mt-0.5" strokeWidth={2} />
            <div>
              <h4 className="text-sm font-bold text-[#111827] mb-1">تقنية الكشف المتقدمة</h4>
              <p className="text-xs text-[#6B7280] font-medium leading-relaxed">
                جميع الفحوصات تستخدم أجهزة الموجات فوق الصوتية والتصوير الحراري المتطورة مع دقة 99%+ وتحليل البيانات الفوري
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gridPulse {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.08; }
        }

        @keyframes pulse-soft {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }

        .animate-pulse-soft {
          animation: pulse-soft 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
