# 智贸法桥 LawSphere · 官网

面向东盟跨境电商的 AI 合规工作台官方网站。静态单页，零构建依赖，由 GitHub Actions 自动部署到 GitHub Pages。

## 在线地址

部署完成后：`https://yan-stone-computer.github.io/zhimaofaqiao-official/`

产品在线体验（需分享码）：<https://77fa6aa8149d4485809da3b3928ad065.app.workbuddy.host/?sharecode=XOPJX7F652>

## 网站内容

- 品牌与定位：面向中国跨境电商卖家与出海中小企业的东盟法律合规工作台
- 五大业务模块：智能法规问答、企业风险自检、法规查询、合同快速审查、专家咨询与人工复核
- 四项扩展能力：AIGC 内容检测、证据封存与复验、规脉图谱与法规哨兵、小程序与 H5 双端协同
- 服务市场：越南、泰国、新加坡、马来西亚、印度尼西亚
- 技术架构：受控法规知识库、可解释检索排序、人工在环复核
- 89 秒官方产品宣传片、证据封存三步实机演示、产品界面、荣誉资质与在线体验入口

## 本地预览

```bash
cd official-site
python -m http.server 8899
# 浏览器打开 http://127.0.0.1:8899/

# 发布前自检
node verify-site.cjs
```

## 目录结构

```
official-site/
├── index.html                 # 页面结构
├── style.css                  # 视觉样式（深绿 / 米白 / 金色）
├── script.js                  # 交互：滚动显现、计数、界面切换、灯箱
├── verify-site.cjs            # 零依赖发布前自检
├── assets/
│   ├── logo.png               # 品牌标志
│   ├── qrcode.png             # 在线平台访问二维码
│   ├── film/                   # Web 优化宣传片与封面
│   ├── demo/                   # 证据封存等桌面端实机截图
│   ├── screens/               # 产品界面截图
│   └── certs/                 # 获奖证书
└── .github/workflows/
    └── deploy-pages.yml       # Pages 自动部署
```

## 说明

本站展示的产品能力仅供合规辅助参考，不构成法律意见。AI 生成内容请经专业律师复核后使用。
