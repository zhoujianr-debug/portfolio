## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend
        A["React Components"]
        B["Routing (React Router)"]
        C["State Management (React Context)"]
        D["Styling (TailwindCSS)"]
        E["Data Visualization (Recharts)"]
    end
    subgraph Data
        F["Mock Data"]
    end
    subgraph Build
        G["Vite"]
        H["TypeScript"]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    G --> H
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@6
- **样式框架**：TailwindCSS@3
- **路由管理**：React Router@6
- **数据可视化**：Recharts@2
- **图标库**：Lucide React@0
- **状态管理**：React Context + useState
- **后端**：无（纯静态网站，使用 Mock 数据）

## 3. 路由定义

| 路由 | 用途 | 组件 |
|------|------|------|
| `/` | 首页 | Home |
| `/project` | 出海工具项目 | Project |
| `/project/research` | 调研文档 | Research |
| `/project/prototype` | 原型展示 | Prototype |
| `/project/data` | 迭代数据 | Data |
| `/project/review` | 复盘总结 | Review |
| `/competitive` | 竞品分析报告 | Competitive |
| `/competitive/:id` | 报告详情 | CompetitiveDetail |
| `/thoughts` | 个人思考 | Thoughts |
| `/thoughts/:id` | 文章详情 | ThoughtDetail |

## 4. API 定义

本项目为纯静态网站，不涉及后端 API，所有数据使用 Mock 数据。

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    PROJECT ||--o{ RESEARCH_DOC : contains
    PROJECT ||--o{ PROTOTYPE : contains
    PROJECT ||--o{ ITERATION_DATA : contains
    PROJECT ||--o{ REVIEW : contains
    COMPETITIVE_REPORT ||--o{ COMPETITOR : analyzes
    
    PROJECT {
        string id
        string name
        string description
        date start_date
        date end_date
        string status
    }
    
    RESEARCH_DOC {
        string id
        string project_id
        string title
        string type
        string content
        date created_at
    }
    
    PROTOTYPE {
        string id
        string project_id
        string title
        string image_url
        string version
        date created_at
    }
    
    ITERATION_DATA {
        string id
        string project_id
        string metric_name
        number value
        date date
    }
    
    REVIEW {
        string id
        string project_id
        string title
        string content
        string lessons_learned
        string improvements
    }
    
    COMPETITIVE_REPORT {
        string id
        string title
        string industry
        date created_at
        string summary
    }
    
    COMPETITOR {
        string id
        string report_id
        string name
        string strength
        string weakness
        string market_share
    }
    
    THOUGHT {
        string id
        string title
        string content
        string[] tags
        date created_at
    }
```

### 5.2 Mock 数据结构

所有数据存储在 `src/data/mockData.ts` 中，包含：
- 项目数据
- 调研文档数据
- 原型数据
- 迭代数据
- 复盘数据
- 竞品分析报告数据
- 个人思考文章数据

## 6. 项目结构

```
src/
├── components/          # 公共组件
│   ├── Header.tsx       # 导航栏
│   ├── Footer.tsx       # 页脚
│   ├── Card.tsx         # 卡片组件
│   └── Layout.tsx       # 布局组件
├── pages/               # 页面组件
│   ├── Home.tsx         # 首页
│   ├── Project/         # 出海工具项目
│   │   ├── index.tsx    # 项目主页面
│   │   ├── Research.tsx # 调研文档
│   │   ├── Prototype.tsx# 原型展示
│   │   ├── Data.tsx     # 迭代数据
│   │   └── Review.tsx   # 复盘总结
│   ├── Competitive/     # 竞品分析
│   │   ├── index.tsx    # 报告列表
│   │   └── Detail.tsx   # 报告详情
│   └── Thoughts/        # 个人思考
│       ├── index.tsx    # 文章列表
│       └── Detail.tsx   # 文章详情
├── data/                # Mock 数据
│   └── mockData.ts
├── contexts/            # 状态管理
│   └── AppContext.tsx
├── App.tsx              # 根组件
├── main.tsx             # 入口文件
└── index.css            # 全局样式
```

## 7. 性能优化

- 使用 Vite 的代码分割和懒加载
- React 组件使用 memo 优化渲染
- 图片使用懒加载
- TailwindCSS 按需引入

## 8. 部署方案

- 构建产物：`npm run build`
- 部署目标：Vercel / Netlify / GitHub Pages
- 配置文件：`vite.config.ts` 设置 base 路径