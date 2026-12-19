# Hướng Dẫn Đưa Website AutoDrive Launcher Lên GitHub Pages (Miễn Phí 100%)

Thư mục `docs/` đã được đóng gói đầy đủ toàn bộ giao diện trang web, bộ ảnh thực tế, mã VietQR Agribank và file tải trực tiếp **`downloads/AutoDriveLauncher-v3.0.0.apk`**.

---

## Cách 1 — Đẩy bằng Git từ máy tính (Khuyên dùng, chỉ mất 2 phút)

1. **Tạo Repository mới trên GitHub:**
   - Đăng nhập [github.com](https://github.com) → bấm dấu **`+`** góc trên phải → **New repository**.
   - Đặt tên kho (VD: `AutoDriveLauncher`), chọn **Public** → bấm **Create repository**.

2. **Đẩy mã nguồn & thư mục `docs/` lên GitHub** (mở PowerShell trong thư mục `AutoDriveLauncher`):
   ```powershell
   cd "C:\Users\hongh\.gemini\antigravity\scratch\AutoDriveLauncher"
   git init
   git branch -M main
   git add docs/ README.md
   git commit -m "Release AutoDrive Launcher v3.0.0 website & APK"
   git remote add origin https://github.com/<TEN_TAI_KHOAN_CUA_BAN>/AutoDriveLauncher.git
   git push -u origin main
   ```
   *(Nếu bạn muốn đẩy cả mã nguồn Android app lên cùng kho đó, chỉ cần thay `git add docs/ README.md` bằng `git add .` — file `.gitignore` mặc định sẽ giữ kho gọn gàng).*

3. **Bật GitHub Pages:**
   - Mở kho `AutoDriveLauncher` trên GitHub → vào tab **Settings** → chọn **Pages** ở menu trái.
   - Ở mục **Build and deployment → Source**, chọn **Deploy from a branch**.
   - Ở mục **Branch**, chọn **`main`** và thư mục **`/docs`** → bấm **Save**.
   - Chờ khoảng 30–60 giây, tải lại trang sẽ thấy đường link website chính thức:
     `https://<TEN_TAI_KHOAN_CUA_BAN>.github.io/AutoDriveLauncher/`

---

## Cách 2 — Tải thẳng lên trên trình duyệt GitHub (Không cần gõ lệnh Git)

1. Tạo Repository mới đặt tên `AutoDriveLauncher` (chọn **Public**).
2. Chọn **uploading an existing file**, kéo thả toàn bộ thư mục **`docs`** (gồm `index.html`, `.nojekyll`, `assets/`, `downloads/AutoDriveLauncher-v3.0.0.apk`) vào trình duyệt → bấm **Commit changes**.
3. Vào **Settings → Pages → Branch: `main` → Folder: `/docs` → Save**.

---

## Cách cập nhật phiên bản APK mới sau này (`v3.0.1`, `v3.1.0`…)

1. Chép file APK mới (VD `AutoDriveLauncher-v3.0.1.apk`) vào thư mục `docs/downloads/`.
2. Mở `docs/assets/js/app.js`, thêm 1 khối phiên bản mới lên đầu mảng `RELEASES`.
3. Mở `docs/index.html`, cập nhật đường link nút tải sang `downloads/AutoDriveLauncher-v3.0.1.apk`.
4. Chạy `git add docs/ ; git commit -m "Update v3.0.1" ; git push` — GitHub Pages tự động cập nhật sau ~30 giây!
