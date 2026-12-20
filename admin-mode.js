import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://rpvoajlzkoynimfowzgl.supabase.co";
const SUPABASE_KEY = "sb_publishable_4KCDnpiH2lCjKhKj4s8dmA_Wv71o552";
const MODE_KEY = "campus_one_admin_view";

(async function mountAdminModeSwitch() {
  try {
    if (localStorage.getItem(MODE_KEY) !== "account") return;

    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return;

    // This lookup controls only whether the shortcut is displayed.
    // admin.html and its Edge Function independently enforce admin authorization.
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError || profile?.role !== "admin") return;
    if (document.getElementById("campusAdminModeReturn")) return;

    const style = document.createElement("style");
    style.textContent = `
      #campusAdminModeReturn{
        position:fixed;top:calc(env(safe-area-inset-top,0px) + 76px);
        left:12px;z-index:9999;display:inline-flex;align-items:center;gap:8px;
        border:1px solid rgba(117,180,255,.55);border-radius:13px;
        padding:10px 13px;background:linear-gradient(120deg,#123d70,#1764bc);
        color:#fff;font:700 12px Arial,sans-serif;text-decoration:none;
        box-shadow:0 8px 24px rgba(0,0,0,.22),0 0 18px rgba(22,119,255,.18);
        backdrop-filter:blur(12px);transition:transform .2s,box-shadow .2s;
      }
      #campusAdminModeReturn:active{transform:scale(.96)}
      #campusAdminModeReturn svg{width:18px;height:18px;flex:none}
      @media(min-width:900px){
        #campusAdminModeReturn{top:auto;bottom:22px;left:22px}
      }
    `;
    document.head.appendChild(style);

    const button = document.createElement("a");
    button.id = "campusAdminModeReturn";
    button.href = "admin.html";
    button.setAttribute("aria-label", "العودة إلى وضع إدارة الموقع");
    button.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 7h10a4 4 0 0 1 0 8H8"/>
        <path d="m8 11-4 4 4 4"/>
        <path d="M18 4h2v2h-2z"/>
      </svg>
      <span>العودة إلى وضع الإدارة</span>
    `;
    button.addEventListener("click", () => {
      localStorage.setItem(MODE_KEY, "admin");
    });
    document.body.appendChild(button);
  } catch (error) {
    console.warn("Admin mode switch unavailable:", error);
  }
})();
