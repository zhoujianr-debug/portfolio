import { useState } from "react";
import { Link } from "react-router-dom";
import { Lightbulb, ArrowRight, Calendar, Tag } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";

export default function Thoughts() {
  const { data } = useAppData();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = [...new Set(data.thoughts.flatMap((t) => t.tags))];

  const filteredThoughts = selectedTag
    ? data.thoughts.filter((t) => t.tags.includes(selectedTag))
    : data.thoughts;

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="py-24 md:py-32 bg-gradient-to-br from-accent/5 via-transparent to-primary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <Lightbulb className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">个人思考</h1>
              <p className="text-text-secondary mt-2">分享产品思维、工作经验和行业洞察</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedTag === null
                ? "bg-primary text-white"
                : "bg-surface-light border border-border text-text-secondary hover:text-text-primary"
            }`}
            onClick={() => setSelectedTag(null)}
          >
            全部
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedTag === tag
                  ? "bg-primary text-white"
                  : "bg-surface-light border border-border text-text-secondary hover:text-text-primary"
              }`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredThoughts.map((thought) => (
            <Link
              key={thought.id}
              to={`/thoughts/${thought.id}`}
              className="group block card p-6 hover:border-primary/50 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {thought.title}
                  </h3>
                  <p className="text-text-secondary mb-4 line-clamp-2">{thought.content}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-text-muted text-sm">
                      <Calendar className="w-4 h-4" />
                      {thought.createdAt}
                    </div>
                    <div className="flex items-center gap-2">
                      {thought.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="ml-4 text-text-muted group-hover:text-primary transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredThoughts.length === 0 && (
          <div className="text-center py-12">
            <Lightbulb className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-muted">暂无相关文章</p>
          </div>
        )}
      </div>
    </div>
  );
}
