# Affair 互动序章

这是一个可直接部署到 GitHub Pages 的静态网页。所有页面与媒体资源均使用相对路径。

## 本地预览

在此目录运行：

```bash
python3 -m http.server 8000
```

然后打开 http://localhost:8000 。也可直接打开 `index.html`，但浏览器可能限制部分媒体功能。

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库，将本目录中的**全部文件和文件夹**上传到仓库根目录。
2. 打开仓库 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**，分支选择 `main`、目录选择 `/ (root)`，保存。
4. 等待 Pages 发布完成后，访问设置页显示的站点地址。

制作人员入口：`/creator/`。编辑内容保存在当前浏览器本地，不会自动同步给其他访客。
