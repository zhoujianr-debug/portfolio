import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Star, Clock, Users, TrendingUp, ChevronRight } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";

export default function Home() {
  const { data } = useAppData();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const featuredProject = data.projects[0];

  return (
    <div className="min-h-screen bg-[#09090b]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
          style={{ transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)` }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-32">
          <div className="text-center">
            <div className="flex flex-col items-center gap-6">
              {data.profile.avatar && (
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg shadow-primary/20 animate-fade-in">
                  <img
                    src={data.profile.avatar}
                    alt={data.profile.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light border border-border mb-4 animate-fade-in">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-text-secondary">{data.profile.title}</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
                <span className="text-text-primary">{data.profile.name}</span>
                <br />
                <span className="gradient-text">{data.profile.shortBio}</span>
              </h1>

              <p className="text-xl text-text-secondary max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '200ms' }}>
                {data.profile.bio}
              </p>

              <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
                <Link to="/project" className="btn-primary">
                  查看项目作品
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/thoughts" className="btn-secondary">
                  阅读个人思考
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '400ms' }}>
                {data.skillTags.map((tag) => (
                  <div key={tag} className="badge">{tag}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-text-muted">向下滚动</span>
            <div className="w-6 h-10 rounded-full border-2 border-text-muted flex justify-center pt-2">
              <div className="w-1.5 h-3 rounded-full bg-text-muted animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                项目作品
              </h2>
              <p className="text-text-secondary">
                共 {data.projects.length} 个项目，深入了解我的核心作品
              </p>
            </div>
            <Link to="/project" className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium transition-colors mt-4 md:mt-0">
              查看全部项目
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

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

                  <div className={`absolute inset-0 rounded-2xl border-2 border-white/0 group-hover:border-primary/50 transition-all duration-300 pointer-events-none`} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project Stats */}
      {featuredProject && (
        <section className="section-padding bg-gradient-to-b from-[#09090b] to-surface">
          <div className="container-wide">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                精选项目亮点
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                {featuredProject.name} 的核心数据和成果展示
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={featuredProject.coverImage}
                    alt={featuredProject.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-surface-light border border-border">
                    <div className="text-3xl font-bold text-primary mb-2">12K+</div>
                    <div className="text-text-secondary">注册用户</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-surface-light border border-border">
                    <div className="text-3xl font-bold text-secondary mb-2">16.8%</div>
                    <div className="text-text-secondary">付费转化率</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-text-primary">核心功能</h3>
                  <div className="space-y-3">
                    {['智能选品分析', '广告投放优化', '物流追踪管理', '数据报表中心'].map((feature) => (
                      <div key={feature} className="flex items-center gap-3 p-4 rounded-xl bg-surface-light border border-border/50">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-text-primary">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link to={`/project/${featuredProject.id}`} className="btn-primary w-full justify-center">
                  深入了解项目详情
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recent Content Section */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">最新思考</h2>
              <p className="text-text-secondary mb-8">分享产品思维、工作经验和行业洞察</p>
              <div className="space-y-4">
                {data.thoughts.slice(0, 3).map((thought) => (
                  <Link
                    key={thought.id}
                    to={`/thoughts/${thought.id}`}
                    className="group flex items-start gap-4 p-4 rounded-2xl bg-surface-light border border-border hover:border-primary/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold">{thought.title.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                        {thought.title}
                      </h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {thought.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 rounded-md bg-surface-lighter text-xs text-text-muted">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </Link>
                ))}
              </div>
              <Link to="/thoughts" className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium mt-6">
                查看更多文章
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">竞品分析</h2>
              <p className="text-text-secondary mb-8">深入分析行业竞品，洞察市场机会</p>
              <div className="space-y-4">
                {data.competitiveReports.slice(0, 3).map((report, index) => (
                  <Link
                    key={report.id}
                    to={`/competitive/${report.id}`}
                    className="group flex items-start gap-4 p-4 rounded-2xl bg-surface-light border border-border hover:border-secondary/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-secondary font-bold">{index + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-text-primary group-hover:text-secondary transition-colors">
                        {report.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-0.5 rounded-md bg-surface-lighter text-xs text-text-muted">
                          {report.industry}
                        </span>
                        <span className="text-xs text-text-muted">{report.createdAt}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-secondary group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </Link>
                ))}
              </div>
              <Link to="/competitive" className="inline-flex items-center gap-2 text-secondary hover:text-pink-300 font-medium mt-6">
                查看更多报告
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary/10 via-transparent to-secondary/10">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center p-12 rounded-3xl bg-surface-light border border-border">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              准备好开始了吗？
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              深入了解我的作品，或者直接联系我探讨合作机会
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/project" className="btn-primary">
                探索完整作品
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href={`mailto:${data.profile.email}`} className="btn-outline">
                联系我
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
