# 谱系色环

一款纯静态前端的成人谱系特征自我观察工具。完成 39 项作答后，页面会绘制九个维度与四个补充条目的多维色环，并可下载 3:4 PNG 海报。

> 本工具仅供个人自我观察，不提供 ASDQ 总分、筛查阈值、标准分或医学诊断结论。本成人中文自评改编未经临床验证。

## 功能

- 39 项成人第一人称自评
- 九个分量表与四个补充条目可视化
- 未完成进度保存在浏览器 `localStorage`
- 浏览器内生成并下载高清 PNG 海报
- 无构建步骤、无后端依赖、无外部脚本

## 本地运行

这是一个纯静态项目。直接打开 `index.html` 即可；为获得稳定的浏览器存储行为，也可以在项目根目录启动任意静态文件服务器，例如：

```bash
python3 -m http.server 8000
```

随后访问 `http://localhost:8000/`。

## GitHub Pages 部署

1. 将本项目文件上传到公开仓库，确保 `index.html` 位于仓库根目录。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 分支选择 `main`，目录选择 `/ (root)`，保存并等待部署完成。

项目网址通常为：

```text
https://<用户名>.github.io/<仓库名>/
```

## 来源与改编

题目改编自：

- **Autism Symptom Dimensions Questionnaire (ASDQ)**
- Thomas W. Frazier et al., 2023
- DOI: <https://doi.org/10.1111/dmcn.15497>
- 原表：<https://commons.wikimedia.org/wiki/File:Autism_Symptom_Dimensions_Questionnaire_(ASDQ).pdf>
- 原表协议：[Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)

本项目对原表进行了独立简体中文翻译，并由 2 至 21 岁他评表改编为成人第一人称自评；具体改动与完整署名见 [`license.json`](./license.json)。

## 许可

Copyright © 2026 Spectrum Wheel contributors.

- 项目的原创程序代码依据 [GNU General Public License v3.0 only](./LICENSE) 开放。发布或分发修改版本时，须继续使用 GPL v3 并提供对应源码。
- ASDQ 原表、成人中文题目改编及相关内容继续依据 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用，署名与改编说明见 [`license.json`](./license.json)。

GPL 许可不覆盖 ASDQ 原表及其成人中文改编内容。
