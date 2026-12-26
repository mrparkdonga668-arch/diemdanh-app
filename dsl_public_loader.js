/* =========================================================================
 * [NO_OBFUSCATE_ZONE: HARMLESS_UI_DSL_LOADER]
 * File vô hại (KHÔNG CẦN LÀM RỐI) — Chỉ nạp cấu hình hiển thị từ marine_ui_config.json
 * hoặc từ Server /api/dsl/ui_config thông qua textContent & CSS Variables (an toàn XSS).
 * ========================================================================= */
(function() {
    "use strict";
    async function loadHarmlessDsl(serverBase) {
        let cfg = null;
        try {
            const r1 = await fetch("./marine_ui_config.json?v=" + Date.now(), { cache: "no-store" });
            if (r1.ok) cfg = await r1.json();
        } catch (_) {}
        if (serverBase) {
            try {
                const r2 = await fetch(serverBase + "/api/dsl/ui_config", { cache: "no-store" });
                const j2 = await r2.json();
                if (j2 && j2.config) cfg = j2.config;
            } catch (_) {}
        }
        if (!cfg) return;
        if (cfg.MAU_CHU_DAO) document.documentElement.style.setProperty("--primary", cfg.MAU_CHU_DAO);
        if (cfg.MAU_NHAN) document.documentElement.style.setProperty("--accent", cfg.MAU_NHAN);
        const setTxt = (id, v) => { const el = document.getElementById(id); if (el && v) el.textContent = v; };
        setTxt("dsl-title", cfg.TIEU_DE_SV);
        setTxt("dsl-dept", cfg.TEN_KHOA);
        setTxt("dsl-school-title", cfg.TEN_TRUONG ? ("🔐 " + cfg.TEN_TRUONG) : "");
        setTxt("otp-guide-text", cfg.HUONG_DAN_OTP);
        const banner = document.getElementById("dsl-banner");
        if (banner) {
            if (cfg.BANNER_THONG_BAO && cfg.THONG_BAO_SV) {
                banner.textContent = "📢 " + cfg.THONG_BAO_SV;
                banner.style.display = "block";
            } else {
                banner.style.display = "none";
            }
        }
        const lawBox = document.getElementById("law-banner");
        if (lawBox && cfg.CANH_BAO_LUAT_91_2025 === false) lawBox.style.display = "none";
    }
    window.MarineApplyHarmlessDsl = loadHarmlessDsl;
})();
