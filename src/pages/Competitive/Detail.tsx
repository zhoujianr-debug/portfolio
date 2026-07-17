import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BarChart3, ShieldCheck, AlertTriangle, TrendingUp } from "lucide-react";
import { useAppData } from "@/contexts/AppContext";
import AttachmentList from "@/components/AttachmentList";

export default function Detail() {
  const { id } = useParams();
  const { data } = useAppData();
  const report = data.competitiveReports.find((r) => r.id === id);

  if (!report) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">报告未找到</h1>
          <Link to="/competitive" className="text-primary hover:underline">
            返回列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="py-24 md:py-32 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
              <BarChart3 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">{report.title}</h1>
              <p className="text-text-secondary mt-2">发布于 {report.createdAt}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-center gap-2 mb-8">
          <Link
            to="/competitive"
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回报告列表
          </Link>
        </div>

        <div className="card p-6 mb-8">
          <h2 className="text-lg font-semibold text-text-primary mb-4">报告摘要</h2>
          <p className="text-text-secondary leading-relaxed">{report.summary}</p>
        </div>

        <div className="card overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary">竞品对比分析</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-light">
                  <th className="p-4 text-left text-text-primary font-semibold">竞品</th>
                  <th className="p-4 text-left text-text-primary font-semibold">市场份额</th>
                  <th className="p-4 text-left text-text-primary font-semibold">优势</th>
                  <th className="p-4 text-left text-text-primary font-semibold">劣势</th>
                </tr>
              </thead>
              <tbody>
                {report.competitors.map((competitor) => (
                  <tr key={competitor.id} className="border-t border-border">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                          <span className="text-secondary font-bold text-sm">
                            {competitor.name.charAt(0)}
                          </span>
                        </div>
                        <span className="text-text-primary font-medium">{competitor.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="text-text-primary font-medium">{competitor.marketShare}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary text-sm">{competitor.strength}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary text-sm">{competitor.weakness}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 p-6 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-xl border border-secondary/20">
          <h3 className="text-lg font-semibold text-text-primary mb-2">分析结论</h3>
          <p className="text-text-secondary">
            根据以上竞品分析，我们可以看到市场上已有多个成熟的解决方案。
            我们的差异化策略应该聚焦于中小卖家的需求，提供更简洁易用的产品体验和更具竞争力的价格。
          </p>
        </div>

        {report.attachments && report.attachments.length > 0 && (
          <div className="mt-8">
            <AttachmentList attachments={report.attachments} />
          </div>
        )}
      </div>
    </div>
  );
}
