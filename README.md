# 生物信息学代码分享平台

专注于生物信息学数据分析流程和前沿文献解读的分享社区

## 🌟 功能特性

- 📊 **分析流程分享** - 完整的生物信息学数据分析 Pipeline
- 📚 **文献解读** - 前沿研究成果和技术进展解读
- 🔍 **智能搜索** - 支持标题、描述、标签全文搜索
- 🏷️ **分类筛选** - 转录组学、基因组学、单细胞等多维度分类
- ✨ **实时发布** - 在线发布和管理分析流程与文献解读

## 🚀 在线访问

[https://LengFeng00.github.io/bioinfo-platform](https://LengFeng00.github.io/bioinfo-platform)

## 💻 本地运行
```bash
# 克隆仓库
git clone https://github.com/LengFeng00/bioinfo-platform.git
cd bioinfo-platform

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:5173

## 📦 技术栈

- **React 18** - 前端框架
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Lucide React** - 图标库

## 📝 部署
```bash
# 构建并部署到 GitHub Pages
npm run deploy
```

## 📄 License

MIT License

## 👨‍💻 作者

LengFeng00
```

### 5. **.gitignore**
```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Environment files
.env
.env.local
.env.*.local