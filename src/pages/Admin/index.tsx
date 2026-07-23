import { useState } from "react";
import { useAppData } from "@/contexts/AppContext";
import { Download, RotateCcw, Eye, FolderKanban, Target, Lightbulb, User, Save, Plus, ChevronRight, Trash2, ChevronDown, ChevronUp, FileText, Image as ImageIcon, BarChart3, MessageSquare, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import FormField from "@/components/admin/FormField";
import Input from "@/components/admin/Input";
import TextArea from "@/components/admin/TextArea";
import Select from "@/components/admin/Select";
import Button from "@/components/admin/Button";
import ImageUploader from "@/components/admin/ImageUploader";
import FileUploader from "@/components/admin/FileUploader";
import BlockEditor from "@/components/admin/BlockEditor";
import { Project } from "@/data/mockData";

type AdminTab = "profile" | { type: "project"; id: string } | "competitive" | "thoughts";
type ProjectSection = "overview" | "research" | "prototypes" | "data" | "review";

export default function Admin() {
  const { data, updateData, resetData, exportData } = useAppData();
  const [activeTab, setActiveTab] = useState<AdminTab>({ type: "project", id: data.projects[0]?.id || "" });
  const [activeSection, setActiveSection] = useState<ProjectSection>("overview");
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
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-8">
        <ImageIcon className="w-6 h-6 text-text-muted" />
        <h1 className="text-2xl font-bold text-text-primary">个人资料</h1>
      </div>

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
        
        <div className="md:col-span-2">
          <FormField label="个人简介">
            <div className="border border-border rounded-lg overflow-hidden">
              <BlockEditor
                blocks={[{ id: "bio", type: "paragraph", content: data.profile.bio }]}
                onChange={(blocks) => {
                  updateData((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, bio: blocks.map((b) => b.content).join("\n") },
                  }));
                  showSaved();
                }}
                placeholder="输入个人简介，会显示在首页"
              />
            </div>
          </FormField>
        </div>
        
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

  const renderProjectOverview = (project: Project) => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <FolderKanban className="w-6 h-6 text-text-muted" />
          <input
            type="text"
            value={project.name}
            onChange={(e) => updateProject(project.id, (p) => ({ ...p, name: e.target.value }))}
            className="text-2xl font-bold text-text-primary bg-transparent border-none outline-none"
            placeholder="项目名称"
          />
        </div>
        <Button variant="danger" onClick={() => deleteProject(project.id)} size="sm">
          <Trash2 className="w-4 h-4" />
          删除
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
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
        <FormField label="技术栈">
          <Input
            value={project.techStack.join(", ")}
            onChange={(e) => updateProject(project.id, (p) => ({
              ...p,
              techStack: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
            }))}
            placeholder="React, Node.js, PostgreSQL"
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
        <FormField label="封面图片" className="md:col-span-2">
          <Input
            value={project.coverImage}
            onChange={(e) => updateProject(project.id, (p) => ({ ...p, coverImage: e.target.value }))}
            placeholder="输入封面图片 URL"
          />
        </FormField>
        <div className="md:col-span-2">
          <FormField label="项目描述">
            <div className="border border-border rounded-lg overflow-hidden">
              <BlockEditor
                blocks={[{ id: "desc", type: "paragraph", content: project.description }]}
                onChange={(blocks) => {
                  updateProject(project.id, (p) => ({
                    ...p,
                    description: blocks.map((b) => b.content).join("\n"),
                  }));
                }}
                placeholder="简要描述项目背景、目标和价值"
              />
            </div>
          </FormField>
        </div>
      </div>
    </div>
  );

  const renderProjectResearch = (project: Project) => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <FileText className="w-6 h-6 text-text-muted" />
        <h1 className="text-2xl font-bold text-text-primary">调研文档</h1>
        <Button variant="outline" size="sm" onClick={() => {
          const newDoc = {
            id: Date.now().toString(),
            title: "新调研文档",
            type: "市场分析",
            content: "",
            createdAt: new Date().toISOString().split("T")[0],
            attachments: [],
          };
          updateProject(project.id, (p) => ({ ...p, researchDocs: [...p.researchDocs, newDoc] }));
        }}>
          <Plus className="w-4 h-4" />
          添加文档
        </Button>
      </div>

      {project.researchDocs.map((doc, index) => (
        <div key={doc.id} className="border border-border rounded-lg overflow-hidden">
          <div className="bg-surface-light px-4 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm text-text-muted">#{index + 1}</span>
              <Input
                value={doc.title}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  researchDocs: p.researchDocs.map((d) => (d.id === doc.id ? { ...d, title: e.target.value } : d)),
                }))}
                className="font-semibold text-text-primary bg-transparent border-none outline-none"
              />
              <Select
                value={doc.type}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  researchDocs: p.researchDocs.map((d) => (d.id === doc.id ? { ...d, type: e.target.value } : d)),
                }))}
                className="text-sm"
              >
                <option value="市场分析">市场分析</option>
                <option value="用户研究">用户研究</option>
                <option value="产品规划">产品规划</option>
                <option value="竞争研究">竞争研究</option>
                <option value="产品需求">产品需求</option>
                <option value="优化方案">优化方案</option>
                <option value="设计方案">设计方案</option>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-muted">{doc.createdAt}</span>
              <Button variant="ghost" size="sm" onClick={() => {
                updateProject(project.id, (p) => ({
                  ...p,
                  researchDocs: p.researchDocs.filter((d) => d.id !== doc.id),
                }));
              }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="p-4">
            <BlockEditor
              blocks={[{ id: `content-${doc.id}`, type: "paragraph", content: doc.content }]}
              onChange={(blocks) => {
                updateProject(project.id, (p) => ({
                  ...p,
                  researchDocs: p.researchDocs.map((d) => (
                    d.id === doc.id ? { ...d, content: blocks.map((b) => b.content).join("\n") } : d
                  )),
                }));
              }}
              placeholder="输入调研文档内容..."
            />
          </div>
          <div className="px-4 py-3 border-t border-border">
            <FileUploader
              attachments={doc.attachments || []}
              onChange={(attachments) => {
                updateProject(project.id, (p) => ({
                  ...p,
                  researchDocs: p.researchDocs.map((d) => (d.id === doc.id ? { ...d, attachments } : d)),
                }));
              }}
            />
          </div>
        </div>
      ))}

      {project.researchDocs.length === 0 && (
        <div className="py-12 text-center text-text-muted">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>暂无调研文档，点击上方按钮添加</p>
        </div>
      )}
    </div>
  );

  const renderProjectPrototypes = (project: Project) => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <ImageIcon className="w-6 h-6 text-text-muted" />
        <h1 className="text-2xl font-bold text-text-primary">原型展示</h1>
        <Button variant="outline" size="sm" onClick={() => {
          const newProto = {
            id: Date.now().toString(),
            title: "新原型",
            imageUrl: "",
            version: "v1.0",
            description: "",
            createdAt: new Date().toISOString().split("T")[0],
          };
          updateProject(project.id, (p) => ({ ...p, prototypes: [...p.prototypes, newProto] }));
        }}>
          <Plus className="w-4 h-4" />
          添加原型
        </Button>
      </div>

      {project.prototypes.map((proto) => (
        <div key={proto.id} className="border border-border rounded-lg overflow-hidden">
          <div className="bg-surface-light px-4 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Input
                value={proto.title}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  prototypes: p.prototypes.map((pr) => (pr.id === proto.id ? { ...pr, title: e.target.value } : pr)),
                }))}
                className="font-semibold text-text-primary bg-transparent border-none outline-none"
              />
              <span className="text-sm text-text-muted">{proto.version}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-muted">{proto.createdAt}</span>
              <Button variant="ghost" size="sm" onClick={() => {
                updateProject(project.id, (p) => ({
                  ...p,
                  prototypes: p.prototypes.filter((pr) => pr.id !== proto.id),
                }));
              }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="p-4 space-y-4">
            <FormField label="图片链接">
              <Input
                value={proto.imageUrl}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  prototypes: p.prototypes.map((pr) => (pr.id === proto.id ? { ...pr, imageUrl: e.target.value } : pr)),
                }))}
                placeholder="输入图片 URL"
              />
            </FormField>
            {proto.imageUrl && (
              <img src={proto.imageUrl} alt={proto.title} className="w-full rounded-lg" />
            )}
            <FormField label="描述">
              <TextArea
                value={proto.description}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  prototypes: p.prototypes.map((pr) => (pr.id === proto.id ? { ...pr, description: e.target.value } : pr)),
                }))}
                rows={3}
                placeholder="描述这个原型..."
              />
            </FormField>
          </div>
        </div>
      ))}

      {project.prototypes.length === 0 && (
        <div className="py-12 text-center text-text-muted">
          <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>暂无原型，点击上方按钮添加</p>
        </div>
      )}
    </div>
  );

  const renderProjectData = (project: Project) => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <BarChart3 className="w-6 h-6 text-text-muted" />
        <h1 className="text-2xl font-bold text-text-primary">迭代数据</h1>
        <Button variant="outline" size="sm" onClick={() => {
          const newData = {
            id: Date.now().toString(),
            metricName: "注册用户数",
            value: 0,
            date: "2024-01",
            unit: "人",
          };
          updateProject(project.id, (p) => ({ ...p, iterationData: [...p.iterationData, newData] }));
        }}>
          <Plus className="w-4 h-4" />
          添加数据
        </Button>
      </div>

      <div className="grid gap-4">
        {project.iterationData.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4 border border-border rounded-lg">
            <FormField label="指标" className="flex-1">
              <Input
                value={item.metricName}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  iterationData: p.iterationData.map((d) => (d.id === item.id ? { ...d, metricName: e.target.value } : d)),
                }))}
                placeholder="如：注册用户数"
              />
            </FormField>
            <FormField label="数值" className="w-32">
              <Input
                type="number"
                value={item.value}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  iterationData: p.iterationData.map((d) => (d.id === item.id ? { ...d, value: Number(e.target.value) } : d)),
                }))}
              />
            </FormField>
            <FormField label="单位" className="w-20">
              <Input
                value={item.unit}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  iterationData: p.iterationData.map((d) => (d.id === item.id ? { ...d, unit: e.target.value } : d)),
                }))}
                placeholder="人"
              />
            </FormField>
            <FormField label="日期" className="w-28">
              <Input
                value={item.date}
                onChange={(e) => updateProject(project.id, (p) => ({
                  ...p,
                  iterationData: p.iterationData.map((d) => (d.id === item.id ? { ...d, date: e.target.value } : d)),
                }))}
                placeholder="2024-01"
              />
            </FormField>
            <Button variant="ghost" size="sm" onClick={() => {
              updateProject(project.id, (p) => ({
                ...p,
                iterationData: p.iterationData.filter((d) => d.id !== item.id),
              }));
            }}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>

      {project.iterationData.length === 0 && (
        <div className="py-12 text-center text-text-muted">
          <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>暂无迭代数据，点击上方按钮添加</p>
        </div>
      )}
    </div>
  );

  const renderProjectReview = (project: Project) => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <MessageSquare className="w-6 h-6 text-text-muted" />
        <h1 className="text-2xl font-bold text-text-primary">复盘总结</h1>
        <Button variant="outline" size="sm" onClick={() => {
          const newReview = {
            id: Date.now().toString(),
            title: "新阶段复盘",
            content: "",
            lessonsLearned: [""],
            improvements: [""],
          };
          updateProject(project.id, (p) => ({ ...p, reviewItems: [...p.reviewItems, newReview] }));
        }}>
          <Plus className="w-4 h-4" />
          添加复盘
        </Button>
      </div>

      {project.reviewItems.map((review) => (
        <div key={review.id} className="border border-border rounded-lg overflow-hidden">
          <div className="bg-surface-light px-4 py-3 border-b border-border flex items-center justify-between">
            <Input
              value={review.title}
              onChange={(e) => updateProject(project.id, (p) => ({
                ...p,
                reviewItems: p.reviewItems.map((r) => (r.id === review.id ? { ...r, title: e.target.value } : r)),
              }))}
              className="font-semibold text-text-primary bg-transparent border-none outline-none"
            />
            <Button variant="ghost" size="sm" onClick={() => {
              updateProject(project.id, (p) => ({
                ...p,
                reviewItems: p.reviewItems.filter((r) => r.id !== review.id),
              }));
            }}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <div className="p-4 space-y-4">
            <FormField label="阶段内容">
              <div className="border border-border rounded-lg overflow-hidden">
                <BlockEditor
                  blocks={[{ id: `review-content-${review.id}`, type: "paragraph", content: review.content }]}
                  onChange={(blocks) => {
                    updateProject(project.id, (p) => ({
                      ...p,
                      reviewItems: p.reviewItems.map((r) => (
                        r.id === review.id ? { ...r, content: blocks.map((b) => b.content).join("\n") } : r
                      )),
                    }));
                  }}
                  placeholder="描述这个阶段的背景和主要工作"
                />
              </div>
            </FormField>
            <div className="grid md:grid-cols-2 gap-4">
              <FormField label="经验教训">
                <TextArea
                  value={review.lessonsLearned.join("\n")}
                  onChange={(e) => updateProject(project.id, (p) => ({
                    ...p,
                    reviewItems: p.reviewItems.map((r) => (
                      r.id === review.id ? { ...r, lessonsLearned: e.target.value.split("\n").filter(Boolean) } : r
                    )),
                  }))}
                  rows={4}
                  placeholder="每行一条经验教训"
                />
              </FormField>
              <FormField label="改进方案">
                <TextArea
                  value={review.improvements.join("\n")}
                  onChange={(e) => updateProject(project.id, (p) => ({
                    ...p,
                    reviewItems: p.reviewItems.map((r) => (
                      r.id === review.id ? { ...r, improvements: e.target.value.split("\n").filter(Boolean) } : r
                    )),
                  }))}
                  rows={4}
                  placeholder="每行一条改进方案"
                />
              </FormField>
            </div>
          </div>
        </div>
      ))}

      {project.reviewItems.length === 0 && (
        <div className="py-12 text-center text-text-muted">
          <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>暂无复盘总结，点击上方按钮添加</p>
        </div>
      )}
    </div>
  );

  const renderProjectTab = (project: Project) => {
    const sectionTabs: { key: ProjectSection; label: string; icon: typeof FolderKanban }[] = [
      { key: "overview", label: "概览", icon: FolderKanban },
      { key: "research", label: "调研文档", icon: FileText },
      { key: "prototypes", label: "原型展示", icon: ImageIcon },
      { key: "data", label: "迭代数据", icon: BarChart3 },
      { key: "review", label: "复盘总结", icon: MessageSquare },
    ];

    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-1 border-b border-border mb-6">
          {sectionTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveSection(tab.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeSection === tab.key
                    ? "text-primary border-b-2 border-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-auto">
          {activeSection === "overview" && renderProjectOverview(project)}
          {activeSection === "research" && renderProjectResearch(project)}
          {activeSection === "prototypes" && renderProjectPrototypes(project)}
          {activeSection === "data" && renderProjectData(project)}
          {activeSection === "review" && renderProjectReview(project)}
        </div>
      </div>
    );
  };

  const renderCompetitiveTab = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Target className="w-6 h-6 text-text-muted" />
        <h1 className="text-2xl font-bold text-text-primary">竞品分析报告</h1>
        <Button variant="outline" size="sm" onClick={() => {
          updateData((prev) => ({
            ...prev,
            competitiveReports: [...prev.competitiveReports, {
              id: Date.now().toString(),
              title: "新竞品分析报告",
              industry: "",
              createdAt: new Date().toISOString().split("T")[0],
              summary: "",
              competitors: [{ id: "1", name: "", strength: "", weakness: "", marketShare: "" }],
              attachments: [],
            }],
          }));
          showSaved();
        }}>
          <Plus className="w-4 h-4" />
          添加报告
        </Button>
      </div>

      {data.competitiveReports.map((report) => (
        <div key={report.id} className="border border-border rounded-lg overflow-hidden">
          <div className="bg-surface-light px-4 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Input
                value={report.title}
                onChange={(e) => updateData((prev) => ({
                  ...prev,
                  competitiveReports: prev.competitiveReports.map((r) => (r.id === report.id ? { ...r, title: e.target.value } : r)),
                }))}
                className="font-semibold text-text-primary bg-transparent border-none outline-none"
              />
              <Input
                value={report.industry}
                onChange={(e) => updateData((prev) => ({
                  ...prev,
                  competitiveReports: prev.competitiveReports.map((r) => (r.id === report.id ? { ...r, industry: e.target.value } : r)),
                }))}
                className="text-sm text-text-muted bg-transparent border-none outline-none w-32"
                placeholder="行业"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-muted">{report.createdAt}</span>
              <Button variant="ghost" size="sm" onClick={() => {
                updateData((prev) => ({
                  ...prev,
                  competitiveReports: prev.competitiveReports.filter((r) => r.id !== report.id),
                }));
                showSaved();
              }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="p-4 space-y-4">
            <FormField label="报告摘要">
              <div className="border border-border rounded-lg overflow-hidden">
                <BlockEditor
                  blocks={[{ id: `summary-${report.id}`, type: "paragraph", content: report.summary }]}
                  onChange={(blocks) => {
                    updateData((prev) => ({
                      ...prev,
                      competitiveReports: prev.competitiveReports.map((r) => (
                        r.id === report.id ? { ...r, summary: blocks.map((b) => b.content).join("\n") } : r
                      )),
                    }));
                    showSaved();
                  }}
                  placeholder="输入报告摘要..."
                />
              </div>
            </FormField>
            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-semibold text-text-primary mb-4">竞品列表</h4>
              <div className="space-y-4">
                {report.competitors.map((competitor, cIndex) => (
                  <div key={competitor.id} className="p-4 rounded-xl bg-surface-light border border-border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">竞品 {cIndex + 1}</span>
                      <button className="text-text-muted hover:text-red-400 text-sm" onClick={() => {
                        updateData((prev) => ({
                          ...prev,
                          competitiveReports: prev.competitiveReports.map((r) => (
                            r.id === report.id
                              ? { ...r, competitors: r.competitors.filter((_, i) => i !== cIndex) }
                              : r
                          )),
                        }));
                        showSaved();
                      }}>删除</button>
                    </div>
                    <Input value={competitor.name} onChange={(e) => {
                      updateData((prev) => ({
                        ...prev,
                        competitiveReports: prev.competitiveReports.map((r) => (
                          r.id === report.id
                            ? {
                                ...r,
                                competitors: r.competitors.map((c, i) => (i === cIndex ? { ...c, name: e.target.value } : c)),
                              }
                            : r
                        )),
                      }));
                      showSaved();
                    }} placeholder="竞品名称" />
                    <Input value={competitor.marketShare} onChange={(e) => {
                      updateData((prev) => ({
                        ...prev,
                        competitiveReports: prev.competitiveReports.map((r) => (
                          r.id === report.id
                            ? {
                                ...r,
                                competitors: r.competitors.map((c, i) => (i === cIndex ? { ...c, marketShare: e.target.value } : c)),
                              }
                            : r
                        )),
                      }));
                      showSaved();
                    }} placeholder="市场份额" />
                    <TextArea value={competitor.strength} onChange={(e) => {
                      updateData((prev) => ({
                        ...prev,
                        competitiveReports: prev.competitiveReports.map((r) => (
                          r.id === report.id
                            ? {
                                ...r,
                                competitors: r.competitors.map((c, i) => (i === cIndex ? { ...c, strength: e.target.value } : c)),
                              }
                            : r
                        )),
                      }));
                      showSaved();
                    }} rows={2} placeholder="优势" />
                    <TextArea value={competitor.weakness} onChange={(e) => {
                      updateData((prev) => ({
                        ...prev,
                        competitiveReports: prev.competitiveReports.map((r) => (
                          r.id === report.id
                            ? {
                                ...r,
                                competitors: r.competitors.map((c, i) => (i === cIndex ? { ...c, weakness: e.target.value } : c)),
                              }
                            : r
                        )),
                      }));
                      showSaved();
                    }} rows={2} placeholder="劣势" />
                  </div>
                ))}
                <Button variant="outline" onClick={() => {
                  updateData((prev) => ({
                    ...prev,
                    competitiveReports: prev.competitiveReports.map((r) => (
                      r.id === report.id
                        ? { ...r, competitors: [...r.competitors, { id: Date.now().toString(), name: "", strength: "", weakness: "", marketShare: "" }] }
                        : r
                    )),
                  }));
                  showSaved();
                }}>
                  添加竞品
                </Button>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <FileUploader attachments={report.attachments || []} onChange={(attachments) => {
                updateData((prev) => ({
                  ...prev,
                  competitiveReports: prev.competitiveReports.map((r) => (r.id === report.id ? { ...r, attachments } : r)),
                }));
                showSaved();
              }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderThoughtsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Lightbulb className="w-6 h-6 text-text-muted" />
        <h1 className="text-2xl font-bold text-text-primary">个人思考</h1>
        <Button variant="outline" size="sm" onClick={() => {
          updateData((prev) => ({
            ...prev,
            thoughts: [...prev.thoughts, {
              id: Date.now().toString(),
              title: "新文章",
              content: "",
              tags: [],
              createdAt: new Date().toISOString().split("T")[0],
              attachments: [],
            }],
          }));
          showSaved();
        }}>
          <Plus className="w-4 h-4" />
          添加文章
        </Button>
      </div>

      {data.thoughts.map((thought) => (
        <div key={thought.id} className="border border-border rounded-lg overflow-hidden">
          <div className="bg-surface-light px-4 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Input
                value={thought.title}
                onChange={(e) => updateData((prev) => ({
                  ...prev,
                  thoughts: prev.thoughts.map((t) => (t.id === thought.id ? { ...t, title: e.target.value } : t)),
                }))}
                className="font-semibold text-text-primary bg-transparent border-none outline-none"
              />
              <Input
                value={thought.tags.join(", ")}
                onChange={(e) => updateData((prev) => ({
                  ...prev,
                  thoughts: prev.thoughts.map((t) => (t.id === thought.id ? { ...t, tags: e.target.value.split(",").map((tag) => tag.trim()).filter(Boolean) } : t)),
                }))}
                className="text-sm text-text-muted bg-transparent border-none outline-none w-48"
                placeholder="标签"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-muted">{thought.createdAt}</span>
              <Button variant="ghost" size="sm" onClick={() => {
                updateData((prev) => ({
                  ...prev,
                  thoughts: prev.thoughts.filter((t) => t.id !== thought.id),
                }));
                showSaved();
              }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="p-4 space-y-4">
            <div className="border border-border rounded-lg overflow-hidden">
              <BlockEditor
                blocks={[{ id: `content-${thought.id}`, type: "paragraph", content: thought.content }]}
                onChange={(blocks) => {
                  updateData((prev) => ({
                    ...prev,
                    thoughts: prev.thoughts.map((t) => (
                      t.id === thought.id ? { ...t, content: blocks.map((b) => b.content).join("\n") } : t
                    )),
                  }));
                  showSaved();
                }}
                placeholder="输入文章内容..."
              />
            </div>
            <div className="pt-4 border-t border-border">
              <FileUploader attachments={thought.attachments || []} onChange={(attachments) => {
                updateData((prev) => ({
                  ...prev,
                  thoughts: prev.thoughts.map((t) => (t.id === thought.id ? { ...t, attachments } : t)),
                }));
                showSaved();
              }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const tabContent = activeTab === "profile" ? renderProfileTab()
    : activeTab === "competitive" ? renderCompetitiveTab()
    : activeTab === "thoughts" ? renderThoughtsTab()
    : activeProject ? renderProjectTab(activeProject)
    : renderProfileTab();

  const currentProjectId = getActiveProjectId(activeTab);

  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      <div className="flex">
        <aside className="w-64 bg-white border-r border-border flex flex-col">
          <div className="p-4 border-b border-border">
            <h1 className="text-lg font-bold text-text-primary">作品集</h1>
            <p className="text-xs text-text-muted mt-1">内容管理</p>
          </div>

          <nav className="flex-1 overflow-y-auto p-2">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === "profile" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"
              }`}
            >
              <User className="w-4 h-4" />
              个人资料
            </button>

            <div className="pt-4 pb-2">
              <div className="flex items-center justify-between px-3 mb-2">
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
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  currentProjectId === project.id ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FolderKanban className="w-4 h-4" />
                  <span className="truncate">{project.name}</span>
                </div>
                <ChevronRight className={`w-3 h-3 transition-transform ${currentProjectId === project.id ? "rotate-90" : ""}`} />
              </button>
            ))}

            <div className="pt-4 pb-2">
              <span className="text-xs font-semibold text-text-muted uppercase tracking-wider px-3">其他</span>
            </div>

            <button
              onClick={() => setActiveTab("competitive")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === "competitive" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"
              }`}
            >
              <Target className="w-4 h-4" />
              竞品分析
            </button>

            <button
              onClick={() => setActiveTab("thoughts")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === "thoughts" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface-light hover:text-text-primary"
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              个人思考
            </button>
          </nav>

          <div className="p-4 border-t border-border space-y-2">
            <button onClick={handleExport} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-surface-light hover:text-text-primary transition-colors">
              <Download className="w-4 h-4" />
              导出数据
            </button>
            <button onClick={resetData} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-surface-light hover:text-text-primary transition-colors">
              <RotateCcw className="w-4 h-4" />
              重置数据
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col">
          <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm text-text-muted">
                {activeTab === "profile" ? "个人资料" :
                 activeTab === "competitive" ? "竞品分析" :
                 activeTab === "thoughts" ? "个人思考" :
                 activeProject?.name || ""}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/" target="_blank" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-surface-light transition-colors">
                <Eye className="w-4 h-4" />
                预览网站
              </Link>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-auto">
            <div className="max-w-4xl mx-auto">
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
