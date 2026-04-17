# my-site

一个基于 Next.js 14 + TypeScript + Tailwind CSS 的个人作品集网站，支持中英文内容展示，包含技能介绍、项目经历和联系方式等模块。

## 技术栈

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion

## 本地开发

建议使用 Node.js 18.17+ 或 20+。

```bash
npm install
npm run dev
```

启动后访问：`http://localhost:3000`

## 构建与运行（生产）

```bash
npm run build
npm run start
```

## 常用脚本

- `npm run dev`：开发模式
- `npm run build`：生产构建
- `npm run start`：运行构建产物
- `npm run lint`：代码检查

## 项目结构

```text
my-site/
├─ app/                    # Next.js App Router 页面
├─ components/             # 页面组件
├─ lib/data.ts             # 页面文案与项目数据（中英文）
├─ package.json            # 项目配置与脚本
└─ 本地部署计划书.md         # 你的本地部署文档
```

## 内容维护

- 修改站点文案、技能、项目、联系方式：编辑 `lib/data.ts`
- 修改页面样式：编辑 `app/globals.css` 和 `components/` 下对应组件

## 部署建议

可部署到 Vercel、云服务器（Node.js + PM2 / Docker）等环境。  
如果是首次部署，先在本地执行 `npm run build` 确认构建通过。
