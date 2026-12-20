// アカウント：#/account。ID とパスワードでログインすると、学習記録を別の端末と同期できる。
import { Sync } from "../core/sync.js";
import { esc } from "../ui/kn.js";

export default {
  title: "アカウント",
  render(el) {
    const draw = () => {
      const u = Sync.user;
      el.innerHTML = `<h1>アカウント</h1>
        ${!Sync.available ? `<div class="callout warm">この開き方（ファイルを直接開く）ではログインできません。公開ページから開いてください。</div>` : u ? `
        <section class="panel">
          <div class="row" style="justify-content:space-between;align-items:center"><div><div class="muted" style="font-size:12.5px">ログイン中</div><b style="font-size:1.25rem">${esc(u.id)}</b></div><span class="tag ok">同期オン</span></div>
          <p class="muted" style="font-size:13.5px;margin:10px 0">学習記録（解いた問題・体験・ミッション・カード・模試）は、変更の3秒後と、アプリを閉じたとき・開いたときに自動で保存・同期されます。</p>
          <p style="font-size:13.5px;margin:6px 0">最後の同期：${Sync.lastSync ? new Date(Sync.lastSync).toLocaleTimeString("ja-JP") : "まだ"}</p>
          ${Sync.error ? `<div class="callout ng">${esc(Sync.error)}</div>` : ""}
          <div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="now">今すぐ同期</button><button class="btn ghost" id="out">ログアウト</button></div>
          <p class="muted" style="font-size:12.5px;margin:10px 0 0">ログアウトしても、この端末の記録は消えません。</p>
        </section>` : `
        <section class="panel">
          <p style="margin-top:0">ログインすると、スマホとパソコンなど<b>別の端末で同じ記録</b>を使えます。ログインしなくても、今までどおりこの端末だけで使えます。</p>
          <form id="f" autocomplete="on">
            <label class="field">ID（半角の英小文字・数字、3〜20文字）<input id="aid" name="username" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="20" style="width:100%"></label>
            <label class="field">パスワード（6文字以上）<input id="apw" name="password" type="password" autocomplete="current-password" maxlength="72" style="width:100%"></label>
            ${Sync.error ? `<div class="callout ng">${esc(Sync.error)}</div>` : ""}
            <div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="in" type="submit">ログイン</button><button class="btn ghost" id="up" type="button">新しく登録</button></div>
          </form>
          <p class="muted" style="font-size:12.5px;margin:12px 0 0">メールアドレスは使いません。<b>パスワードを忘れると戻せない</b>ので、ほかのサービスと同じパスワードは使わず、メモしておいてください。登録すると、この端末の今までの記録がそのまま引き継がれます。</p>
        </section>`}`;
      const f = el.querySelector("#f");
      if (f) {
        const run = async mode => {
          const id = el.querySelector("#aid").value, pw = el.querySelector("#apw").value;
          el.querySelectorAll("#f button").forEach(b => b.disabled = true);
          el.querySelector(mode === "signup" ? "#up" : "#in").textContent = "確認中…";
          await Sync.auth(mode, id, pw); draw();
        };
        f.onsubmit = e => { e.preventDefault(); run("login"); };
        el.querySelector("#up").onclick = () => run("signup");
      }
      const now = el.querySelector("#now"); if (now) now.onclick = async () => { now.textContent = "同期中…"; now.disabled = true; await Sync.pull(); draw(); };
      const out = el.querySelector("#out"); if (out) out.onclick = async () => { await Sync.logout(); draw(); };
    };
    draw();
    const off = Sync.on(() => { if (!el.contains(document.activeElement) || document.activeElement === document.body) draw(); });
    return { destroy: off };
  },
};
