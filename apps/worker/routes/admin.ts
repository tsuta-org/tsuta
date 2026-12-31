import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  const authHeader = c.req.header("Authorization");
  const cookieToken = c.req.cookie("token");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : cookieToken;
  if (!token) {
    return c.redirect("/login?redirect=/admin");
  }
  const html = `<!DOCTYPE html>
<html lang="ja">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>管理画面 - Tsuta</title><style>body{font-family:sans-serif;max-width:800px;margin:40px auto;padding:20px}</style></head>
<body>
  <h1>管理画面</h1>
  <p>管理者用画面（ログイン済み）</p>
  <ul>
    <li>ユーザー管理</li>
    <li>インスタンス設定</li>
    <li>プラグイン管理</li>
  </ul>
  <p><a href="/">戻る</a></p>
</body>
</html>`;
  return c.html(html);
});
