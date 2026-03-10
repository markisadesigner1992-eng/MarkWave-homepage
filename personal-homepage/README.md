# Personal Homepage

这个目录是独立于 Obsidian 内容库的对外站点。

## 目录说明

- `app/`: Next.js 页面与样式
- `site/config/profile.ts`: 个人主页信息
- `site/config/modules.ts`: 首页模块入口
- `site/config/content-map.json`: 要公开发布的文章映射表
- `site/config/module-definitions.json`: 内容模块定义
- `site/content/posts/`: 同步脚本生成的发布内容
- `scripts/sync-content.mjs`: 从上级 Obsidian 仓库同步内容
- `.github/workflows/publish.yml`: GitHub Actions 自动构建

## 本地使用

```bash
npm install
npm run sync:content
npm run dev
```

## 维护原则

1. 写内容继续在 Obsidian 或飞书中完成。
2. 需要公开展示的文章，登记到 `site/config/content-map.json`。
3. 首页人设、链接、模块说明，只改 `site/config/` 下的配置文件。
4. 样式和交互在 `app/` 下维护，不碰原始内容库。
