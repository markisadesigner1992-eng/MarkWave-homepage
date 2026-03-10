# 需要你手动完成的环节

## 1. GitHub 仓库

- 把当前仓库推送到 GitHub。
- 默认分支如果是 `master` 或 `main` 都可以，工作流已经兼容这两个分支。

## 2. 安装依赖

首次需要你在 `personal-homepage` 目录执行：

```bash
npm install
```

这个动作需要联网拉取 Next.js 和 Markdown 处理依赖，我在当前沙箱里不能替你完成。

## 3. Vercel 绑定

- 登录 Vercel 并导入这个 GitHub 仓库。
- Root Directory 选择 `personal-homepage`
- Build Command 保持 `npm run build`
- Output Settings 使用 Next.js 默认配置即可

## 4. 个人信息补全

你需要手动修改：

- `site/config/profile.ts`
- `site/config/modules.ts`

至少把名字、简介、社群链接、讨论入口换成你自己的。

## 5. 飞书接入

如果后续你希望从飞书知识库自动同步，而不是从 Obsidian 文件同步，还需要你手动提供：

- 飞书开放平台应用
- `app_id`
- `app_secret`
- 文档或知识库节点 ID
- 对应 API 权限

这些密钥不能直接硬编码进仓库，应该放到 Vercel Environment Variables 或 GitHub Secrets。

## 6. 讨论区和订阅

这部分需要你决定外部服务：

- 评论系统：`Giscus` / `Cusdis` / 其他
- 订阅方式：邮件、微信、飞书群、公众号
- 社群入口：公开链接或表单

站点结构已经给你留了入口位，但具体服务要你拍板。

## 7. 公开内容筛选

不是所有笔记都适合公开。你需要继续维护 `site/config/content-map.json`，只把要展示的内容加入映射表。
