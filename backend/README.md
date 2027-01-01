# 异维周记 · 留言墙

## 先看效果

打开展厅，选择「去留言墙」或点左侧门洞。直接访问 `#guestbook` 会略过进门动画。双指或滚轮缩放，拖动画面，点击便签阅读全文。键盘支持方向键、加减号、0 复位和 Esc 返回。

当前分支的静态预览仅在本浏览器保存便签，界面会标明「本机预览」。预览内容不会自动上传。联网模式只在成功写入后台后显示新便签，出错时保留编辑框里的文字。

## 在同一台电脑验证匿名共享

安装 Node.js 24 后，在仓库根目录执行以下命令。第一条运行数据库测试，第二条启动本地预览。

```sh
node backend/preview.mjs --test
node backend/preview.mjs
```

在两个浏览器中打开 http://127.0.0.1:8787/#gallery 。在一个浏览器贴便签，在另一个浏览器重新进入留言墙查看。预览使用与线上相同的接口逻辑和临时 SQLite 数据库。在启动服务的终端输入 `list` 查看编号，输入 `delete 3` 可以删除编号为 3 的测试便签。退出进程会清空临时数据库。

## 部署共享留言

此方案保留原来的静态画廊，用独立的 Cloudflare Worker 和 D1 保存公开留言。先确认账号和费用。无需在网页放入任何数据库密钥。

1. 进入 `backend` 目录，用自己的 Cloudflare 账号登录，创建专用数据库。

   ```sh
   npx wrangler login
   npx wrangler d1 create yiwei-guestbook
   ```

2. 复制 `wrangler.example.toml` 为 `wrangler.toml`，填入上一步返回的数据库 ID，保留绑定名 `DB`。确认 `GALLERY_ORIGIN` 与实际网站的协议和域名完全相同，末尾不加斜线。
3. 初始化远端数据库并部署接口。

   ```sh
   npx wrangler d1 execute yiwei-guestbook --remote --file=./schema.sql
   npx wrangler deploy
   ```

4. 在部署返回的 HTTPS 地址后加 `/notes`，浏览器打开应得到空数组。将完整地址填入根目录 `guestbook.js` 开头的 `endpoint`，同步更新 `index.html` 引用该脚本的版本号，再按原流程发布画廊。
5. 用两个不同浏览器核对匿名发布、重新进入可见、后台删除和手机双指缩放。首页留言每 30 秒尝试刷新，阅读或编辑时会暂停。若部署有问题，回退入口和脚本，已发布的留言仍在 D1 中。

## 站长管理

在 Cloudflare 控制台中打开对应 D1 数据库，先查找留言并核对正文，再用确切编号删除。以下 SQL 中的 123 是示例。网页没有公开的删除接口。

```sql
SELECT id, body, created_at FROM gallery_notes ORDER BY id DESC LIMIT 100;
DELETE FROM gallery_notes WHERE id = 123;
```

每张便签最多 120 个 UTF-16 代码单元，服务端仅保存编号、正文、纸色和时间。每分钟全站最多 30 张，同一段文字 10 分钟内不可重复发布。此限制用于缓解重复提交，若出现集中刷屏，可在托管平台加请求限速。不要在公开便签中留下联系方式。

参考 [Cloudflare D1 入门](https://developers.cloudflare.com/d1/get-started/) 和 [参数绑定](https://developers.cloudflare.com/d1/worker-api/prepared-statements/)。
