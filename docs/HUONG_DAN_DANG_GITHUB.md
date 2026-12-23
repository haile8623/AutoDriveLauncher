# Hướng Dẫn Đưa / Cập Nhật Website AutoDrive Launcher v4.1.0 Lên GitHub Pages (Tiếng Việt 100%)

Thư mục `docs/` đã được cập nhật trọn vẹn lên phiên bản **`v4.1.0`**, bao gồm:
- File tải trực tiếp duy nhất **`docs/downloads/AutoDriveLauncher-v4.1.0.apk`** (`9,03 MB`, đã dọn sạch các bản APK cũ `v3.0.0` và `v3.1.0`).
- Bộ ảnh chụp thực tế mới nhất của `v4.0` – `v4.1` (`1280×720` và màn cũ `1024×600`).
- Mã **VietQR Agribank** của tác giả **Le Hai** (`STK: 8200205069694`) và hướng dẫn cài đặt chi tiết.

---

## Cách 1 — Cập nhật trực tiếp trên trình duyệt GitHub (Nhanh nhất, không cần gõ lệnh)

### Trường hợp bạn ĐÃ có sẵn kho `AutoDriveLauncher` trên GitHub:
1. Mở kho `AutoDriveLauncher` trên [github.com](https://github.com) bằng trình duyệt máy tính.
2. **Xóa 2 file APK cũ trên GitHub (cho kho gọn nhẹ):**
   - Bấm vào thư mục `docs` → `downloads`.
   - Bấm vào file `AutoDriveLauncher-v3.0.0.apk` (nếu có) → bấm biểu tượng **`...`** góc trên phải → **Delete file** → **Commit changes**.
   - Làm tương tự để xóa `AutoDriveLauncher-v3.1.0.apk` (nếu có).
3. **Tải bản `v4.1.0` mới lên:**
   - Quay lại trang gốc của kho `AutoDriveLauncher` → bấm nút **Add file** (Thêm tệp) → chọn **Upload files** (Tải tệp lên).
   - Mở thư mục `C:\Users\hongh\.gemini\antigravity\scratch\AutoDriveLauncher` trên máy tính, kéo thả toàn bộ thư mục **`docs`** và tệp **`README.md`** vào khung tải lên của trình duyệt (GitHub sẽ tự ghi đè các tệp đã cập nhật).
   - Chờ tải xong hết ảnh & tệp `AutoDriveLauncher-v4.1.0.apk` → kéo xuống cuối trang nhập ghi chú `Cap nhat AutoDrive Launcher v4.1.0` → bấm nút xanh **Commit changes** (Lưu thay đổi).
4. Chờ khoảng **30–60 giây** rồi mở lại đường link trang web GitHub Pages của bạn (nhấn `Ctrl + F5` để tải giao diện mới nhất).

### Trường hợp bạn tạo kho mới lần đầu:
1. Đăng nhập [github.com](https://github.com) → bấm dấu **`+`** góc trên phải → **New repository** → đặt tên `AutoDriveLauncher` → chọn **Public** → **Create repository**.
2. Bấm **uploading an existing file** → kéo thả thư mục **`docs`** và tệp **`README.md`** vào → bấm **Commit changes**.
3. Vào thẻ **Settings** → cột trái chọn **Pages** → mục **Branch** chọn **`main`** và thư mục **`/docs`** → bấm **Save**.
4. Chờ ~60 giây, địa chỉ web chính thức sẽ hiện ở đầu trang: `https://<TEN_TAI_KHOAN_GITHUB>.github.io/AutoDriveLauncher/`

---

## Cách 2 — Đẩy nhanh bằng lệnh Git (PowerShell)

Mở **PowerShell** trên Windows và chạy (thay `<TEN_TAI_KHOAN_GITHUB>` bằng tên tài khoản GitHub của bạn):

```powershell
cd "C:\Users\hongh\.gemini\antigravity\scratch\AutoDriveLauncher"
git init
git branch -M main
git add docs/ README.md
git commit -m "Cap nhat AutoDrive Launcher v4.1.0"
git remote add origin https://github.com/<TEN_TAI_KHOAN_GITHUB>/AutoDriveLauncher.git
git push -u origin main --force
```
