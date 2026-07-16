import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  projects,
  competitiveReports,
  thoughts,
  skillTags,
  profile,
  Project,
  CompetitiveReport,
  Thought,
  Profile,
} from "@/data/mockData";

export interface PortfolioData {
  projects: Project[];
  competitiveReports: CompetitiveReport[];
  thoughts: Thought[];
  skillTags: string[];
  profile: Profile;
}

const defaultData: PortfolioData = {
  projects,
  competitiveReports,
  thoughts,
  skillTags,
  profile,
};

interface AppContextType {
  data: PortfolioData;
  updateData: (updater: (prev: PortfolioData) => PortfolioData) => void;
  resetData: () => void;
  exportData: () => string;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEY = "portfolio-data";

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return { ...defaultData, ...JSON.parse(saved) };
        } catch {
          return defaultData;
        }
      }
    }
    return defaultData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updateData = (updater: (prev: PortfolioData) => PortfolioData) => {
    setData((prev) => updater(prev));
  };

  const resetData = () => {
    if (confirm("确定要重置所有数据为默认内容吗？此操作不可恢复。")) {
      setData(defaultData);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const exportData = () => {
    return generateMockDataFile(data);
  };

  return (
    <AppContext.Provider value={{ data, updateData, resetData, exportData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppData must be used within AppProvider");
  }
  return context;
}

function generateMockDataFile(data: PortfolioData): string {
  const skillTagsStr = data.skillTags.map((tag) => `"${tag}"`).join(", ");

  return `export interface ResearchDoc {
  id: string;
  title: string;
  type: string;
  content: string;
  createdAt: string;
}

export interface Prototype {
  id: string;
  title: string;
  imageUrl: string;
  version: string;
  description: string;
  createdAt: string;
}

export interface IterationData {
  id: string;
  metricName: string;
  value: number;
  date: string;
  unit: string;
}

export interface ReviewItem {
  id: string;
  title: string;
  content: string;
  lessonsLearned: string[];
  improvements: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
  teamSize: number;
  role: string;
  techStack: string[];
  coverImage: string;
  researchDocs: ResearchDoc[];
  prototypes: Prototype[];
  iterationData: IterationData[];
  reviewItems: ReviewItem[];
}

export interface CompetitiveReport {
  id: string;
  title: string;
  industry: string;
  createdAt: string;
  summary: string;
  competitors: Competitor[];
}

export interface Competitor {
  id: string;
  name: string;
  strength: string;
  weakness: string;
  marketShare: string;
}

export interface Thought {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
}

export const projects: Project[] = ${JSON.stringify(data.projects, null, 2)};

export const competitiveReports: CompetitiveReport[] = ${JSON.stringify(data.competitiveReports, null, 2)};

export const thoughts: Thought[] = ${JSON.stringify(data.thoughts, null, 2)};

export const profile: Profile = ${JSON.stringify(data.profile, null, 2)};

export const skillTags = [${skillTagsStr}];

// 向后兼容导出
export const projectInfo = projects[0];
export const researchDocs = projects[0]?.researchDocs || [];
export const prototypes = projects[0]?.prototypes || [];
export const iterationData = projects[0]?.iterationData || [];
export const reviewItems = projects[0]?.reviewItems || [];
`;
}
