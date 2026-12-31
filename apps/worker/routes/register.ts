import { defineHandler } from "void";

export const GET = defineHandler(async (c) => {
  const html = `<!DOCTYPE html>
<html lang="ja">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>登録 - Tsuta</title><style>body{font-family:sans-serif;max-width:400px;margin:40px auto;padding:20px}input{width:100%;padding:8px;margin:8px 0}button{padding:10px 20px}</style></head>
<body>
  <h1>新規登録</h1>
  <form id="form">
    <input name="username" placeholder="ユーザー名" required>
    <input name="displayName" placeholder="表示名">
    <button type="submit">登録</button>
  </form>
  <p><a href="/">戻る</a></p>
  <script>
    document.getElementById('form').onsubmit = async (e) => {
      e.preventDefault()
      const form = new FormData(e.target)
      const res = await fetch('/api/v1/accounts/register', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:form.get('username'), displayName:form.get('displayName')})})
      const data = await res.json()
      if(res.ok && data.success) {
        alert('登録成功！' + (data.data.isAdmin ? '（管理者として登録されました）' : ''))
        window.location.href = '/login'
      } else {
        alert('登録に失敗しました: ' + (data.error?.message || JSON.stringify(data)))
      }
    }
  </script>
</body>
</html>`;
  return c.html(html);
});
