import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import profileImage from 'figma:asset/9cfe1f1ac4a48491cce7974f30bfb81eb98a5bba.png';

export function Profile() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    name: 'أحمد محمد',
    phone: '+966 50 123 4567',
    email: 'demo@atclgrand.shop',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(user);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      navigate('/login');
    } else {
      setIsLoggedIn(true);
    }
  }, [navigate]);

  const orders = [
    {
      id: 1,
      service: 'تركيب أرضيات PVC',
      date: '15 مارس 2026',
      status: 'مكتمل',
      location: 'الرياض - حي النخيل',
    },
    {
      id: 2,
      service: 'صيانة الأرضيات',
      date: '10 مارس 2026',
      status: 'قيد التنفيذ',
      location: 'جدة - حي الروضة',
    },
    {
      id: 3,
      service: 'استشارة واختيار التصميم',
      date: '5 مارس 2026',
      status: 'مكتمل',
      location: 'الدمام - حي الفيصلية',
    },
  ];

  const handleSave = () => {
    setUser(editData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    // Simulate account deletion
    localStorage.removeItem('isLoggedIn');
    setShowDeleteModal(false);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="bg-[#1B4332] py-12">
        <div className="max-w-[480px] mx-auto px-5 text-center">
          <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-[#F5E6D3]">
            <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            {user.name}
          </h1>
          <p className="text-[#F5E6D3]">{user.phone}</p>
        </div>
      </div>

      {/* User Info */}
      <div className="max-w-[480px] mx-auto px-5 py-10">
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#1B4332]">
              معلومات الحساب
            </h2>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="text-[#1B4332] font-bold hover:underline"
              >
                تعديل
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-[#6B7280] mb-2 font-medium">الاسم</label>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                />
              </div>
              <div>
                <label className="block text-[#6B7280] mb-2 font-medium">رقم الهاتف</label>
                <input
                  type="tel"
                  value={editData.phone}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block text-[#6B7280] mb-2 font-medium">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E5E7EB] focus:border-[#1B4332] outline-none"
                  dir="ltr"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-[#1B4332] text-white py-3 rounded-xl font-bold hover:bg-[#2F5233] transition-colors"
                >
                  حفظ
                </button>
                <button
                  onClick={() => {
                    setEditData(user);
                    setIsEditing(false);
                  }}
                  className="flex-1 bg-[#E5E7EB] text-[#6B7280] py-3 rounded-xl font-bold hover:bg-[#D1D5DB] transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-[#E5E7EB]">
                <span className="text-[#6B7280]">الاسم</span>
                <span className="text-[#1B4332] font-bold">{user.name}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-[#E5E7EB]">
                <span className="text-[#6B7280]">رقم الهاتف</span>
                <span className="text-[#1B4332] font-bold" dir="ltr">{user.phone}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-[#6B7280]">البريد الإلكتروني</span>
                <span className="text-[#1B4332] font-bold" dir="ltr">{user.email}</span>
              </div>
            </div>
          )}
        </div>

        {/* Orders History */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            الطلبات السابقة
          </h2>
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#1B4332] mb-1">
                      {order.service}
                    </h3>
                    <p className="text-sm text-[#6B7280]">{order.location}</p>
                  </div>
                  <span
                    className={`px-4 py-1 rounded-full text-sm font-bold ${
                      order.status === 'مكتمل'
                        ? 'bg-[#F5E6D3] text-[#1B4332]'
                        : 'bg-[#1B4332] text-white'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-sm text-[#6B7280]">{order.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* New Order Button */}
        <div className="mb-8">
          <Link
            to="/order"
            className="block bg-[#1B4332] text-white py-4 rounded-xl font-bold text-center hover:bg-[#2F5233] transition-colors"
          >
            طلب خدمة جديدة
          </Link>
        </div>

        {/* Settings & Support Links */}
        <div className="space-y-3 mb-8">
          <Link
            to="/privacy-policy"
            className="block bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:bg-[#F9FAFB] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[#1B4332] font-bold">سياسة الخصوصية</span>
              <span className="text-[#6B7280]">←</span>
            </div>
          </Link>

          <Link
            to="/terms"
            className="block bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:bg-[#F9FAFB] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[#1B4332] font-bold">الشروط والأحكام</span>
              <span className="text-[#6B7280]">←</span>
            </div>
          </Link>

          <Link
            to="/support"
            className="block bg-white border-2 border-[#E5E7EB] rounded-xl p-5 hover:bg-[#F9FAFB] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[#1B4332] font-bold">المساعدة والدعم</span>
              <span className="text-[#6B7280]">←</span>
            </div>
          </Link>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-[#F5E6D3] text-[#1B4332] py-4 rounded-xl font-bold hover:bg-[#E8D4BA] transition-colors mb-4"
        >
          تسجيل الخروج
        </button>

        {/* Delete Account Button */}
        <button
          onClick={() => setShowDeleteModal(true)}
          className="w-full bg-white border-2 border-red-500 text-red-500 py-4 rounded-xl font-bold hover:bg-red-50 transition-colors"
        >
          حذف الحساب
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-5">
          <div className="bg-white rounded-2xl p-8 max-w-[400px] w-full">
            <h3 className="text-2xl font-bold text-[#1B4332] mb-4 text-center">
              تأكيد حذف الحساب
            </h3>
            <p className="text-[#6B7280] text-center mb-6 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف حسابك؟ هذا الإجراء لا يمكن التراجع عنه وسيتم حذف جميع بياناتك وطلباتك بشكل دائم.
            </p>
            <div className="space-y-3">
              <button
                onClick={handleDeleteAccount}
                className="w-full bg-red-500 text-white py-4 rounded-xl font-bold hover:bg-red-600 transition-colors"
              >
                نعم، احذف حسابي
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="w-full bg-[#E5E7EB] text-[#1B4332] py-4 rounded-xl font-bold hover:bg-[#D1D5DB] transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}