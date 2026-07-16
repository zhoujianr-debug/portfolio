import { Link, useParams } from "react-router-dom";
import { FileSearch, Layout, BarChart2, RefreshCw, Calendar, Users, Code2, ArrowRight, Sparkles } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";

const navItems = [
  { path: "research", label: "调研文档", icon: FileSearch },
  { path: "prototype", label: "原型展示", icon: Layout },
  { path: "data", label: "迭代数据", icon: BarChart2 },
  { path: "review", label: "复盘总结", icon: RefreshCw },
];

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data } = useAppData();
  const project = data.projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">项目未找到</h1>
          <Link to="/project" className="text-primary hover:underline">
            返回项目列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="relative py-24 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light border border-border mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                {project.status}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
                {project.name}
              </h1>
              <p className="text-lg text-text-secondary mb-8 max-w-xl">
                {project.description}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-surface-light border border-border">
                  <Calendar className="w-5 h-5 text-primary mb-2" />
                  <p className="text-xs text-text-muted">项目周期</p>
                  <p className="text-lg font-semibold text-text-primary">
                    {new Date(project.startDate).getFullYear()}-{new Date(project.endDate).getFullYear()}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-light border border-border">
                  <Users className="w-5 h-5 text-primary mb-2" />
                  <p className="text-xs text-text-muted">团队规模</p>
                  <p className="text-lg font-semibold text-text-primary">{project.teamSize}人</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-light border border-border">
                  <Code2 className="w-5 h-5 text-primary mb-2" />
                  <p className="text-xs text-text-muted">技术栈</p>
                  <p className="text-lg font-semibold text-text-primary">{project.techStack[0] || '-'}</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-light border border-border">
                  <Sparkles className="w-5 h-5 text-primary mb-2" />
                  <p className="text-xs text-text-muted">角色</p>
                  <p className="text-lg font-semibold text-text-primary">{project.role}</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={project.coverImage}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary mb-4">项目模块</h2>
            <p className="text-text-secondary">深入了解项目的各个阶段和成果</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={`/project/${projectId}/${item.path}`}
                  className="group card-elevated p-6"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{item.label}</h3>
                  <div className="flex items-center gap-2 text-primary text-sm">
                    查看详情
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">项目概述</h3>
              <p className="text-text-secondary leading-relaxed">{project.description}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">技术栈</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-4 py-2 rounded-full bg-surface-lighter text-text-secondary text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
