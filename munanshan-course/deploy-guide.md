# 穆南杉老师课程网站部署指南

## 项目概述

这是一个为穆南杉老师定制的课程介绍和客资收集网站，包含完整的课程展示、老师介绍、报名表单等功能。

## 文件结构

```
munanshan-course/
├── index.html              # 首页（课程介绍页）
├── contact.html            # 报名页（联系表单）
├── css/
│   └── style.css          # 主样式文件
├── js/
│   ├── main.js            # 主交互脚本
│   └── contact-form.js    # 表单处理脚本
├── images/                 # 图片资源目录
├── README.md              # 项目说明
└── deploy-guide.md        # 部署指南（本文件）
```

## 核心联系人信息

**重要：** 以下信息需要在部署前确认并更新

- **联系人**：媒叔
- **微信**：mss0359
- **联系电话**：400-888-9999（需替换为实际电话）
- **联系邮箱**：course@munanshan.com（需替换为实际邮箱）

### 需要更新的位置

1. **index.html** 中：
   - 第242行：微信ID显示
   - 第243行：联系人显示
   - 第259行：页脚联系人信息

2. **contact.html** 中：
   - 第156行：紧急联系电话
   - 第157行：微信ID
   - 第158行：联系人
   - 第215行：页脚联系人信息

## 部署选项

### 方案一：GitHub Pages（推荐，免费）

1. 在GitHub创建新仓库：`munanshan-course`
2. 将项目文件上传到仓库
3. 进入仓库设置 → Pages → 选择main分支 → 保存
4. 访问：`https://你的用户名.github.io/munanshan-course`

**优点**：
- 完全免费
- 自动HTTPS
- 全球CDN加速
- 无需服务器维护

### 方案二：Vercel（推荐，免费）

1. 注册Vercel账号（支持GitHub登录）
2. 导入GitHub仓库
3. 自动部署，获得域名：`项目名.vercel.app`
4. 可绑定自定义域名

**优点**：
- 部署速度极快
- 自动SSL证书
- 支持自定义域名
- 实时预览

### 方案三：Netlify

与Vercel类似，也是优秀的静态网站托管平台。

### 方案四：自有服务器

1. 将文件上传到服务器（如Nginx/Apache）
2. 配置虚拟主机
3. 配置SSL证书（推荐使用Let's Encrypt）

## 图片资源准备

需要在 `images/` 目录下准备以下图片：

1. **老师照片**：`teacher.jpg`（建议尺寸：600×600像素）
2. **课程背景图**：`course-bg.jpg`（建议尺寸：1920×1080像素）
3. **网站Logo**：`logo.png`（建议尺寸：200×200像素）
4. **微信二维码**：`wechat-qr.jpg`（建议尺寸：400×400像素）

### 临时占位方案

如果暂无图片，可以使用以下在线占位图：

```html
<!-- 在style.css中修改背景图URL -->
background: linear-gradient(rgba(26, 54, 93, 0.9), rgba(26, 54, 93, 0.8));
/* 注释掉背景图：url('../images/course-bg.jpg') */
```

## 功能验证清单

部署前请测试以下功能：

### 基础功能
- [ ] 页面正常加载，无404错误
- [ ] 响应式设计（手机、平板、电脑）
- [ ] 导航链接正常工作
- [ ] 表单提交显示成功提示

### 交互功能
- [ ] 导航栏滚动效果
- [ ] 卡片悬停效果
- [ ] 复制微信号功能
- [ ] 平滑滚动到锚点
- [ ] 移动端菜单切换（如需要）

### 表单验证
- [ ] 必填字段验证
- [ ] 邮箱格式验证
- [ ] 手机号格式验证
- [ ] 提交按钮防重复点击

## 搜索引擎优化（SEO）

### 已实现
- ✓ 语义化HTML结构
- ✓ 移动端适配
- ✓ 页面加载速度优化
- ✓ 基础meta标签

### 可优化项
1. **添加更多meta标签**：
   ```html
   <meta property="og:title" content="穆南杉老师专业课程培训">
   <meta property="og:description" content="穆南杉老师专业课程培训，提升职业技能，助力职业发展。">
   <meta property="og:image" content="https://your-domain.com/images/og-image.jpg">
   ```

2. **添加结构化数据**（Schema.org）：
   ```html
   <script type="application/ld+json">
   {
     "@context": "https://schema.org",
     "@type": "Course",
     "name": "穆南杉老师专业课程培训",
     "description": "系统化课程体系，实战化教学方式，个性化学习指导"
   }
   </script>
   ```

3. **创建sitemap.xml**和**robots.txt**

## 网站分析

建议添加网站分析工具：

### Google Analytics
```html
<!-- 在<head>中添加 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 百度统计
```html
<!-- 在<head>中添加 -->
<script>
var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?YOUR_BAIDU_ID";
  var s = document.getElementsByTagName("script")[0]; 
  s.parentNode.insertBefore(hm, s);
})();
</script>
```

## 安全考虑

1. **HTTPS强制**：确保网站使用HTTPS
2. **表单安全**：防止XSS攻击
3. **CSP策略**：添加内容安全策略
4. **定期备份**：定期备份网站文件

## 维护更新

### 内容更新
1. 课程信息更新 → 修改 `index.html`
2. 价格调整 → 修改 `contact.html`
3. 联系方式变更 → 同时更新 `index.html` 和 `contact.html`

### 功能更新
1. 添加新页面 → 创建新HTML文件
2. 样式调整 → 修改 `css/style.css`
3. 交互功能 → 修改 `js/main.js`

## 故障排除

### 常见问题

1. **页面样式错乱**
   - 检查CSS文件路径
   - 清除浏览器缓存
   - 检查CDN链接是否可用

2. **表单无法提交**
   - 检查JavaScript控制台错误
   - 验证网络连接
   - 检查表单验证规则

3. **移动端显示问题**
   - 检查viewport设置
   - 测试不同尺寸设备
   - 检查媒体查询

## 技术支持

如有技术问题，请联系：
- 微信：mss0359（媒叔）
- 备注：穆南杉老师网站技术支持

---

**最后更新**：2024年3月
**版本**：1.0.0