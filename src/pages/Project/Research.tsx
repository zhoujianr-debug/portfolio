import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FileSearch, ChevronDown, ChevronUp, Calendar, Tag, ArrowLeft } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";
import AttachmentList from "@/components/AttachmentList";

export default function Research() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data } = useAppData();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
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
              <FileSearch className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">调研文档</h1>
              <p className="text-text-secondary mt-2">市场调研、用户研究、需求分析等文档</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <div className="space-y-4">
          {project.researchDocs.map((doc) => (
            <div key={doc.id} className="card overflow-hidden">
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                onClick={() => setExpandedId(expandedId === doc.id ? null : doc.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <FileSearch className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary">{doc.title}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="inline-flex items-center gap-1 text-text-muted text-sm">
                        <Tag className="w-3 h-3" />
                        {doc.type}
                      </span>
                      <span className="inline-flex items-center gap-1 text-text-muted text-sm">
                        <Calendar className="w-3 h-3" />
                        {doc.createdAt}
                      </span>
                    </div>
                  </div>
                </div>
                {expandedId === doc.id ? (
                  <ChevronUp className="w-5 h-5 text-text-muted" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-text-muted" />
                )}
              </button>
              
              {expandedId === doc.id && (
                <div className="px-6 pb-6 pl-24 space-y-4">
                  <div className="bg-surface-light rounded-xl p-5 border border-border">
                    <p className="text-text-secondary leading-relaxed whitespace-pre-wrap">{doc.content}</p>
                  </div>
                  {doc.attachments && doc.attachments.length > 0 && (
                    <AttachmentList attachments={doc.attachments} />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {project.researchDocs.length === 0 && (
          <div className="text-center py-24">
            <FileSearch className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">暂无调研文档</h3>
            <p className="text-text-secondary">前往管理后台添加调研文档</p>
          </div>
        )}
      </div>
    </div>
  );
}
