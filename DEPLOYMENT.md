# GitHub 部署指南

## 步骤 1: 创建 GitHub 仓库

1. 登录您的 GitHub 账号
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 仓库名称填写为 "valentine-gift" 或其他您喜欢的名称
4. 选择 "Public" 公开仓库
5. 点击 "Create repository"

## 步骤 2: 上传文件

### 方法 A: 使用 GitHub 网页界面

1. 进入新创建的仓库
2. 点击 "Add file" → "Upload files"
3. 拖放整个 `valentine_page` 文件夹到上传区域
4. 填写提交信息（例如："Initial commit"）
5. 点击 "Commit changes"

### 方法 B: 使用 Git 命令

1. 在本地 `valentine_page` 目录中打开终端
2. 运行以下命令：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/您的用户名/仓库名.git
   git push -u origin main
   ```

## 步骤 3: 启用 GitHub Pages

1. 进入仓库设置（Settings）
2. 点击左侧菜单中的 "Pages"
3. 在 "Source" 部分选择 "main" 分支
4. 点击 "Save"
5. 等待几分钟，刷新页面
6. 复制生成的 URL（例如：`https://您的用户名.github.io/仓库名`）

## 步骤 4: 分享链接

将生成的 URL 发送给您的老婆，她现在可以在任何地方访问这个浪漫的情人节页面了！

## 注意事项

- 首次部署可能需要 1-2 分钟生效
- 确保所有图片文件都已正确上传
- 背景音乐需要用户交互后才能播放（浏览器限制）
