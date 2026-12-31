import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  const redirect = c.req.query("redirect") || "/";
  const html = `<!DOCTYPE html>
<html lang="ja">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>ログイン - Tsuta</title><style>body{font-family:sans-serif;max-width:400px;margin:40px auto;padding:20px}input{width:100%;padding:8px;margin:8px 0}button{padding:10px 20px}</style></head>
<body>
  <h1>ログイン</h1>
  <p>ログインが必要です</p>
  <form id="form">
    <input name="username" placeholder="ユーザー名" required>
    <button type="submit">ログイン</button>
  </form>
  <p><a href="/">戻る</a></p>
  <script>
    const redirect = '${redirect}'
    document.getElementById('form').onsubmit = async (e) => {
      e.preventDefault()
      const form = new FormData(e.target)
      const res = await fetch('/api/v1/accounts/login', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:form.get('username')})})
      const data = await res.json()
      if(res.ok && data.success) {
        alert('ログインしました')
        window.location.href = redirect
      } else {
        alert('ログインに失敗しました: ' + (data.error?.message || JSON.stringify(data)))
      }
    }
  </script>
</body>
</html>`;
  return c.html(html);
});
