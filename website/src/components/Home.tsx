import { Link } from 'react-router';

export function Home() {
  const portfolioImages = [
    'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=800',
    'https://images.unsplash.com/photo-1590474504715-91ae491e4938?w=800',
    'https://images.unsplash.com/photo-1765766601467-30b5937fe417?w=800',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1757924461488-ef9ad0670978?w=1200"
          alt="أرضيات PVC فاخرة"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20">
          <div className="max-w-[480px] mx-auto px-5 h-full flex flex-col justify-end pb-12">
            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              خدمات تركيب أرضيات PVC باحترافية
            </h1>
            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              نوفر لك أفضل حلول الأرضيات بجودة عالية وأسعار تنافسية
            </p>
            <Link
              to="/order"
              className="bg-[#1B4332] text-white py-4 px-8 rounded-lg text-center font-bold text-lg hover:bg-[#2F5233] transition-colors"
            >
              اطلب الخدمة الآن
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}