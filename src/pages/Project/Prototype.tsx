import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout, ChevronLeft, ChevronRight, ZoomIn, X, ArrowLeft } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";

export default function Prototype() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data } = useAppData();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  
  const project = data.projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">项目未找到</h1>
          <Link to="/project" className="text-primary hover:underline">返回项目列表</Link>
        </div>
      </div>
    );
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? project.prototypes.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === project.prototypes.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="py-24 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Link to={`/project/${projectId}`} className="text-text-secondary hover:text-text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-text-muted text-sm">{project.name}</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Layout className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">原型展示</h1>
              <p className="text-text-secondary mt-2">产品界面原型和设计稿</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        {project.prototypes.length > 0 ? (
          <>
            <div className="card overflow-hidden">
              <div className="relative aspect-video bg-surface-light">
                <img
                  src={project.prototypes[currentIndex].imageUrl}
                  alt={project.prototypes[currentIndex].title}
                  className={`w-full h-full object-cover transition-transform duration-300 ${isZoomed ? "scale-150" : "scale-100"}`}
                  onClick={() => setIsZoomed(!isZoomed)}
                />
                
                <button
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/80 flex items-center justify-center text-text-primary hover:bg-surface-lighter transition-colors"
                  onClick={() => setIsZoomed(!isZoomed)}
                >
                  {isZoomed ? <X className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
                </button>

                <button className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-surface/80 flex items-center justify-center text-text-primary hover:bg-surface-lighter transition-colors" onClick={goToPrevious}>
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-surface/80 flex items-center justify-center text-text-primary hover:bg-surface-lighter transition-colors" onClick={goToNext}>
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  {project.prototypes.map((_, index) => (
                    <button key={index} className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex ? "bg-primary" : "bg-text-muted"}`} onClick={() => setCurrentIndex(index)} />
                  ))}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-text-primary">{project.prototypes[currentIndex].title}</h3>
                    <p className="text-text-secondary mt-1">{project.prototypes[currentIndex].description}</p>
                  </div>
                  <span className="badge-primary">{project.prototypes[currentIndex].version}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {project.prototypes.map((proto, index) => (
                <button key={proto.id} className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all ${index === currentIndex ? "border-primary" : "border-border hover:border-border-light"}`} onClick={() => setCurrentIndex(index)}>
                  <img src={proto.imageUrl} alt={proto.title} className="w-full h-full object-cover" />
                  {index === currentIndex && <div className="absolute inset-0 bg-primary/20" />}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                    <p className="text-white text-xs font-medium truncate">{proto.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-24">
            <Layout className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">暂无原型展示</h3>
            <p className="text-text-secondary">前往管理后台添加原型图片</p>
          </div>
        )}
      </div>
    </div>
  );
}
