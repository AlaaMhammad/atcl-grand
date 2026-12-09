import { AlertTriangle, Trash2, X } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="soft-card max-w-sm w-full p-6 animate-scale-in relative">
        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-4 left-4 w-8 h-8 rounded-xl bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center transition-all duration-200"
        >
          <X className="w-4 h-4 text-[#6B7280]" strokeWidth={2} />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FEE2E2] to-[#FECACA] flex items-center justify-center shadow-lg">
            <AlertTriangle className="w-10 h-10 text-[#DC2626]" strokeWidth={2} />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[#111827] text-xl font-bold text-center mb-3">تحذير: حذف الحساب</h2>

        {/* Message */}
        <p className="text-[#6B7280] text-center mb-6 leading-relaxed font-medium">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="glass-card bg-gradient-to-r from-[#FEF3C7] to-[#FDE68A] border border-[#FCD34D] p-4 mb-6">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#D97706]" strokeWidth={2.5} />
            <p className="text-sm text-[#92400E] font-bold">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 btn-soft text-[#111827] font-bold"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#991B1B] text-white rounded-2xl py-3 transition-all duration-200 flex items-center justify-center gap-2 font-bold shadow-lg hover:shadow-xl"
            style={{
              boxShadow: '0 8px 24px rgba(220, 38, 38, 0.25)'
            }}
          >
            <Trash2 className="w-4 h-4" strokeWidth={2.5} />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>
    </div>
  );
}