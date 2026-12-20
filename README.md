# K1008 网站

- `site/` 网页（纯静态），`downloads/` 四个安装包，`config.json` 版本与文件清单。
- 本地预览：`node scripts/serve.cjs`，打开 http://localhost:5008
- 更新作品：替换 `downloads/` 里的文件，改 `config.json` 版本号，运行 `node scripts/build.cjs`。
- 上线：Cloudflare Pages 放 `site/`，R2 放 `downloads/`（单个文件超过 300 MB 时用 R2 的 S3 接口或 rclone 上传），
  把 R2 公开域名填进 `config.json` 的 `downloadBase`，再运行 `scripts/deploy.ps1`。
- 域名确定后，把 `https://dl.<域名>/Sumikawa-latest.sumi` 写入游戏 `tools/update-url.txt`，标题画面会出现“在线检查更新”。
