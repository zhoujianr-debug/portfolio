import { useParams, Link } from "react-router-dom";
import { BarChart2, TrendingUp, Users, CreditCard, Repeat, ArrowLeft } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAppData } from "@/contexts/AppContext";

export default function Data() {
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

  const userData = project.iterationData.filter((d) => d.metricName === "注册用户数");
  const activeData = project.iterationData.filter((d) => d.metricName === "月活跃用户");
  const conversionData = project.iterationData.filter((d) => d.metricName === "付费转化率");

  const stats = [
    { label: "总注册用户", value: "12,000+", change: "+833%", icon: Users },
    { label: "月活跃用户", value: "3,200", change: "+967%", icon: TrendingUp },
    { label: "付费转化率", value: "16.8%", change: "+97%", icon: CreditCard },
    { label: "用户留存率", value: "45%", change: "+15%", icon: Repeat },
  ];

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
              <BarChart2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary">迭代数据</h1>
              <p className="text-text-secondary mt-2">用户增长、留存、转化率等关键指标</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-text-muted text-sm">{stat.label}</p>
                <stat.icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                <span className="text-sm font-medium text-green-400">{stat.change}</span>
              </div>
            </div>
          ))}
        </div>

        {project.iterationData.length > 0 ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-6">用户增长趋势</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={userData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                      <XAxis dataKey="date" tick={{ fill: "#a1a1aa" }} />
                      <YAxis tick={{ fill: "#a1a1aa" }} />
                      <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#3f3f46", borderRadius: "12px" }} formatter={(value: number) => [`${value} 人`, "注册用户数"]} />
                      <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} dot={{ fill: "#22d3ee", strokeWidth: 2 }} activeDot={{ fill: "#22d3ee", strokeWidth: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-6">月活跃用户</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                      <XAxis dataKey="date" tick={{ fill: "#a1a1aa" }} />
                      <YAxis tick={{ fill: "#a1a1aa" }} />
                      <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#3f3f46", borderRadius: "12px" }} formatter={(value: number) => [`${value} 人`, "月活跃用户"]} />
                      <Bar dataKey="value" fill="#4ade80" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">付费转化率</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={conversionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                    <XAxis dataKey="date" tick={{ fill: "#a1a1aa" }} />
                    <YAxis tick={{ fill: "#a1a1aa" }} />
                    <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#3f3f46", borderRadius: "12px" }} formatter={(value: number) => [`${value}%`, "付费转化率"]} />
                    <Line type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} dot={{ fill: "#a855f7", strokeWidth: 2 }} activeDot={{ fill: "#a855f7", strokeWidth: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-24">
            <BarChart2 className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">暂无迭代数据</h3>
            <p className="text-text-secondary">前往管理后台添加数据指标</p>
          </div>
        )}
      </div>
    </div>
  );
}
