import { Link } from 'react-router';
import { useState } from 'react';
import logoImage from 'figma:asset/671556b5457e1e77471e6f286c3ffdd92542406a.png';

export function Landing() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const testimonials = [
    {
      name: 'محمد العتيبي',
      role: 'صاحب فيلا - الرياض',
      rating: 5,
      comment: 'خدمة ممتازة واحترافية عالية. تم تركيب أرضيات PVC في فيلتي بجودة استثنائية وفي الوقت المحدد. فريق العمل محترف جداً وأسعارهم تنافسية.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
      name: 'سارة القحطاني',
      role: 'مديرة مكتب - جدة',
      rating: 5,
      comment: 'قمنا بتجديد مكتبنا بالكامل مع ATCL GRAND. النتيجة فاقت التوقعات! التصاميم عصرية والجودة رائعة. أنصح بهم بشدة.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    {
      name: 'عبدالله السعيد',
      role: 'مالك شقة - الدمام',
      rating: 5,
      comment: 'تجربة رائعة من البداية للنهاية. الاستشارة كانت مفيدة جداً وساعدوني في اختيار التصميم المثالي. التركيب تم بسرعة ونظافة تامة.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    },
    {
      name: 'نورة المطيري',
      role: 'صاحبة محل تجاري - الرياض',
      rating: 5,
      comment: 'خدمة الصيانة الدورية التي يقدمونها ممتازة. محلي التجاري يبدو دائماً بأفضل حال. فريق محترف وأسعار معقولة جداً.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    },
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'كيف تبني تطبيق موبايل احترافي: رحلة ATCL GRAND مع Hoska Dev',
      excerpt: 'تعرف على كيفية تطوير تطبيق ATCL GRAND بالتعاون مع شركة Hoska Dev الرائدة في مجال تطوير التطبيقات والحلول الرقمية...',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
      date: '20 مارس 2026',
      readTime: '8 دقائق',
    },
    {
      id: 2,
      title: 'أفضل ممارسات تطوير التطبيقات في 2026',
      excerpt: 'دليل شامل عن أحدث التقنيات والممارسات المتبعة في تطوير التطبيقات، من خبرة Hoska Dev في بناء حلول رقمية متقدمة...',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      date: '18 مارس 2026',
      readTime: '10 دقائق',
    },
    {
      id: 3,
      title: 'دور الشركات المتخصصة في نجاح المشاريع الرقمية',
      excerpt: 'لماذا يجب عليك اختيار شركة متخصصة مثل Hoska Dev لتطوير مشروعك الرقمي؟ اكتشف الفوائد والمزايا التنافسية...',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      date: '15 مارس 2026',
      readTime: '7 دقائق',
    },
  ];

  const features = [
    {
      title: 'خدمات احترافية',
      description: 'فريق من الخبراء المتخصصين في تركيب وصيانة أرضيات PVC بأعلى معايير الجودة',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600',
    },
    {
      title: 'أسعار تنافسية',
      description: 'نقدم أفضل الأسعار في السوق مع ضمان الجودة وسرعة التنفيذ',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    },
    {
      title: 'خدمة العملاء',
      description: 'دعم فني متواصل وخدمة عملاء متميزة على مدار الساعة',
      image: 'https://images.unsplash.com/photo-1556745753-b2904692b3cd?w=600',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB] z-50">
        <div className="max-w-7xl mx-auto px-5 py-4">
          <div className="flex items-center justify-between">
            <img src={logoImage} alt="ATCL GRAND" className="h-12" />
            <div className="flex items-center gap-6">
              <a href="#features" className="text-[#1B4332] font-medium hover:underline hidden md:block">
                المميزات
              </a>
              <a href="#testimonials" className="text-[#1B4332] font-medium hover:underline hidden md:block">
                آراء العملاء
              </a>
              <a href="#blog" className="text-[#1B4332] font-medium hover:underline hidden md:block">
                المدونة
              </a>
              <a href="#contact" className="text-[#1B4332] font-medium hover:underline hidden md:block">
                تواصل معنا
              </a>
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
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B4332] to-[#2F5233] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-right">
              <h1 className="text-5xl md:text-6xl font-bold text-[#1B4332] mb-6 leading-tight">
                تطبيق ATCL GRAND
              </h1>
              <p className="text-xl text-[#6B7280] mb-8 leading-relaxed">
                حلول احترافية لتركيب وصيانة أرضيات PVC بأعلى معايير الجودة. احصل على خدمة متميزة بضغطة زر واحدة.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  to="/app"
                  className="bg-[#1B4332] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#2F5233] transition-colors inline-block"
                >
                  ابدأ الآن
                </Link>
                <a
                  href="#download"
                  className="bg-white border-2 border-[#1B4332] text-[#1B4332] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F9FAFB] transition-colors inline-block"
                >
                  حمل التطبيق
                </a>
              </div>
              <p className="text-sm text-[#6B7280] mt-6">
                تطبيق مطور بواسطة{' '}
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1B4332] font-bold hover:underline"
                >
                  Hoska Dev
                </a>
                {' '}- شركة رائدة في تطوير الحلول الرقمية
              </p>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1757924461488-ef9ad0670978?w=1200"
                  alt="ATCL GRAND App"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#F5E6D3] rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1B4332] mb-4">
              لماذا ATCL GRAND؟
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              نقدم تجربة متكاملة تجمع بين الجودة والاحترافية والسعر المناسب
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#1B4332] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1B4332] mb-4">
              آراء عملائنا
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              اكتشف تجارب عملائنا مع خدماتنا المتميزة
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-8 hover:border-[#1B4332] transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-[#1B4332] text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-[#6B7280]">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-xl">★</span>
                  ))}
                </div>
                <p className="text-[#6B7280] leading-relaxed">
                  {testimonial.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-[#1B4332] to-[#2F5233]">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            حمل التطبيق الآن
          </h2>
          <p className="text-xl text-[#F5E6D3] mb-10 max-w-2xl mx-auto leading-relaxed">
            احصل على أفضل تجربة مع تطبيقنا المتاح على جميع الأجهزة
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <button className="bg-white text-[#1B4332] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F5E6D3] transition-colors flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <span>App Store</span>
            </button>
            <button className="bg-white text-[#1B4332] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#F5E6D3] transition-colors flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <span>Google Play</span>
            </button>
          </div>
          <p className="text-sm text-[#F5E6D3] mt-8">
            تطبيق مطور بأحدث التقنيات من قبل{' '}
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
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1B4332] mb-4">
              مدونتنا
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              أحدث المقالات والنصائح في عالم التطوير والتقنية
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-[#6B7280] mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1B4332] mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="text-[#1B4332] font-bold hover:underline">
                    اقرأ المزيد ←
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/blog"
              className="inline-block bg-[#1B4332] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#2F5233] transition-colors"
            >
              عرض جميع المقالات
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20">
        <div className="max-w-3xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1B4332] mb-4">
              تواصل معنا
            </h2>
            <p className="text-xl text-[#6B7280]">
              نحن هنا للإجابة على جميع استفساراتك
            </p>
          </div>

          <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-8">
            {formSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl text-green-600">✓</span>
                </div>
                <h3 className="text-2xl font-bold text-[#1B4332] mb-3">
                  شكراً لتواصلك معنا!
                </h3>
                <p className="text-[#6B7280]">
                  سنقوم بالرد عليك في أقرب وقت ممكن
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-[#1B4332] font-bold mb-3">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="block text-[#1B4332] font-bold mb-3">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-[#1B4332] font-bold mb-3">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    required
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                    placeholder="05XXXXXXXX"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-[#1B4332] font-bold mb-3">
                    الرسالة
                  </label>
                  <textarea
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    rows={5}
                    className="w-full px-5 py-4 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none resize-none"
                    placeholder="كيف يمكننا مساعدتك؟"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1B4332] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#2F5233] transition-colors"
                >
                  إرسال الرسالة
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B4332] text-white py-12">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src={logoImage} alt="ATCL GRAND" className="h-16 mb-4" />
              <p className="text-[#F5E6D3] text-sm leading-relaxed">
                خدمات تركيب أرضيات PVC باحترافية عالية
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <a href="#features" className="block text-[#F5E6D3] hover:text-white transition-colors">
                  المميزات
                </a>
                <a href="#testimonials" className="block text-[#F5E6D3] hover:text-white transition-colors">
                  آراء العملاء
                </a>
                <Link to="/blog" className="block text-[#F5E6D3] hover:text-white transition-colors">
                  المدونة
                </Link>
                <a href="#contact" className="block text-[#F5E6D3] hover:text-white transition-colors">
                  تواصل معنا
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">التطبيق</h4>
              <div className="space-y-2">
                <Link to="/app" className="block text-[#F5E6D3] hover:text-white transition-colors">
                  دخول التطبيق
                </Link>
                <a href="#download" className="block text-[#F5E6D3] hover:text-white transition-colors">
                  تحميل التطبيق
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">تطوير التطبيق</h4>
              <p className="text-[#F5E6D3] text-sm mb-3">
                تم تطوير هذا التطبيق بواسطة:
              </p>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-bold hover:underline text-lg"
              >
                Hoska Dev
              </a>
              <div className="mt-4 space-y-2">
                <a
                  href="https://www.linkedin.com/company/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#F5E6D3] hover:text-white transition-colors text-sm"
                >
                  LinkedIn
                </a>
                <a
                  href="https://twitter.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#F5E6D3] hover:text-white transition-colors text-sm"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6 text-center">
            <p className="text-sm text-[#F5E6D3]">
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
        </div>
      </footer>
    </div>
  );
}
