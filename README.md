# TraceData AI - 定制任务训练数据构建平台

这是一个一站式、本地化的网页平台，旨在帮助用户高效构建基于大语言模型（如 Gemini、千问等）的生成式任务训练数据。

它提供了一条从**输入需求规范**、**编写并调试 Prompt**、到**批量生成大模型对话数据**、再到**人工导出导入协同**与最终**数据格式打包**的全生命周期可视化管线（Pipeline）。

---

## 🛠️ 技术栈

- **框架**：[Next.js 14+ (App Router)](https://nextjs.org/) + React
- **数据库**：[SQLite](https://sqlite.org/) + [Prisma ORM (v5)](https://www.prisma.io/)
- **样式**：原生 Vanilla CSS (内置现代风格与 CSS 变量机制)
- **图标**：Lucide React

本项目所有数据均存在本地的 SQLite 数据库 `prisma/dev.db` 中，安全可靠，零配置。

---

## 🚀 后期如何启动服务？

在接下来的每一天，当您想继续使用或开发本平台时，只需打开您的终端（Terminal或CMD或PowerShell），然后按照以下两步执行：

1. **进入项目目录**：
   ```bash
   cd e:\AntigravityProjects\training-data-platform
   ```
2. **启动本地服务器**：
   > 🔴 **强烈建议**：为了避免有些电脑终端由于没重启导致的 `npm` 找不到（即 `无法将“npm”项识别为...` 报错）等环境变量问题，我们为您准备了一键启动脚本。
   
   在终端中直接运行：
   ```bash
   .\start.bat
   ```
   > *(如果您的环境变量没问题，您当然也可以继续使用 `npm run dev` 启动)*
   
3. 等待几秒钟，直到屏幕上显示 `Ready in xxx ms`。
4. 打开您的浏览器，访问 [http://localhost:3000](http://localhost:3000)，即可看到平台页面！

> **退出服务**：当您用完想退出时，直接在刚才运行 `npm run dev` 的黑框窗口中按快捷键 `Ctrl + C`，然后根据提示输入 `Y` 回车即可关闭服务。

---

## 🔑 关于 API Key (大模型调用)

为了能让页面第一步的“Test Run (测试生成)”顺利跑通真实大模型，您需要配置 Gemini 的 API Key。

1. 启动项目并进入 `http://localhost:3000` 后。
2. 点击左侧边栏的 **"Settings" (设置)** 菜单。
3. 在密码框中填入您的 **Gemini API Key**。
4. 点击 **"Save Configuration"**。

这个 Key 会安全地保存在您浏览器的本地存储 (LocalStorage) 中，项目不会将它发往除了官方渠道以外的任何第三方服务器。

---

## 📂 核心文件目录结构说明

- `app/` ：所有前后端整合路由和页面。
  - `page.tsx` ：入口首页（自动重定向到项目列表）。
  - `projects/page.tsx` ：首页“项目看板”。
  - `projects/[id]/pipeline/page.tsx` ：最核心的“8节点生成管线工作台”代码。
  - `settings/page.tsx` ：API Key 全局配置页面。
  - `api/` ：后端接口，包括数据库 CRUD 和 LLM 生成接口。
- `components/` ：React 可复用组件，例如侧边栏 `Sidebar.tsx`。
- `prisma/` ：数据库相关配置。`schema.prisma` 定义了项目、流程节点和数据留痕的模型结构。
- `lib/prisma.ts` ： Prisma 数据库连接的单例封装。
