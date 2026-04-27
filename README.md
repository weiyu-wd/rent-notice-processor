# 租赁缴费通知单整理工具

一个用于批量处理万达广场租赁缴费通知单的 Web 应用。

## 功能特性

- ✅ 上传 Word 文件，自动识别品牌数量
- ✅ 应收日期批量修改（默认改为原日期所在月的10号，支持自定义）
- ✅ 格式清理：删除多余回车符，紧凑表格布局
- ✅ 在线预览
- ✅ 导出 Word / PDF 格式
- ✅ 使用统计：访问次数、生成次数、处理品牌数

## 部署到 Vercel（免费）

### 步骤 1：创建 GitHub 仓库

1. 打开 https://github.com/new
2. 仓库名称填写：`rent-notice-processor`
3. 选择 **Public**（公开）
4. 点击 **Create repository**

### 步骤 2：上传代码文件

在刚创建的仓库页面：

1. 点击 **"uploading an existing file"**
2. 将以下文件拖拽上传：
   - `index.html`
   - `package.json`
   - `vercel.json`
   - `api/stats.js`（需要先创建 api 文件夹）

   > 注意：`api/stats.js` 需要放在 `api` 文件夹中。GitHub 网页端可以直接输入 `api/stats.js` 作为文件名，会自动创建文件夹。

3. 点击 **Commit changes**

### 步骤 3：连接 Vercel

1. 打开 https://vercel.com
2. 点击 **Sign Up**，选择 **Continue with GitHub**
3. 授权后，点击 **Add New...** → **Project**
4. 找到 `rent-notice-processor` 仓库，点击 **Import**
5. 直接点击 **Deploy**（无需修改任何配置）
6. 等待部署完成（约 1-2 分钟）

### 步骤 4：启用 KV 存储（用于统计）

部署完成后：

1. 在 Vercel 项目页面，点击 **Storage** 标签
2. 点击 **Create Database**
3. 选择 **KV**
4. 数据库名称填写：`stats`
5. 点击 **Create**
6. 在 **Connect to Project** 中选择你的项目，点击 **Connect**

> 启用 KV 后，统计数据会持久化存储。如果暂时不想启用，应用也能正常运行，只是统计数据会在重启后清零。

### 步骤 5：获取链接

部署完成后，Vercel 会给你一个链接，类似：
```
https://rent-notice-processor-xxx.vercel.app
```

这个链接可以直接分享给其他人使用，无需登录。

## 查看统计数据

统计数据显示在应用页面顶部的统计面板中：
- **访问次数**：打开页面的次数
- **生成次数**：点击"一键生成"的次数
- **处理品牌数**：累计处理的品牌数量

## 文件结构

```
rent-notice-processor/
├── index.html       # 主页面（前端）
├── package.json     # 依赖配置
├── vercel.json      # Vercel 配置
└── api/
    └── stats.js     # 统计 API（后端）
```

## 常见问题

### Q: 如何自定义域名？

在 Vercel 项目页面 → Settings → Domains，添加你的域名。

### Q: 统计数据会丢失吗？

如果启用了 Vercel KV，数据会持久化存储。如果未启用，数据存储在内存中，部署新版本后会清零。

### Q: 有使用限制吗？

Vercel 免费版限制：
- 带宽：100GB/月
- Serverless 函数执行时间：10秒/次
- KV 存储：256MB

对于这个应用的正常使用场景，这些额度完全足够。

## 技术栈

- 前端：HTML + CSS + JavaScript（纯静态，无框架）
- 文档处理：mammoth.js、docx.js
- PDF 生成：jspdf + html2canvas
- 后端：Vercel Serverless Functions
- 存储：Vercel KV

---

如有问题，请联系开发者。
