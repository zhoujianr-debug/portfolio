import { Link } from "react-router-dom";
import { LayoutDashboard, Calendar, Users, Code2, ArrowRight, Sparkles, Plus } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";

export default function ProjectList() {
  const { data } = useAppData();

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="relative py-24 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              项目作品
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              共 {data.projects.length} 个项目，涵盖从0到1的产品打造、竞品分析、数据优化等全链路经验
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className="group relative"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface-light">
                <img
                  src={project.coverImage}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <ArrowRight className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-white">
                    {project.status}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-2 py-1 rounded-md bg-white/10 text-xs text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 rounded-2xl border-2 border-white/0 group-hover:border-primary/50 transition-all duration-300 pointer-events-none" />
              </div>
            </Link>
          ))}
        </div>

        {data.projects.length === 0 && (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-full bg-surface-light flex items-center justify-center mx-auto mb-6">
              <LayoutDashboard className="w-10 h-10 text-text-muted" />
            </div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">暂无项目</h2>
            <p className="text-text-secondary mb-6">前往管理后台添加你的第一个项目</p>
            <Link to="/admin" className="btn-primary">
              <Plus className="w-5 h-5" />
              添加项目
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
