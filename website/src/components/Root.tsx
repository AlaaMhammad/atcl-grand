import { Outlet, Link, useLocation } from 'react-router';
import { useState } from 'react';
import { User } from '../App';
import logoImage from 'figma:asset/671556b5457e1e77471e6f286c3ffdd92542406a.png';

export function Root() {
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [showMenu, setShowMenu] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // Check if current page is an auth page
  const isAuthPage = ['/login', '/signup', '/forgot-password'].includes(location.pathname);
  
  // Check if current page is landing page or blog pages
  const isLandingPage = location.pathname === '/';
  const isBlogPage = location.pathname.startsWith('/blog');
  
  // Hide header/footer for auth pages, landing, and blog
  const hideHeaderFooter = isAuthPage || isLandingPage || isBlogPage;

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header - Hidden on auth pages, landing, and blog */}
      {!hideHeaderFooter && (
        <header className="fixed top-0 w-full bg-white border-b border-[#E5E7EB] z-50">
          <div className="max-w-[480px] mx-auto px-5 py-3">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center">
                <img src={logoImage} alt="ATCL GRAND" className="h-10" />
              </Link>
              
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="text-[#1B4332] font-medium"
              >
                {showMenu ? 'إغلاق' : 'القائمة'}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {showMenu && (
            <div className="absolute top-full left-0 right-0 bg-white border-b border-[#E5E7EB] shadow-lg">
              <div className="max-w-[480px] mx-auto px-5 py-4 space-y-3">
                <Link
                  to="/app"
                  onClick={() => setShowMenu(false)}
                  className={`block py-2 font-medium ${
                    location.pathname === '/app' ? 'text-[#1B4332]' : 'text-[#6B7280]'
                  }`}
                >
                  الرئيسية
                </Link>
                <Link
                  to="/services"
                  onClick={() => setShowMenu(false)}
                  className={`block py-2 font-medium ${
                    isActive('/services') ? 'text-[#1B4332]' : 'text-[#6B7280]'
                  }`}
                >
                  الخدمات
                </Link>
                <Link
                  to="/portfolio"
                  onClick={() => setShowMenu(false)}
                  className={`block py-2 font-medium ${
                    isActive('/portfolio') ? 'text-[#1B4332]' : 'text-[#6B7280]'
                  }`}
                >
                  أعمالنا
                </Link>
                <Link
                  to="/order"
                  onClick={() => setShowMenu(false)}
                  className={`block py-2 font-medium ${
                    isActive('/order') ? 'text-[#1B4332]' : 'text-[#6B7280]'
                  }`}
                >
                  طلب خدمة
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setShowMenu(false)}
                  className={`block py-2 font-medium ${
                    isActive('/contact') ? 'text-[#1B4332]' : 'text-[#6B7280]'
                  }`}
                >
                  تواصل معنا
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setShowMenu(false)}
                  className={`block py-2 font-medium ${
                    isActive('/profile') ? 'text-[#1B4332]' : 'text-[#6B7280]'
                  }`}
                >
                  الحساب
                </Link>
              </div>
            </div>
          )}
        </header>
      )}

      {/* Main Content */}
      <main className={hideHeaderFooter ? '' : 'pt-16'}>
        <Outlet context={{ user, setUser }} />
      </main>

      {/* Footer - Hidden on auth pages, landing, and blog */}
      {!hideHeaderFooter && (
        <footer className="bg-[#1B4332] text-white py-8 mt-16">
          <div className="max-w-[480px] mx-auto px-5">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <img src={logoImage} alt="ATCL GRAND" className="h-16" />
              </div>
              <p className="text-[#F5E6D3] text-sm">
                خدمات تركيب أرضيات PVC باحترافية
              </p>
            </div>
            
            <div className="border-t border-white/20 pt-6 text-center">
              <p className="text-sm text-[#F5E6D3]">
                جميع الحقوق محفوظة - ATCL GRAND 2026
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}