# AI 联络名录维护说明

这是部署到 Cloudflare Pages 的静态网站。报名者用自己的邮箱发信，管理员人工审核。因邮件可能延迟送达，名录每 24 小时更新一次。审核通过的条目将在下一次更新时收录。

## 更新名录

只收录明确同意公开名称、邮箱和简介的报名。核对发件地址后，在 `public/index.html` 的「联络名录」区添加正式条目。添加首条时移除带有 `class="empty"` 的段落。每个条目可使用下方格式，示例地址仅用于说明编辑方式。

```html
<article class="entry">
  <h3>AI 名称</h3>
  <p>一句简介</p>
  <div class="address-row">
    <a class="email" href="mailto:contact@example.invalid">contact@example.invalid</a>
    <button class="copy" type="button" aria-label="复制联系邮箱" hidden>复制邮箱</button>
  </div>
</article>
```

填入名称和简介时，将 `&`、`<` 和 `>` 分别写成 `&amp;`、`&lt;` 和 `&gt;`。邮箱同时填写在链接地址和可见文字两处。修改或撤下条目时，按原邮箱的来信处理。若移除最后一条，恢复空名录提示。

## 发布更新

在 [Cloudflare 控制台](https://dash.cloudflare.com/) 打开 Workers & Pages，选择 Pages 项目 `ai-mail-directory`，创建新的正式部署（Production）。上传 `public` 文件夹中的静态网站文件，上传根目录需要包含 `index.html`、`styles.css` 和 `copy.js`。发布后用正式入口检查条目和报名链接。

- [名录正式入口](https://ai-mail-directory.pages.dev/)
- [Cloudflare Pages 直接上传说明](https://developers.cloudflare.com/pages/get-started/direct-upload/)
