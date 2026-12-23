// Danh sách các phiên bản APK — mỗi lần nâng cấp chỉ cần thêm 1 mục mới lên đầu mảng này
const RELEASES = [
  {
    version: "4.1.0",
    date: "23/12/2026",
    size: "9,03 MB",
    file: "downloads/AutoDriveLauncher-v4.1.0.apk",
    isLatest: true,
    sha256: "7e43c7cd1272c175edaa6e96f701924fd201a455937f74072dd4fdece83bc1a9",
    notes: [
      "Tinh gọn & phối lại toàn bộ 32 Theme tách biệt màu sắc rõ rệt (8 Cảnh thật Việt Nam • 11 Màu buồng lái độc bản • 4 Cảnh Vector • 4 Mùa • 5 Ngũ Hành Bản Mệnh; chuyển riêng Mùa Đông & Mệnh Kim sang nền sáng dịu chống chói ban ngày).",
      "Khắc phục triệt để tiếng lời chào & thông báo bé trên đầu OXPRO/FYT: ép phát giọng nói TTS qua luồng loa Media chính (STREAM_MUSIC), xin AudioFocus tự hạ nhỏ nhạc khi đọc, tích hợp khuếch đại LoudnessEnhancer (0 → +15 dB, mặc định +10 dB) kèm thanh chỉnh & nút Nghe thử trong Cài đặt.",
      "Căn bằng phẳng chân bánh xe, giảm hơn 50% cảm giác vểnh đuôi trên toàn bộ 25 mẫu xe Gara (giữ nguyên Hyundai Avante 2011 làm chuẩn)."
    ]
  },
  {
    version: "4.0.1",
    date: "23/12/2026",
    size: "9,03 MB",
    file: null,
    isLatest: false,
    notes: [
      "Khắc phục triệt để lỗi cửa sổ Freeform (YouTube, Vietmap…) đè lên hộp thoại: tự động căn gọn bảng Điều khiển nhanh (Âm lượng/Độ sáng), Gara xe, Chọn ứng dụng Dock, Menu khung & HUD Lái đêm sang cột đối diện khung app (YouTube/Vietmap vẫn chạy liên tục không bị che hay gián đoạn)."
    ]
  },
  {
    version: "4.0.0",
    date: "23/12/2026",
    size: "9,03 MB",
    file: null,
    isLatest: false,
    notes: [
      "Tối ưu hiệu năng chuyên sâu cho màn hình ô tô đời cũ 2GB RAM (1024×600): thêm 3 Chế độ Hiệu năng (Tự động / Siêu nhẹ / Đầy đủ 3D), đồng hồ tốc độ 0% CPU khi đỗ xe, Lazy-load MapView/WebView bằng ViewStub tiết kiệm 80–120 MB RAM, cache ảnh RGB_565 & Smart Resume.",
      "Thêm 3 Góc nhìn tài xế (Cân bằng 53/47, Khung App lớn 40/60, Tập trung Lái xe) + 2 cỡ Thanh Dock (Gọn 50dp / Chuẩn 62dp).",
      "Thêm Thanh chuyển nhanh 3 app yêu thích 1 chạm ngay cạnh dấu + trong khung vuông lớn (nhấn giữ icon để đổi app ghim)."
    ]
  },
  {
    version: "3.4.0",
    date: "23/12/2026",
    size: "9,01 MB",
    file: null,
    isLatest: false,
    notes: [
      "Nâng cấp kiến trúc 1 Khung Ứng dụng Vuông Lớn (0dp không bo góc khớp 100% mép app khi chạy) toàn chiều cao cột phải.",
      "Chuyển sang SurfaceView + idleSurface keep-alive kết hợp HomeKeepService giúp giữ phiên ứng dụng ổn định, không nhấp nháy hay tải lại khi chuyển màn hình."
    ]
  },
  {
    version: "3.2.0",
    date: "21/12/2026",
    size: "9,00 MB",
    file: null,
    isLatest: false,
    notes: [
      "Bổ sung trọn bộ 6 màu Ford EcoSport (2016–2020) — nâng Gara lên 26 mẫu xe • 9 hãng chia 3 cấp Hãng → Dòng xe → Màu sơn.",
      "Tỷ lệ thu phóng Virtual Supersampling chống phóng to (55%–100%, mặc định 75%), bắt tín hiệu ACC ON/OFF & công cụ Chẩn đoán 1 chạm OXPRO/FYT/TS10."
    ]
  },
  {
    version: "3.1.0",
    date: "20/12/2026",
    size: "8,63 MB",
    file: null,
    isLatest: false,
    notes: [
      "8 Theme ảnh thật Việt Nam (Cờ Đỏ Sao Vàng, Hà Nội Hồ Gươm, Hà Giang Mã Pí Lèng, TP.HCM Landmark 81, Hạ Long, Hải Vân, Đà Lạt, Đêm Cực Quang).",
      "HUD Lái Đêm Toàn Màn Hình v2 (Lật gương kính lái), Mini-Map GPS v3 (Heading-Up), OBD2 Bluetooth ELM327, phím cứng vô-lăng SWC & màn hình Ứng dụng 7×4 không viền."
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initTabs();
  initReleases();
  initLightbox();
  initCopyButtons();
});

function initMobileNav() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function initTabs() {
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const buttons = group.querySelectorAll(".tab-btn");
    const panels = group.querySelectorAll(".tab-panel");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab-target");
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((p) => p.classList.toggle("active", p.id === target));
      });
    });
  });
}

function initReleases() {
  const container = document.getElementById("releaseList");
  if (!container) return;
  container.innerHTML = RELEASES.map((rel) => {
    const badge = rel.isLatest
      ? `<span class="brand-ver">Mới nhất</span>`
      : `<span class="spec-tag">Bản trước</span>`;
    const actionBtn = rel.file
      ? `<a class="btn btn-primary btn-sm" href="${rel.file}" download>⬇ Tải v${rel.version} (${rel.size})</a>`
      : `<span class="spec-tag">Đã tích hợp trong v4.1.0</span>`;
    const notesHtml = rel.notes.map((n) => `<li>${n}</li>`).join("");
    return `
      <div class="glass-card release-item">
        <div>
          <h4>AutoDrive Launcher v${rel.version} ${badge}</h4>
          <p style="font-size:0.82rem;color:#94a3b8;margin-top:4px;">Phát hành: ${rel.date} • Dung lượng: ${rel.size}</p>
          <ul>${notesHtml}</ul>
        </div>
        <div>${actionBtn}</div>
      </div>
    `;
  }).join("");
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  if (!lightbox || !lbImg || triggers.length === 0) return;

  let currentIdx = 0;

  function showAt(idx) {
    currentIdx = (idx + triggers.length) % triggers.length;
    const el = triggers[currentIdx];
    lbImg.src = el.getAttribute("data-lightbox-src");
    lbCap.textContent = el.getAttribute("data-lightbox-caption") || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  triggers.forEach((el, idx) => {
    el.addEventListener("click", () => showAt(idx));
  });

  document.getElementById("lightboxClose")?.addEventListener("click", closeLb);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => showAt(currentIdx - 1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => showAt(currentIdx + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLb();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showAt(currentIdx - 1);
    if (e.key === "ArrowRight") showAt(currentIdx + 1);
  });
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy-text") || "";
      const label = btn.getAttribute("data-copy-toast") || "Đã sao chép vào bộ nhớ tạm!";
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(label);
      }
    });
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
