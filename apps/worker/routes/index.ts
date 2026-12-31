import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  const html = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tsuta</title>
  <style>body{font-family:sans-serif;max-width:600px;margin:40px auto;padding:20px}a{color:#0066cc}</style>
</head>
<body>
  <h1>Tsuta（蔦）</h1>
  <p>軽量分散SNS</p>
  <ul>
    <li><a href="/login">ログイン</a></li>
    <li><a href="/register">登録</a></li>
    <li><a href="/admin">管理画面</a></li>
  </ul>
</body>
</html>`;
  return c.html(html);
});
