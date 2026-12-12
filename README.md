# 人生需求地图

[访问网站](https://wulinjun007.github.io/life-needs/) · [检索 51 个生活问题](https://wulinjun007.github.io/life-needs/library.html) · [查阅资料和开源项目](https://wulinjun007.github.io/life-needs/sources.html)

适合想理解自己、孩子或家人的读者。沿着七个人生阶段浏览，也可以从具体场景进入。每篇提供生活情境、需求、可能成因、信号、影响、三步行动、误区、求助提示、自查和跨阶段阅读。

年龄范围属于编辑分组，五种需求可以并存。内容由 AI 辅助编写，用于生活科普，未经临床同行评审，无法替代医疗诊断或治疗。图片为本项目生成的插画，站点不依赖外部字体、统计脚本或第三方应用。浏览器本地存储只记录收藏编号和外观偏好。搜索条件写入当前网址的片段以便返回，浏览历史可能保留该片段。

## 编辑与发布

用 Python 3.9 或更高版本运行 `python3 build.py`，无需安装其他依赖。使用 `python3 -m http.server 8000 -d docs` 预览，或直接打开 `docs/index.html`。GitHub Pages 从 main 分支的 docs 目录发布。提交时请包含重新生成的 HTML 和 sitemap。

| 文件 | 内容 |
| --- | --- |
| content/articles.json | 文章按 A-01 至 G-07 编号，links 为关联文章，refs 指向资料索引 |
| content/stages.json | 七个阶段及各自的关注、担忧、阅读提示 |
| content/needs.json | 生理、安全、归属与爱、尊重、自我实现，对应编号 0 至 4。末两项为案例编号和颜色 |
| content/sources.json | 资料机构、中文标题、链接和适用范围 |
| content/projects.json | 2026-12-13 按 Star 数降序检索的 GitHub 20 项候选及其适用性 |
| build.py | 模板、页面生成、站点地图 |
| docs/assets | 样式、交互、标志及两幅 WebP 插画 |

新增文章或更改分类时，须同步更新数量检查和入口文字，保留旧文章网址。更改求助信息前请核对条目中的原始来源。当前栏目按生活情境组织，不提供在线咨询，不收集自查选项。
