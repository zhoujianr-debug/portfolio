import { useParams, Link } from "react-router-dom";
import { RefreshCw, AlertCircle, Lightbulb, CheckCircle, ArrowLeft } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";

export default function Review() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data } = useAppData();
  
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
              <RefreshCw className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">复盘总结</h1>
              <p className="text-text-secondary mt-2">项目回顾、问题分析、经验教训和改进方案</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        {project.reviewItems.length > 0 ? (
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border hidden sm:block" />

            <div className="space-y-8">
              {project.reviewItems.map((item, index) => (
                <div key={item.id} className="relative">
                  <div className="absolute left-4 sm:left-4 w-4 h-4 rounded-full bg-primary border-4 border-[#09090b] z-10" />

                  <div className="sm:ml-16 card p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="badge-primary">Phase {index + 1}</span>
                      <h3 className="text-xl font-semibold text-text-primary">{item.title}</h3>
                    </div>

                    <p className="text-text-secondary mb-6 leading-relaxed">{item.content}</p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-surface-light rounded-xl p-4 border border-border">
                        <div className="flex items-center gap-2 mb-3">
                          <AlertCircle className="w-5 h-5 text-orange-400" />
                          <h4 className="font-semibold text-text-primary">经验教训</h4>
                        </div>
                        <ul className="space-y-2">
                          {item.lessonsLearned.map((lesson, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-text-secondary text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-surface-light rounded-xl p-4 border border-border">
                        <div className="flex items-center gap-2 mb-3">
                          <Lightbulb className="w-5 h-5 text-yellow-400" />
                          <h4 className="font-semibold text-text-primary">改进方案</h4>
                        </div>
                        <ul className="space-y-2">
                          {item.improvements.map((improvement, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-text-secondary text-sm">
                              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              {improvement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-24">
            <RefreshCw className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">暂无复盘总结</h3>
            <p className="text-text-secondary">前往管理后台添加复盘内容</p>
          </div>
        )}
      </div>
    </div>
  );
}
