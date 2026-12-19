// Danh sách các phiên bản APK — mỗi lần nâng cấp chỉ cần thêm 1 mục mới lên đầu mảng này
const RELEASES = [
  {
    version: "3.0.0",
    date: "19/12/2026",
    size: "7,62 MB",
    file: "downloads/AutoDriveLauncher-v3.0.0.apk",
    isLatest: true,
    sha256: "ccc4ebd28eb0c8ef70bd4dfc4124a28ed4fd77404ad55156a5b7d28b8a21ff57",
    notes: [
      "Tự động xuất tên file APK theo từng số phiên bản (AutoDriveLauncher-v3.0.0.apk).",
      "15 mẫu xe góc chính diện sắc nét (thêm Kia Seltos, Ford Ranger Wildtrak, VinFast VF 8) chuẩn WebP gọn nhẹ + Gara lưu nhiều ảnh cá nhân.",
      "Hiệu ứng Đèn pha LED & Bóng gầm 3D + HUD Lái Đêm Toàn Màn Hình v2 (hỗ trợ Lật gương kính lái & điều khiển nhạc).",
      "Bố cục Home linh hoạt (Đảo cột Trái↔Phải, Swap 2 khung, Tỷ lệ cột & Độ bo góc 10/18/24dp).",
      "Mini-Map GPS v3 (xoay hướng xe Heading-Up, La bàn, Zoom +/-/◎) & Khung Thời tiết 5 ngày + La bàn GPS.",
      "Nhúng trực tiếp mọi app đã cài chạy song song 2 khung qua Dual Virtual Display + Shizuku (không cần Root).",
      "Lịch sử Hành trình SQLite, hỗ trợ phím cứng vô-lăng (SWC) & kết nối OBD2 Bluetooth (ELM327).",
      "Bỏ khung viền màn hình Toàn bộ ứng dụng 7×4 (icon lớn sắc nét) & gỡ phần cảnh báo tốc độ để phát triển riêng sau."
    ]
  },
  {
    version: "2.0.0",
    date: "19/12/2026",
    size: "12,5 MB",
    file: null,
    isLatest: false,
    notes: [
      "Kho 31 Theme chia 4 chủ đề (Màu sắc, Phong cảnh, 4 Mùa, Ngũ Hành Bản Mệnh có tra theo năm sinh).",
      "3 phong cách Đồng hồ tốc độ (Tối giản, Thể thao Sport, HUD số lớn) & viền sáng Ambient Glow.",
      "4 hoa văn chìm nền Home, thanh Dock toàn chiều ngang nhấn giữ thêm/bớt, luôn hiện thanh System Bars.",
      "Lời chào giọng nói tiếng Việt (TTS), bảng chỉnh nhanh Âm lượng/Độ sáng & mã VietQR Agribank."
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
      : `<span class="spec-tag">Đã tích hợp trong v3.0.0</span>`;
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
