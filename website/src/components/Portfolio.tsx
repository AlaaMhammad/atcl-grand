import { useState } from 'react';

export function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const projects = [
    {
      id: 1,
      before: 'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=800',
      after: 'https://images.unsplash.com/photo-1757924461488-ef9ad0670978?w=800',
      title: 'مشروع فيلا سكنية',
      location: 'الرياض',
      description: 'تركيب أرضيات PVC فاخرة في غرفة المعيشة',
    },
    {
      id: 2,
      before: 'https://images.unsplash.com/photo-1590474504715-91ae491e4938?w=800',
      after: 'https://images.unsplash.com/photo-1666418093542-95ef85253732?w=800',
      title: 'مشروع شقة عائلية',
      location: 'جدة',
      description: 'تركيب أرضيات في المطبخ وغرف النوم',
    },
    {
      id: 3,
      before: 'https://images.unsplash.com/photo-1765766601467-30b5937fe417?w=800',
      after: 'https://images.unsplash.com/photo-1693948568453-a3564f179a84?w=800',
      title: 'مشروع مكتب تجاري',
      location: 'الدمام',
      description: 'تركيب أرضيات PVC في مساحة مكتبية',
    },
    {
      id: 4,
      before: 'https://images.unsplash.com/photo-1597665863042-47e00964d899?w=800',
      after: 'https://images.unsplash.com/photo-1590474504715-91ae491e4938?w=800',
      title: 'مشروع قاعة استقبال',
      location: 'الخبر',
      description: 'تجديد الأرضيات بالكامل',
    },
  ];

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="bg-[#F9FAFB] py-12">
        <div className="max-w-[480px] mx-auto px-5">
          <h1 className="text-4xl font-bold text-[#1B4332] mb-4">
            أعمالنا
          </h1>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            شاهد مجموعة من مشاريعنا المنجزة بنجاح
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-[480px] mx-auto px-5 py-10">
        <div className="space-y-10">
          {projects.map((project) => (
            <div key={project.id} className="bg-white border-2 border-[#E5E7EB] rounded-2xl overflow-hidden">
              {/* Before/After Images */}
              <div className="grid grid-cols-2 gap-px bg-[#E5E7EB]">
                <div className="relative aspect-square bg-white">
                  <img
                    src={project.before}
                    alt="قبل"
                    className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setSelectedImage(project.before)}
                  />
                  <div className="absolute top-3 right-3 bg-[#6B7280] text-white px-3 py-1 rounded-lg text-sm font-bold">
                    قبل
                  </div>
                </div>
                <div className="relative aspect-square bg-white">
                  <img
                    src={project.after}
                    alt="بعد"
                    className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setSelectedImage(project.after)}
                  />
                  <div className="absolute top-3 right-3 bg-[#1B4332] text-white px-3 py-1 rounded-lg text-sm font-bold">
                    بعد
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1B4332] mb-2">
                  {project.title}
                </h3>
                <p className="text-[#6B7280] mb-3">{project.description}</p>
                <p className="text-sm text-[#1B4332] font-bold">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-5"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-[480px] w-full">
            <img
              src={selectedImage}
              alt="معاينة"
              className="w-full rounded-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="mt-4 w-full bg-white text-[#1B4332] py-3 rounded-xl font-bold"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="max-w-[480px] mx-auto px-5 mt-8">
        <div className="bg-[#1B4332] rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            هل تريد نتائج مماثلة؟
          </h3>
          <p className="text-[#F5E6D3] mb-6 leading-relaxed">
            اطلب خدمتنا الآن واحصل على تركيب احترافي
          </p>
          <a
            href="/order"
            className="inline-block bg-[#F5E6D3] text-[#1B4332] py-3 px-10 rounded-lg font-bold hover:bg-white transition-colors"
          >
            اطلب الآن
          </a>
        </div>
      </div>
    </div>
  );
}
