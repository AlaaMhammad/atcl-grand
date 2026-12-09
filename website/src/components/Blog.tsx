import { Link } from 'react-router';
import logoImage from 'figma:asset/671556b5457e1e77471e6f286c3ffdd92542406a.png';

export function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'كيف تبني تطبيق موبايل احترافي: رحلة ATCL GRAND مع Hoska Dev',
      excerpt: 'تعرف على كيفية تطوير تطبيق ATCL GRAND بالتعاون مع شركة Hoska Dev الرائدة في مجال تطوير التطبيقات والحلول الرقمية. نستعرض في هذا المقال المراحل الكاملة لتطوير التطبيق من الفكرة إلى الإطلاق...',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
      date: '20 مارس 2026',
      readTime: '8 دقائق',
      category: 'تطوير التطبيقات',
    },
    {
      id: 2,
      title: 'أفضل ممارسات تطوير التطبيقات في 2026',
      excerpt: 'دليل شامل عن أحدث التقنيات والممارسات المتبعة في تطوير التطبيقات، من خبرة Hoska Dev في بناء حلول رقمية متقدمة. اكتشف كيف تطور تطبيقات عصرية وفعالة...',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      date: '18 مارس 2026',
      readTime: '10 دقائق',
      category: 'البرمجة',
    },
    {
      id: 3,
      title: 'دور الشركات المتخصصة في نجاح المشاريع الرقمية',
      excerpt: 'لماذا يجب عليك اختيار شركة متخصصة مثل Hoska Dev لتطوير مشروعك الرقمي؟ اكتشف الفوائد والمزايا التنافسية التي تقدمها الشركات المتخصصة في عالم التحول الرقمي...',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      date: '15 مارس 2026',
      readTime: '7 دقائق',
      category: 'ريادة الأعمال',
    },
  ];

  const categories = ['جميع المقالات', 'تطوير التطبيقات', 'البرمجة', 'ريادة الأعمال'];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-[#E5E7EB] z-50">
        <div className="max-w-7xl mx-auto px-5 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <img src={logoImage} alt="ATCL GRAND" className="h-12" />
            </Link>
            <div className="flex items-center gap-6">
              <Link to="/" className="text-[#6B7280] hover:text-[#1B4332] transition-colors">
                الرئيسية
              </Link>
              <Link to="/blog" className="text-[#1B4332] font-bold">
                المدونة
              </Link>
              <Link
                to="/app"
                className="bg-[#1B4332] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#2F5233] transition-colors"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#1B4332] to-[#2F5233]">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            مدونة ATCL GRAND
          </h1>
          <p className="text-xl text-[#F5E6D3] max-w-2xl mx-auto leading-relaxed">
            مقالات متخصصة في تطوير التطبيقات، البرمجة، وريادة الأعمال الرقمية
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-[#E5E7EB] sticky top-16 bg-white z-40">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition-colors ${
                  index === 0
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-[#F9FAFB] text-[#6B7280] hover:bg-[#E5E7EB]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="bg-white border-2 border-[#E5E7EB] rounded-2xl overflow-hidden hover:border-[#1B4332] hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-[#F5E6D3] text-[#1B4332] px-3 py-1 rounded-full text-sm font-bold">
                      {post.category}
                    </span>
                    <span className="text-sm text-[#6B7280]">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1B4332] mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6B7280]">{post.date}</span>
                    <span className="text-[#1B4332] font-bold">اقرأ المزيد ←</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#F9FAFB]">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-bold text-[#1B4332] mb-4">
            هل تبحث عن شركة تطوير موثوقة؟
          </h2>
          <p className="text-lg text-[#6B7280] mb-8 leading-relaxed">
            تواصل مع فريق{' '}
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1B4332] font-bold hover:underline"
            >
              Hoska Dev
            </a>
            {' '}لبناء تطبيقك القادم بأعلى معايير الجودة والاحترافية
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1B4332] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#2F5233] transition-colors inline-block"
            >
              زيارة موقع Hoska Dev
            </a>
            <Link
              to="/#contact"
              className="bg-white border-2 border-[#1B4332] text-[#1B4332] px-8 py-4 rounded-xl font-bold hover:bg-[#F9FAFB] transition-colors inline-block"
            >
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B4332] text-white py-8">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <p className="text-[#F5E6D3]">
            جميع الحقوق محفوظة - ATCL GRAND 2026 | Powered by{' '}
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-bold hover:underline"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
