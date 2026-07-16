import { Link } from "react-router-dom";
import { BarChart3, ArrowRight, Calendar, Tag } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";

export default function Competitive() {
  const { data } = useAppData();

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="py-24 md:py-32 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
              <BarChart3 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">竞品分析报告</h1>
              <p className="text-text-secondary mt-2">深入分析行业竞品，洞察市场机会和竞争格局</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.competitiveReports.map((report) => (
            <Link
              key={report.id}
              to={`/competitive/${report.id}`}
              className="group card-elevated p-6 relative overflow-hidden"
            >
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <span className="badge-primary">
                    {report.industry}
                  </span>
                  <span className="inline-flex items-center gap-1 text-text-muted text-xs">
                    <Calendar className="w-3 h-3" />
                    {report.createdAt}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">{report.title}</h3>
                <p className="text-text-secondary text-sm mb-4 line-clamp-2">{report.summary}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-text-muted" />
                    <span className="text-text-muted text-sm">
                      {report.competitors.length} 个竞品
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-primary text-sm font-medium">
                    查看详情
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
