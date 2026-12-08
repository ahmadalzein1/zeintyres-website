/* Zein Tyres website chat bubble.
   Add to any page:
   <script src="/chat/widget.js" defer></script>
   Optional: data-color="#dc143c" to change the accent colour.
   Follows the host page: Arabic when <html lang="ar…">, dark when <html data-theme="dark">. */
(function () {
  if (window.__zeinChat) return;
  window.__zeinChat = true;

  var script = document.currentScript;
  var API = "https://crxnpowkpsdejhfacsew.supabase.co/functions/v1/chatbot";
  var ACCENT = (script && script.getAttribute("data-color")) || "#dc143c";
  var PHONE = "03010150";
  var STORE = "zein-chat-v1";
  var TEASER = "zein-chat-teaser";

  var TEXT = {
    en: {
      launcher: "Chat with our AI",
      title: "Zein Tyres Assistant",
      status: "AI assistant · Replies instantly",
      welcome: "Hi! I'm the Zein Tyres AI assistant 👋\nSend me your tyre size (e.g. 205/55/16) and I'll give you prices right away. I can also help with opening hours, location and services.",
      teaser: "Need tyre prices? Ask our AI assistant, it replies instantly.",
      chips: ["Tyre prices", "Opening hours", "Where are you?", "Roadside help"],
      placeholder: "Ask about tyres, prices, hours…",
      note: "AI replies may not be perfect. To talk to a person, call ",
      call: "Call Zein Tyres",
      close: "Close chat",
      send: "Send",
      dismiss: "Dismiss",
      failed: "Sorry, please call " + PHONE + ".",
    },
    ar: {
      launcher: "احكي مع مساعدنا الذكي",
      title: "مساعد زين للإطارات",
      status: "مساعد ذكاء اصطناعي · بيرد فوراً",
      welcome: "أهلا! أنا مساعد زين للإطارات الذكي 👋\nابعتلي قياس الدولاب (مثلاً 205/55/16) ومنعطيك الأسعار فوراً. فيني ساعدك كمان بالدوام والموقع والخدمات.",
      teaser: "بدك أسعار دواليب؟ اسأل مساعدنا الذكي، بيرد فوراً.",
      chips: ["أسعار الدواليب", "شو الدوام؟", "وين موقعكن؟", "خدمة على الطريق"],
      placeholder: "اسأل عن الدواليب، الأسعار، الدوام…",
      note: "أجوبة الذكاء الاصطناعي ممكن ما تكون دقيقة. لتحكي مع حدا، اتصل على ",
      call: "اتصل بزين للإطارات",
      close: "سكّر المحادثة",
      send: "ابعت",
      dismiss: "سكّر",
      failed: "عذراً، اتصل على " + PHONE + " لو سمحت.",
    },
  };

  // ---------- state (storage can be blocked; the chat still works without it) ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify({ visitorId: state.visitorId, history: state.history.slice(-50), savedAt: Date.now() })); } catch (e) {}
  }
  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "v" + Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  }
  var saved = load();
  var fresh = saved.savedAt && Date.now() - saved.savedAt < 24 * 3600 * 1000;
  var state = {
    visitorId: saved.visitorId || newId(),
    history: fresh ? saved.history || [] : [],
    busy: false,
    open: false,
    unread: 0,
  };

  // ---------- icons ----------
  function icon(paths, filled) {
    return "<svg viewBox='0 0 24 24' fill='" + (filled ? "currentColor" : "none") + "' stroke='" + (filled ? "none" : "currentColor") +
      "' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>" + paths + "</svg>";
  }
  var I_CHAT = icon("<path d='M7.9 20A9 9 0 1 0 4 16.1L2 22Z'/><path d='M12 7.5l1.1 2.4 2.4 1.1-2.4 1.1L12 14.5l-1.1-2.4L8.5 11l2.4-1.1z' fill='currentColor' stroke-width='1'/>");
  var I_DOWN = icon("<path d='m6 9 6 6 6-6'/>");
  var I_X = icon("<path d='M18 6 6 18M6 6l12 12'/>");
  var I_SEND = icon("<path d='M12 19V5M5 12l7-7 7 7'/>");
  var I_PHONE = icon("<path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'/>");

  // ---------- DOM ----------
  var host = document.createElement("div");
  host.style.cssText = "position:fixed;z-index:2147483000;bottom:0;right:0;";
  // Smooth-scroll libraries (Lenis on zeintyres.com) swallow wheel events page-wide;
  // without this the message list can't be scrolled with a mouse wheel.
  host.setAttribute("data-lenis-prevent", "");
  document.body.appendChild(host);
  var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

  var LOGO = new URL("logo.png", script.src).href;
  root.innerHTML =
    "<style>" +
    ":host{all:initial}" +
    "*{box-sizing:border-box;margin:0;font-family:'Plus Jakarta Sans','IBM Plex Sans Arabic',system-ui,-apple-system,'Segoe UI',Tahoma,Arial,sans-serif}" +
    ".w{--accent:" + ACCENT + ";--bg:#fff;--bg2:#f6f6f7;--text:#18181b;--muted:#6b6b76;--line:rgba(17,17,20,.09);--bot:#fff;--chip:#fff;--thumb:rgba(17,17,20,.18);" +
    "--shadow:0 2px 6px rgba(16,16,20,.06),0 24px 60px -12px rgba(16,16,20,.32);color:var(--text)}" +
    ".w.dark{--bg:#141417;--bg2:#0e0e10;--text:#ececf1;--muted:#9d9da8;--line:rgba(255,255,255,.08);--bot:#1f1f24;--chip:#1a1a1e;--thumb:rgba(255,255,255,.16);" +
    "--shadow:0 2px 6px rgba(0,0,0,.4),0 24px 60px -12px rgba(0,0,0,.85)}" +
    "button{font:inherit;color:inherit}" +
    "button:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}" +

    // launcher: a labelled pill on wide screens, a round button on phones
    ".btn{position:fixed;right:20px;bottom:20px;height:56px;min-width:56px;padding:0;padding-inline:16px 22px;border-radius:28px;border:0;cursor:pointer;" +
    "background:var(--accent);box-shadow:0 10px 28px -6px rgba(0,0,0,.35);background:linear-gradient(135deg,var(--accent),color-mix(in srgb,var(--accent) 72%,#000));color:#fff;" +
    "box-shadow:0 10px 28px -6px color-mix(in srgb,var(--accent) 55%,transparent),0 2px 6px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.18);" +
    "display:flex;align-items:center;gap:10px;font-size:15px;font-weight:700;letter-spacing:.1px;transition:transform .2s cubic-bezier(.34,1.56,.64,1),box-shadow .2s}" +
    ".btn:hover{transform:translateY(-2px)}" +
    ".btn:active{transform:scale(.97)}" +
    ".btn .ic{position:relative;width:26px;height:26px;display:flex}" +
    ".btn svg{width:26px;height:26px}" +
    ".btn .ic-close{display:none}" +
    ".w.open .btn{padding:0;width:56px}" +
    ".w.open .btn .lbl,.w.open .btn .ic-chat{display:none}" +
    ".w.open .btn .ic-close{display:flex}" +
    ".badge{position:absolute;top:-6px;right:-9px;background:#fff;color:var(--accent);font-size:9px;font-weight:800;line-height:1;padding:3px 4px;border-radius:6px;letter-spacing:.3px;box-shadow:0 1px 3px rgba(0,0,0,.25)}" +
    ".w.open .badge{display:none}" +
    ".unread{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#16a34a;color:#fff;font-size:11px;font-weight:700;display:none;align-items:center;justify-content:center;border:2px solid #fff}" +
    ".unread.on{display:flex}" +
    "@media (max-width:640px){.btn{width:58px;height:58px;padding:0;justify-content:center;border-radius:50%}.btn .lbl{display:none}}" +

    // teaser shown once per visit until the chat is opened
    ".teaser{position:fixed;right:20px;bottom:90px;width:290px;max-width:calc(100vw - 40px);background:var(--bg);color:var(--text);border:1px solid var(--line);border-radius:16px;" +
    "box-shadow:var(--shadow);padding:14px;padding-inline-end:36px;display:flex;gap:11px;align-items:flex-start;cursor:pointer;" +
    "opacity:0;transform:translateY(8px) scale(.98);pointer-events:none;transition:opacity .3s,transform .35s cubic-bezier(.16,1,.3,1)}" +
    ".teaser.on{opacity:1;transform:none;pointer-events:auto}" +
    ".w.open .teaser{display:none}" +
    ".teaser b{display:block;font-size:13px;margin-bottom:2px}" +
    ".teaser p{font-size:13px;line-height:1.45;color:var(--muted)}" +
    ".tx{position:absolute;top:8px;inset-inline-end:8px;width:24px;height:24px;border:0;background:none;border-radius:6px;cursor:pointer;color:var(--muted);display:flex;align-items:center;justify-content:center}" +
    ".tx:hover{background:var(--bg2)}" +
    ".tx svg{width:14px;height:14px}" +

    // avatar with the "online" dot
    ".av{position:relative;flex:none;width:36px;height:36px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px var(--line)}" +
    ".av img{width:100%;height:100%;border-radius:50%;object-fit:contain;transform:scale(1.08)}" +
    ".av .on{position:absolute;right:-1px;bottom:-1px;width:11px;height:11px;border-radius:50%;background:#22c55e;border:2px solid var(--bg)}" +

    // panel
    ".panel{position:fixed;right:20px;bottom:88px;width:384px;height:600px;max-height:calc(100vh - 108px);background:var(--bg);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);" +
    "display:flex;flex-direction:column;overflow:hidden;visibility:hidden;opacity:0;transform:translateY(12px) scale(.97);transform-origin:bottom right;" +
    "transition:opacity .22s,transform .3s cubic-bezier(.16,1,.3,1),visibility 0s .3s}" +
    ".w.open .panel{visibility:visible;opacity:1;transform:none;transition:opacity .22s,transform .3s cubic-bezier(.16,1,.3,1)}" +
    ".head{position:relative;background:linear-gradient(135deg,#17171b,#0b0b0d);color:#fff;padding:16px 14px 16px 18px;display:flex;align-items:center;gap:12px}" +
    ".head::after{content:'';position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,var(--accent),transparent)}" +
    ".head .av{width:44px;height:44px;box-shadow:0 0 0 2px rgba(255,255,255,.12)}" +
    ".head .av .on{border-color:#131316;width:12px;height:12px}" +
    ".who{min-width:0;flex:1}" +
    ".title{font-weight:700;font-size:15.5px;line-height:1.25;display:flex;align-items:center;gap:7px}" +
    ".ai{font-size:10px;font-weight:800;letter-spacing:.4px;padding:2px 6px;border-radius:6px;background:var(--accent);color:#fff;line-height:1.3}" +
    ".sub{font-size:12px;color:rgba(255,255,255,.66);margin-top:3px;display:flex;align-items:center;gap:6px}" +
    ".hbtn{flex:none;width:36px;height:36px;border:0;border-radius:10px;background:rgba(255,255,255,.08);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none;transition:background .15s}" +
    ".hbtn:hover{background:rgba(255,255,255,.16)}" +
    ".hbtn svg{width:18px;height:18px}" +
    ".msgs{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:18px 14px 8px;background:var(--bg2);display:flex;flex-direction:column;gap:6px}" +
    // Firefox only: in Chrome, scrollbar-width would override the rules below
    // and bring back the arrow buttons at each end.
    "@supports not selector(::-webkit-scrollbar){.msgs,textarea{scrollbar-width:thin;scrollbar-color:var(--thumb) transparent}}" +
    ".msgs::-webkit-scrollbar,textarea::-webkit-scrollbar{width:6px}.msgs::-webkit-scrollbar-track,textarea::-webkit-scrollbar-track{background:transparent}" +
    ".msgs::-webkit-scrollbar-thumb,textarea::-webkit-scrollbar-thumb{background:var(--thumb);border-radius:3px}" +
    ".row{display:flex;align-items:flex-end;gap:8px;max-width:88%}" +
    ".row.bot{align-self:flex-start}" +
    ".row.me{align-self:flex-end}" +
    ".row .av{width:26px;height:26px}" +
    ".row .av.ghost{visibility:hidden}" +
    ".m{padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word;unicode-bidi:plaintext;animation:in .25s cubic-bezier(.16,1,.3,1)}" +
    ".bot .m{background:var(--bot);color:var(--text);border:1px solid var(--line);border-end-start-radius:5px}" +
    ".me .m{background:var(--accent);color:#fff;border-end-end-radius:5px}" +
    ".m a{color:inherit;text-decoration:underline;word-break:break-all}" +
    ".chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:6px;margin-inline-start:34px}" +
    ".chip{border:1px solid var(--accent);border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);background:var(--chip);color:var(--accent);font-size:13px;font-weight:600;padding:7px 12px;border-radius:999px;cursor:pointer;transition:background .15s,color .15s}" +
    ".w.dark .chip{color:color-mix(in srgb,var(--accent) 70%,#fff)}" +
    ".chip:hover{background:var(--accent);color:#fff}" +
    ".typing{display:flex;gap:4px;padding:13px 14px}" +
    ".typing i{width:7px;height:7px;border-radius:50%;background:var(--muted);animation:b 1.2s infinite}" +
    ".typing i:nth-child(2){animation-delay:.2s}.typing i:nth-child(3){animation-delay:.4s}" +
    "@keyframes b{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}" +
    "@keyframes in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}" +
    ".foot{padding:10px 12px 10px;background:var(--bg);border-top:1px solid var(--line)}" +
    ".field{display:flex;align-items:flex-end;gap:6px;background:var(--bg2);border:1px solid var(--line);border-radius:22px;padding:5px;padding-inline-start:14px;transition:border-color .15s,box-shadow .15s}" +
    ".field:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 15%,transparent)}" +
    "textarea{flex:1;resize:none;border:0;background:none;padding:8px 0;font-size:16px;line-height:1.4;max-height:100px;overflow-y:hidden;outline:none;unicode-bidi:plaintext;color:var(--text)}" +
    "textarea::placeholder{color:var(--muted)}" +
    ".send{flex:none;width:36px;height:36px;border:0;border-radius:50%;background:var(--accent);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:opacity .15s,transform .15s}" +
    ".send:hover{transform:scale(1.06)}" +
    ".send:disabled{opacity:.35;cursor:default;transform:none}" +
    ".send svg{width:18px;height:18px}" +
    ".note{font-size:11px;color:var(--muted);text-align:center;margin-top:8px;line-height:1.4}" +
    ".note a{color:inherit;font-weight:600}" +
    // Full screen on phones. Pinned to all four edges rather than 100vw, which
    // can be wider than the visible page and push it sideways. The safe-area
    // insets keep the header clear of the notch and the input above the home bar.
    "@media (max-width:480px){.panel{top:0;left:0;right:0;bottom:0;width:auto;height:auto;max-height:none;border-radius:0;border:0;transform:translateY(24px)}" +
    ".head{padding-top:calc(16px + env(safe-area-inset-top))}.foot{padding-bottom:calc(10px + env(safe-area-inset-bottom))}" +
    ".w.open .btn{display:none}.teaser{bottom:92px}}" +
    "@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}" +
    "</style>" +
    "<div class='w'>" +
    "  <div class='panel' role='dialog' aria-modal='false'>" +
    "    <div class='head'>" +
    "      <div class='av'><img src='" + LOGO + "' alt=''><span class='on'></span></div>" +
    "      <div class='who'><div class='title'><span class='t-title'></span><span class='ai'>AI</span></div><div class='sub t-status'></div></div>" +
    "      <a class='hbtn call' href='tel:" + PHONE + "'>" + I_PHONE + "</a>" +
    "      <button class='hbtn x'>" + I_DOWN + "</button>" +
    "    </div>" +
    "    <div class='msgs' aria-live='polite'></div>" +
    "    <div class='foot'>" +
    "      <div class='field'><textarea rows='1'></textarea><button class='send'>" + I_SEND + "</button></div>" +
    "      <div class='note'><span class='t-note'></span><a href='tel:" + PHONE + "' dir='ltr'>" + PHONE + "</a></div>" +
    "    </div>" +
    "  </div>" +
    "  <div class='teaser' role='status'>" +
    "    <div class='av'><img src='" + LOGO + "' alt=''><span class='on'></span></div>" +
    "    <div><b class='t-title'></b><p class='t-teaser'></p></div>" +
    "    <button class='tx'>" + I_X + "</button>" +
    "  </div>" +
    "  <button class='btn' aria-expanded='false'>" +
    "    <span class='ic ic-chat'>" + I_CHAT + "<span class='badge'>AI</span></span>" +
    "    <span class='ic ic-close'>" + I_DOWN + "</span>" +
    "    <span class='lbl'></span>" +
    "    <span class='unread'></span>" +
    "  </button>" +
    "</div>";

  var $ = function (s) { return root.querySelector(s); };
  var w = $(".w"), panel = $(".panel"), msgs = $(".msgs"), input = $("textarea"), sendBtn = $(".send"),
      btn = $(".btn"), teaser = $(".teaser"), unread = $(".unread");
  var t = TEXT.en;

  // ---------- follow the host page's language and theme ----------
  function applyPage() {
    var html = document.documentElement;
    t = /^ar/i.test(html.lang) ? TEXT.ar : TEXT.en;
    w.dir = t === TEXT.ar ? "rtl" : "ltr";
    w.classList.toggle("dark", html.getAttribute("data-theme") === "dark");
    root.querySelectorAll(".t-title").forEach(function (el) { el.textContent = t.title; });
    $(".t-status").textContent = t.status;
    $(".t-teaser").textContent = t.teaser;
    $(".t-note").textContent = t.note;
    $(".lbl").textContent = t.launcher;
    $(".call").setAttribute("aria-label", t.call);
    $(".call").title = t.call;
    $(".x").setAttribute("aria-label", t.close);
    $(".tx").setAttribute("aria-label", t.dismiss);
    sendBtn.setAttribute("aria-label", t.send);
    input.placeholder = t.placeholder;
    input.setAttribute("aria-label", t.placeholder);
    panel.setAttribute("aria-label", t.title);
    btn.setAttribute("aria-label", state.open ? t.close : t.launcher);
    if (state.open) render();
  }
  if (window.MutationObserver) {
    new MutationObserver(applyPage).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  }

  function linkify(text) {
    var esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return esc.replace(/https?:\/\/[^\s<]+[^\s<.,)]/g, function (u) {
      return "<a href='" + u + "' target='_blank' rel='noopener'>" + u + "</a>";
    });
  }

  // One row per message. The bot's avatar only shows on the last bubble of a run,
  // like most messengers, so a burst of replies reads as one turn.
  function row(from, html, showAvatar) {
    var r = document.createElement("div");
    r.className = "row " + from;
    if (from === "bot") {
      var a = document.createElement("div");
      a.className = "av" + (showAvatar ? "" : " ghost");
      a.innerHTML = "<img src='" + LOGO + "' alt=''>";
      r.appendChild(a);
    }
    var m = document.createElement("div");
    m.className = "m";
    m.dir = "auto";
    m.innerHTML = html;
    r.appendChild(m);
    msgs.appendChild(r);
    return m;
  }

  function render() {
    msgs.innerHTML = "";

    var h = state.history;
    row("bot", linkify(t.welcome), !h.length || h[0].from === "me");
    if (!h.length) {
      var chips = document.createElement("div");
      chips.className = "chips";
      t.chips.forEach(function (c) {
        var b = document.createElement("button");
        b.className = "chip";
        b.textContent = c;
        b.onclick = function () { send(c); };
        chips.appendChild(b);
      });
      msgs.appendChild(chips);
    }
    h.forEach(function (m, i) {
      var from = m.from === "me" ? "me" : "bot";
      var next = h[i + 1];
      var last = !(next && next.from !== "me") && !(state.busy && i === h.length - 1 && from === "bot");
      row(from, linkify(m.text), last);
    });
    if (state.busy) {
      var typing = row("bot", "", true);
      typing.className = "m typing";
      typing.innerHTML = "<i></i><i></i><i></i>";
    }
    msgs.scrollTop = msgs.scrollHeight;
    sendBtn.disabled = state.busy || !input.value.trim();
  }

  function addMsg(from, text) {
    state.history.push({ from: from, text: text });
    save();
    if (from === "bot" && !state.open) {
      state.unread++;
      unread.textContent = state.unread;
      unread.classList.add("on");
    }
    render();
  }

  function request(path, body) {
    return fetch(API + path, body
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : undefined
    ).then(function (r) { return r.json(); });
  }

  function receive(replies, attempt) {
    if (replies && replies.length) {
      state.busy = false;
      replies.forEach(function (r) { addMsg("bot", r); });
      return;
    }
    if (attempt >= 8) { // ~3 minutes
      state.busy = false;
      addMsg("bot", t.failed);
      return;
    }
    request("/webchat/poll?visitorId=" + encodeURIComponent(state.visitorId))
      .then(function (d) { receive(d.replies, attempt + 1); })
      .catch(function () { setTimeout(function () { receive([], attempt + 1); }, 3000); });
  }

  function send(preset) {
    var text = (typeof preset === "string" ? preset : input.value).trim();
    if (!text || state.busy) return;
    if (typeof preset !== "string") {
      input.value = "";
      input.style.height = "";
      input.style.overflowY = "";
    }
    state.busy = true;
    addMsg("me", text);
    request("/webchat/message", { visitorId: state.visitorId, text: text })
      .then(function (d) { receive(d.replies, 0); })
      .catch(function () { receive([], 0); });
  }

  function hideTeaser() {
    teaser.classList.remove("on");
    try { sessionStorage.setItem(TEASER, "1"); } catch (e) {}
  }

  function setOpen(open) {
    state.open = open;
    w.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? t.close : t.launcher);
    if (open) {
      hideTeaser();
      state.unread = 0;
      unread.classList.remove("on");
      render();
      // On phones, focusing here pops the keyboard over the chat before the
      // visitor has read anything - let them tap the box when they're ready.
      if (!matchMedia("(max-width:480px)").matches) input.focus();
    }
  }

  btn.onclick = function () { setOpen(!state.open); };
  $(".x").onclick = function () { setOpen(false); btn.focus(); };
  teaser.onclick = function () { setOpen(true); };
  $(".tx").onclick = function (e) { e.stopPropagation(); hideTeaser(); };
  root.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && state.open) { setOpen(false); btn.focus(); }
  });
  sendBtn.onclick = send;
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  });
  input.addEventListener("input", function () {
    input.style.height = "";
    input.style.height = Math.min(input.scrollHeight, 100) + "px";
    input.style.overflowY = input.scrollHeight > 100 ? "auto" : "hidden";
    sendBtn.disabled = state.busy || !input.value.trim();
  });

  applyPage();
  sendBtn.disabled = true;

  // Introduce the assistant once per visit, only to people who haven't chatted yet.
  var seen = false;
  try { seen = sessionStorage.getItem(TEASER) === "1"; } catch (e) {}
  if (!seen && !state.history.length) {
    setTimeout(function () { if (!state.open) teaser.classList.add("on"); }, 4000);
  }
})();
