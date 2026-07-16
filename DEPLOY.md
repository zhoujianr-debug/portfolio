# 作品集部署指南

## 方案一：Vercel 部署（推荐）

### 步骤 1：登录 Vercel
在终端执行：
```bash
vercel login
```
按提示选择登录方式（推荐使用 GitHub 登录）

### 步骤 2：部署
登录成功后执行：
```bash
vercel --prod
```
首次部署会询问一些问题：
- **Scope**: 选择您的账户
- **Link to existing project**: N
- **Project name**: portfolio（或您喜欢的名称）
- **Directory**: ./dist

部署完成后会显示线上地址，如：`https://portfolio-xxx.vercel.app`

---

## 方案二：GitHub Pages 部署

### 步骤 1：创建 GitHub 仓库
1. 在 GitHub 创建新仓库（如：portfolio）
2. 将代码推送到仓库

### 步骤 2：启用 Pages
1. 进入仓库 Settings → Pages
2. Source 选择 "GitHub Actions"
3. 等待部署完成

---

## 方案三：手动部署到任意服务器

### 打包 dist 文件夹
dist 文件夹已构建完成，位置：
```
C:\Users\ijoy-45\AppData\Roaming\TRAE SOLO CN\ModularData\ai-agent\work-mode-projects\6a5756c48dd1af1b3d633720\dist
```

将 dist 文件夹上传到任意静态托管服务：
- 阿里云 OSS
- 腾讯云 COS
- 七牛云
- 宝塔面板
- 任意支持静态文件的服务器

---

## 注意事项

1. **数据持久化**：当前数据存储在浏览器 localStorage，清除浏览器数据会丢失
2. **导出数据**：点击管理后台「导出数据」按钮，下载 mockData.ts 替换源文件后重新构建
3. **更新部署**：修改内容后，重新运行 `npm run build`，然后 `vercel --prod` 即可更新