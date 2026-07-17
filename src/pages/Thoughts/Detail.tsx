import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Lightbulb, Calendar } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";
import AttachmentList from "@/components/AttachmentList";

export default function Detail() {
  const { id } = useParams();
  const { data } = useAppData();
  const thought = data.thoughts.find((t) => t.id === id);

  if (!thought) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">文章未找到</h1>
          <Link to="/thoughts" className="text-primary hover:underline">
            返回列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="py-24 md:py-32 bg-gradient-to-br from-accent/5 via-transparent to-primary/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <Lightbulb className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">{thought.title}</h1>
              <p className="text-text-secondary mt-2">发布于 {thought.createdAt}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-center gap-2 mb-8">
          <Link
            to="/thoughts"
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回文章列表
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {thought.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <article className="card p-8">
          <div className="prose prose-invert max-w-none">
            <p className="text-xl text-text-secondary leading-relaxed mb-6">
              {thought.content}
            </p>
          </div>
          {thought.attachments && thought.attachments.length > 0 && (
            <div className="mt-6 pt-6 border-t border-border">
              <AttachmentList attachments={thought.attachments} />
            </div>
          )}
        </article>

        <div className="mt-8 flex items-center justify-between text-text-muted text-sm">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {thought.createdAt}
          </div>
          <div className="flex items-center gap-2">
            {thought.tags.map((tag) => (
              <span key={tag} className="text-primary">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
