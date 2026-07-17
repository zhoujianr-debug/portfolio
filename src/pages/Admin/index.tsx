import { useState } from "react";
import { useAppData } from "@/contexts/AppContext";
import { Download, RotateCcw, Eye, FolderKanban, Target, Lightbulb, User, Save, Plus, ChevronRight, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import FormField from "@/components/admin/FormField";
import Input from "@/components/admin/Input";
import TextArea from "@/components/admin/TextArea";
import Select from "@/components/admin/Select";
import Button from "@/components/admin/Button";
import ListEditor from "@/components/admin/ListEditor";
import ImageUploader from "@/components/admin/ImageUploader";
import FileUploader from "@/components/admin/FileUploader";
import { Project } from "@/data/mockData";

type AdminTab = "profile" | { type: "project"; id: string } | "competitive" | "thoughts";

export default function Admin() {
  const { data, updateData, resetData, exportData } = useAppData();
  const [activeTab, setActiveTab] = useState<AdminTab>({ type: "project", id: data.projects[0]?.id || "" });
  const [saved, setSaved] = useState(false);

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const content = exportData();
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mockData.ts";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const updateProject = (projectId: string, updater: (project: Project) => Project) => {
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? updater(p) : p)),
    }));
    showSaved();
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: "新项目",
      description: "",
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      status: "规划中",
      teamSize: 1,
      role: "产品经理",
      techStack: [],
      coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20product%20dashboard%20dark%20theme%20minimal&image_size=landscape_16_9",
      researchDocs: [],
      prototypes: [],
      iterationData: [],
      reviewItems: [],
    };
    updateData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
    setActiveTab({ type: "project", id: newProject.id });
    showSaved();
  };

  const isActiveProject = (tab: AdminTab, id: string): boolean => {
    return typeof tab === "object" && tab !== null && tab.type === "project" && tab.id === id;
  };

  const getActiveProjectId = (tab: AdminTab): string | null => {
    return typeof tab === "object" && tab !== null && tab.type === "project" ? tab.id : null;
  };

  const deleteProject = (projectId: string) => {
    if (confirm("确定要删除这个项目吗？此操作不可恢复。")) {
      updateData((prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== projectId),
      }));
      if (isActiveProject(activeTab, projectId)) {
        const remaining = data.projects.filter((p) => p.id !== projectId);
        setActiveTab(remaining.length > 0 ? { type: "project", id: remaining[0].id } : "profile");
      }
      showSaved();
    }
  };

  const activeProjectId = getActiveProjectId(activeTab);
  const activeProject = activeProjectId ? data.projects.find((p) => p.id === activeProjectId) : null;

  const renderProfileTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary">个人资料</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="md:col-span-1">
          <ImageUploader
            label="头像"
            description="上传个人头像，支持拖拽上传"
            value={data.profile.avatar}
            onChange={(url) => {
              updateData((prev) => ({
                ...prev,
                profile: { ...prev.profile, avatar: url },
              }));
              showSaved();
            }}
          />
        </div>
        
        <div className="md:col-span-1 space-y-6">
          <FormField label="姓名">
            <Input
              value={data.profile.name}
              onChange={(e) => {
                updateData((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, name: e.target.value },
                }));
                showSaved();
              }}
              placeholder="输入你的姓名"
            />
          </FormField>
          
          <FormField label="职位/头衔">
            <Input
              value={data.profile.title}
              onChange={(e) => {
                updateData((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, title: e.target.value },
                }));
                showSaved();
              }}
              placeholder="如：产品经理 · 出海业务专家"
            />
          </FormField>
          
          <FormField label="邮箱">
            <Input
              type="email"
              value={data.profile.email}
              onChange={(e) => {
                updateData((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, email: e.target.value },
                }));
                showSaved();
              }}
              placeholder="your@email.com"
            />
          </FormField>
        </div>
        
        <FormField label="首页标题" className="md:col-span-2">
          <Input
            value={data.profile.shortBio}
            onChange={(e) => {
              updateData((prev) => ({
                ...prev,
                profile: { ...prev.profile, shortBio: e.target.value },
              }));
              showSaved();
            }}
            placeholder="如：打造有价值的产品体验"
          />
        </FormField>
        
        <FormField label="个人简介" className="md:col-span-2">
          <TextArea
            value={data.profile.bio}
            onChange={(e) => {
              updateData((prev) => ({
                ...prev,
                profile: { ...prev.profile, bio: e.target.value },
              }));
              showSaved();
            }}
            rows={4}
            placeholder="输入个人简介，会显示在首页"
          />
        </FormField>
        
        <FormField label="职业标签" description="用逗号分隔" className="md:col-span-2">
          <Input
            value={data.skillTags.join(", ")}
            onChange={(e) => {
              updateData((prev) => ({
                ...prev,
                skillTags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
              }));
              showSaved();
            }}
            placeholder="产品经理，出海业务，数据分析"
          />
        </FormField>
      </div>
    </div>
  );

  const renderProjectTab = (project: Project) => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-text-primary">{project.name}</h2>
        <Button variant="danger" onClick={() => deleteProject(project.id)}>
          <Trash2 className="w-4 h-4" />
          删除项目
        </Button>
      </div>

      {/* 基本信息 */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">基本信息</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <FormField label="项目名称">
            <Input
              value={project.name}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, name: e.target.value }))}
            />
          </FormField>
          <FormField label="项目状态">
            <Select
              value={project.status}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, status: e.target.value }))}
            >
              <option value="已上线">已上线</option>
              <option value="开发中">开发中</option>
              <option value="规划中">规划中</option>
              <option value="已下线">已下线</option>
            </Select>
          </FormField>
          <FormField label="角色">
            <Input
              value={project.role}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, role: e.target.value }))}
            />
          </FormField>
          <FormField label="团队规模">
            <Input
              type="number"
              value={project.teamSize}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, teamSize: Number(e.target.value) }))}
            />
          </FormField>
          <FormField label="开始日期">
            <Input
              type="date"
              value={project.startDate}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, startDate: e.target.value }))}
            />
          </FormField>
          <FormField label="结束日期">
            <Input
              type="date"
              value={project.endDate}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, endDate: e.target.value }))}
            />
          </FormField>
          <FormField label="封面图片链接" className="md:col-span-2">
            <Input
              value={project.coverImage}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, coverImage: e.target.value }))}
              placeholder="输入封面图片 URL"
            />
          </FormField>
          <FormField label="技术栈" className="md:col-span-2">
            <Input
              value={project.techStack.join(", ")}
              onChange={(e) => updateProject(project.id, (p) => ({
                ...p,
                techStack: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
              }))}
              placeholder="React, Node.js, PostgreSQL"
            />
          </FormField>
          <FormField label="项目描述" className="md:col-span-2">
            <TextArea
              value={project.description}
              onChange={(e) => updateProject(project.id, (p) => ({ ...p, description: e.target.value }))}
              rows={4}
              placeholder="简要描述项目背景、目标和价值"
            />
          </FormField>
        </div>
      </div>

      {/* 调研文档 */}
      <div className="card p-6">
        <ListEditor
          title="调研文档"
          items={project.researchDocs}
          onChange={(items) => updateProject(project.id, (p) => ({ ...p, researchDocs: items }))}
            createEmptyItem={() => ({
            id: Date.now().toString(),
            title: "新调研文档",
            type: "市场分析",
            content: "",
            createdAt: new Date().toISOString().split("T")[0],
            attachments: [],
          })}
          getItemTitle={(item) => item.title}
          renderForm={(item, _, onUpdate) => (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <FormField label="标题">
                  <Input value={item.title} onChange={(e) => onUpdate({ ...item, title: e.target.value })} />
                </FormField>
                <FormField label="类型">
                  <Input value={item.type} onChange={(e) => onUpdate({ ...item, type: e.target.value })} placeholder="如：市场分析、用户研究" />
                </FormField>
              </div>
              <FormField label="创建日期">
                <Input type="date" value={item.createdAt} onChange={(e) => onUpdate({ ...item, createdAt: e.target.value })} />
              </FormField>
              <FormField label="内容">
                <TextArea value={item.content} onChange={(e) => onUpdate({ ...item, content: e.target.value })} rows={6} placeholder="输入调研文档内容..." />
              </FormField>
              <FileUploader attachments={item.attachments || []} onChange={(attachments) => onUpdate({ ...item, attachments })} />
            </div>
          )}
        />
      </div>

      {/* 原型展示 */}
      <div className="card p-6">
        <ListEditor
          title="原型展示"
          items={project.prototypes}
          onChange={(items) => updateProject(project.id, (p) => ({ ...p, prototypes: items }))}
          createEmptyItem={() => ({
            id: Date.now().toString(),
            title: "新原型",
            imageUrl: "",
            version: "v1.0",
            description: "",
            createdAt: new Date().toISOString().split("T")[0],
          })}
          getItemTitle={(item) => item.title}
          renderForm={(item, _, onUpdate) => (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <FormField label="标题">
                  <Input value={item.title} onChange={(e) => onUpdate({ ...item, title: e.target.value })} />
                </FormField>
                <FormField label="版本">
                  <Input value={item.version} onChange={(e) => onUpdate({ ...item, version: e.target.value })} placeholder="v1.0" />
                </FormField>
              </div>
              <FormField label="图片链接">
                <Input value={item.imageUrl} onChange={(e) => onUpdate({ ...item, imageUrl: e.target.value })} placeholder="输入图片 URL" />
              </FormField>
              <FormField label="创建日期">
                <Input type="date" value={item.createdAt} onChange={(e) => onUpdate({ ...item, createdAt: e.target.value })} />
              </FormField>
              <FormField label="描述">
                <TextArea value={item.description} onChange={(e) => onUpdate({ ...item, description: e.target.value })} rows={3} placeholder="描述这个原型..." />
              </FormField>
            </div>
          )}
        />
      </div>

      {/* 迭代数据 */}
      <div className="card p-6">
        <ListEditor
          title="迭代数据"
          items={project.iterationData}
          onChange={(items) => updateProject(project.id, (p) => ({ ...p, iterationData: items }))}
          createEmptyItem={() => ({
            id: Date.now().toString(),
            metricName: "注册用户数",
            value: 0,
            date: "2024-01",
            unit: "人",
          })}
          getItemTitle={(item) => `${item.date} - ${item.metricName}`}
          renderForm={(item, _, onUpdate) => (
            <div className="grid md:grid-cols-2 gap-4">
              <FormField label="指标名称">
                <Input value={item.metricName} onChange={(e) => onUpdate({ ...item, metricName: e.target.value })} placeholder="如：注册用户数" />
              </FormField>
              <FormField label="数值">
                <Input type="number" value={item.value} onChange={(e) => onUpdate({ ...item, value: Number(e.target.value) })} />
              </FormField>
              <FormField label="日期">
                <Input value={item.date} onChange={(e) => onUpdate({ ...item, date: e.target.value })} placeholder="如：2024-01" />
              </FormField>
              <FormField label="单位">
                <Input value={item.unit} onChange={(e) => onUpdate({ ...item, unit: e.target.value })} placeholder="人、%" />
              </FormField>
            </div>
          )}
        />
      </div>

      {/* 复盘总结 */}
      <div className="card p-6">
        <ListEditor
          title="复盘总结"
          items={project.reviewItems}
          onChange={(items) => updateProject(project.id, (p) => ({ ...p, reviewItems: items }))}
          createEmptyItem={() => ({
            id: Date.now().toString(),
            title: "新阶段复盘",
            content: "",
            lessonsLearned: [""],
            improvements: [""],
          })}
          getItemTitle={(item) => item.title}
          renderForm={(item, _, onUpdate) => (
            <div className="space-y-4">
              <FormField label="阶段标题">
                <Input value={item.title} onChange={(e) => onUpdate({ ...item, title: e.target.value })} />
              </FormField>
              <FormField label="阶段内容">
                <TextArea value={item.content} onChange={(e) => onUpdate({ ...item, content: e.target.value })} rows={4} placeholder="描述这个阶段的背景和主要工作" />
              </FormField>
              <FormField label="经验教训" description="每行一条">
                <TextArea
                  value={item.lessonsLearned.join("\n")}
                  onChange={(e) => onUpdate({ ...item, lessonsLearned: e.target.value.split("\n").filter(Boolean) })}
                  rows={4}
                />
              </FormField>
              <FormField label="改进方案" description="每行一条">
                <TextArea
                  value={item.improvements.join("\n")}
                  onChange={(e) => onUpdate({ ...item, improvements: e.target.value.split("\n").filter(Boolean) })}
                  rows={4}
                />
              </FormField>
            </div>
          )}
        />
      </div>
    </div>
  );

  const renderCompetitiveTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary">竞品分析报告</h2>
      <ListEditor
        title="报告列表"
        items={data.competitiveReports}
        onChange={(items) => {
          updateData((prev) => ({ ...prev, competitiveReports: items }));
          showSaved();
        }}
        createEmptyItem={() => ({
          id: Date.now().toString(),
          title: "新竞品分析报告",
          industry: "",
          createdAt: new Date().toISOString().split("T")[0],
          summary: "",
          competitors: [{ id: "1", name: "", strength: "", weakness: "", marketShare: "" }],
          attachments: [],
        })}
        getItemTitle={(item) => item.title}
        renderForm={(item, _, onUpdate) => (
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField label="报告标题">
                <Input value={item.title} onChange={(e) => onUpdate({ ...item, title: e.target.value })} />
              </FormField>
              <FormField label="行业">
                <Input value={item.industry} onChange={(e) => onUpdate({ ...item, industry: e.target.value })} placeholder="如：跨境电商" />
              </FormField>
            </div>
            <FormField label="发布日期">
              <Input type="date" value={item.createdAt} onChange={(e) => onUpdate({ ...item, createdAt: e.target.value })} />
            </FormField>
            <FormField label="报告摘要">
              <TextArea value={item.summary} onChange={(e) => onUpdate({ ...item, summary: e.target.value })} rows={3} />
            </FormField>
            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-semibold text-text-primary mb-4">竞品列表</h4>
              <div className="space-y-4">
                {item.competitors.map((competitor, cIndex) => (
                  <div key={competitor.id} className="p-4 rounded-xl bg-surface-light border border-border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">竞品 {cIndex + 1}</span>
                      <button className="text-text-muted hover:text-red-400 text-sm" onClick={() => {
                        const newCompetitors = item.competitors.filter((_, i) => i !== cIndex);
                        onUpdate({ ...item, competitors: newCompetitors });
                      }}>删除</button>
                    </div>
                    <Input value={competitor.name} onChange={(e) => {
                      const nc = [...item.competitors]; nc[cIndex] = { ...competitor, name: e.target.value }; onUpdate({ ...item, competitors: nc });
                    }} placeholder="竞品名称" />
                    <Input value={competitor.marketShare} onChange={(e) => {
                      const nc = [...item.competitors]; nc[cIndex] = { ...competitor, marketShare: e.target.value }; onUpdate({ ...item, competitors: nc });
                    }} placeholder="市场份额" />
                    <TextArea value={competitor.strength} onChange={(e) => {
                      const nc = [...item.competitors]; nc[cIndex] = { ...competitor, strength: e.target.value }; onUpdate({ ...item, competitors: nc });
                    }} rows={2} placeholder="优势" />
                    <TextArea value={competitor.weakness} onChange={(e) => {
                      const nc = [...item.competitors]; nc[cIndex] = { ...competitor, weakness: e.target.value }; onUpdate({ ...item, competitors: nc });
                    }} rows={2} placeholder="劣势" />
                  </div>
                ))}
                <Button variant="outline" onClick={() => onUpdate({ ...item, competitors: [...item.competitors, { id: Date.now().toString(), name: "", strength: "", weakness: "", marketShare: "" }] })}>
                  添加竞品
                </Button>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <FileUploader attachments={item.attachments || []} onChange={(attachments) => onUpdate({ ...item, attachments })} />
            </div>
          </div>
        )}
      />
    </div>
  );

  const renderThoughtsTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary">个人思考</h2>
      <ListEditor
        title="文章列表"
        items={data.thoughts}
        onChange={(items) => {
          updateData((prev) => ({ ...prev, thoughts: items }));
          showSaved();
        }}
        createEmptyItem={() => ({
          id: Date.now().toString(),
          title: "新文章",
          content: "",
          tags: [],
          createdAt: new Date().toISOString().split("T")[0],
          attachments: [],
        })}
        getItemTitle={(item) => item.title}
        renderForm={(item, _, onUpdate) => (
          <div className="space-y-4">
            <FormField label="文章标题">
              <Input value={item.title} onChange={(e) => onUpdate({ ...item, title: e.target.value })} />
            </FormField>
            <div className="grid md:grid-cols-2 gap-4">
              <FormField label="发布日期">
                <Input type="date" value={item.createdAt} onChange={(e) => onUpdate({ ...item, createdAt: e.target.value })} />
              </FormField>
              <FormField label="标签">
                <Input value={item.tags.join(", ")} onChange={(e) => onUpdate({ ...item, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })} placeholder="用逗号分隔" />
              </FormField>
            </div>
            <FormField label="文章内容">
              <TextArea value={item.content} onChange={(e) => onUpdate({ ...item, content: e.target.value })} rows={8} placeholder="输入文章内容..." />
            </FormField>
            <FileUploader attachments={item.attachments || []} onChange={(attachments) => onUpdate({ ...item, attachments })} />
          </div>
        )}
      />
    </div>
  );

  const tabContent = activeTab === "profile" ? renderProfileTab()
    : activeTab === "competitive" ? renderCompetitiveTab()
    : activeTab === "thoughts" ? renderThoughtsTab()
    : activeProject ? renderProjectTab(activeProject)
    : renderProfileTab();

  const currentProjectId = getActiveProjectId(activeTab);

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">内容管理后台</h1>
              <p className="text-text-secondary mt-1">编辑作品集的所有内容，修改会自动保存</p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/" target="_blank" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-text-secondary hover:text-text-primary transition-colors">
                <Eye className="w-4 h-4" />
                预览网站
              </Link>
              <Button variant="outline" onClick={resetData}>
                <RotateCcw className="w-4 h-4" />
                重置
              </Button>
              <Button variant="primary" onClick={handleExport}>
                <Download className="w-4 h-4" />
                导出数据
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <nav className="space-y-1 sticky top-24">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "profile" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"}`}
              >
                <User className="w-4 h-4" />
                个人资料
              </button>

              <div className="pt-4 pb-2">
                <div className="flex items-center justify-between px-4 mb-2">
                  <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">项目</span>
                  <button onClick={addProject} className="text-primary hover:text-primary-hover text-xs flex items-center gap-1">
                    <Plus className="w-3 h-3" />
                    添加
                  </button>
                </div>
              </div>

              {data.projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setActiveTab({ type: "project", id: project.id })}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${currentProjectId === project.id ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"}`}
                >
                  <div className="flex items-center gap-3">
                    <FolderKanban className="w-4 h-4" />
                    <span className="truncate">{project.name}</span>
                  </div>
                  <ChevronRight className={`w-3 h-3 transition-transform ${currentProjectId === project.id ? "rotate-90" : ""}`} />
                </button>
              ))}

              <div className="pt-4 pb-2">
                <span className="text-xs font-semibold text-text-muted uppercase tracking-wider px-4">其他</span>
              </div>

              <button
                onClick={() => setActiveTab("competitive")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "competitive" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"}`}
              >
                <Target className="w-4 h-4" />
                竞品分析
              </button>

              <button
                onClick={() => setActiveTab("thoughts")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "thoughts" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"}`}
              >
                <Lightbulb className="w-4 h-4" />
                个人思考
              </button>
            </nav>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="card p-6 md:p-8">
              {tabContent}
            </div>
          </main>
        </div>
      </div>

      {saved && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-primary text-white shadow-lg animate-fade-in">
          <Save className="w-4 h-4" />
          已自动保存
        </div>
      )}
    </div>
  );
}
