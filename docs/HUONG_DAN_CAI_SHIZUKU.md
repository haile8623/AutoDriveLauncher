# Hướng Dẫn Chi Tiết Cài Đặt & Kích Hoạt Shizuku Cho Màn Hình Ô Tô Android (OXPRO / FYT / TS10 / Zestech)

Tài liệu này hướng dẫn từng bước cách cài và kích hoạt **Shizuku** (hoàn toàn miễn phí, **không cần Root**) để **AutoDrive Launcher v3.2.0+** chạy song song trực tiếp **2 ứng dụng thật** (*GOFA, Vietmap Live, Google Maps, YouTube ReVanced, Spotify, Zing MP3…*) vừa khít 2 khung trên màn hình Home, **không bị phóng to chỉ thấy 1 phần** và **tự động chạy lại mỗi khi bật khóa xe hoặc thoát từ app khác về Home**.

---

## 1. Tại sao màn OXPRO chỉ thấy mục "Bắt đầu (cho thiết bị đã Root)"?

Rất nhiều đầu màn hình Android ô tô (như **OXPRO, FYT, TS10, UIS7862**) tuy mục *Thông tin thiết bị* hiển thị Android 12/13/14 nhưng **nhân hệ điều hành thật là Android 10 (API 29)**.
- Tính năng **Gỡ lỗi không dây (Wireless Debugging)** của Shizuku chỉ xuất hiện từ **Android 11 thật trở lên**.
- Vì vậy trên Android 10, Shizuku sẽ ẩn mục *Gỡ lỗi không dây* — bạn chỉ cần dùng **Cách B (kích hoạt bằng điện thoại Android qua Wi-Fi)** hoặc **Cách C (kích hoạt bằng máy tính qua cáp USB)** ở Bước 3 bên dưới. **Hoàn toàn không cần Root máy!**

> **Mẹo kiểm tra nhanh:** Mở **AutoDrive Launcher v3.2.0 → Cài đặt → Hệ thống → bấm nút "Kiểm tra"** ở thẻ *Chẩn đoán & Tối ưu 2 khung*. Dòng đầu tiên sẽ ghi rõ `Android ... / API ...` thật của màn xe (`API 29` = Android 10, `API 30` = Android 11, `API 31+` = Android 12+).

---

## 2. Bước 1 — Cài ứng dụng Shizuku lên màn hình ô tô

Chọn 1 trong 2 cách tải chính thức:
- **Cách 1 (Từ CH Play trên màn xe):** Mở **CH Play (Google Play)** → tìm từ khóa **`Shizuku`** (nhà phát triển: *RikkaApps*) → bấm **Cài đặt**.
- **Cách 2 (Cài file APK qua USB hoặc trình duyệt Chrome trên màn xe):**
  - Truy cập trang phát hành chính thức của tác giả: `https://github.com/RikkaApps/Shizuku/releases`
  - Tải tệp `shizuku-v...apk` mới nhất → mở lên bấm **Cài đặt**.

---

## 3. Bước 2 — Bật "Tùy chọn nhà phát triển" & "Gỡ lỗi USB" trên màn xe

1. Mở **Cài đặt Android (Settings)** trên màn hình ô tô → kéo xuống chọn **Giới thiệu về máy tính bảng / Thông tin thiết bị (About device)**.
2. Bấm liên tục **7 lần** vào dòng **Số bản dựng (Build number)** đến khi hiện thông báo *"Bạn đã là nhà phát triển"*.
3. Quay lại menu Cài đặt → vào **Hệ thống (System) → Tùy chọn nhà phát triển (Developer options)** → bật:
   - **Gỡ lỗi USB (USB debugging)** = **BẬT**
   - *(Nếu màn xe có dòng **Gỡ lỗi qua Wi-Fi / ADB over Network** hoặc **Gỡ lỗi không dây** → **BẬT** luôn)*
   - Cuộn xuống cuối mục Tùy chọn nhà phát triển, bật thêm (nếu có):
     - **Bật cửa sổ dạng tự do (Enable freeform windows)**
     - **Bắt buộc hoạt động có thể thay đổi kích thước (Force activities to be resizable)**

> **Lưu ý cho màn OXPRO / TS10 / FYT:** Nếu mục *Cài đặt Android* bị ẩn *Tùy chọn nhà phát triển*, hãy vào **Cài đặt xe (Car Settings) → Cài đặt nhà máy (Factory Settings)** — mật khẩu phổ biến của các đầu xe là `8888`, `1234`, `1617`, `3368`, `0000` hoặc `123456` — sau đó tìm mục **USB Debug / ADB** để bật lên.

---

## 4. Bước 3 — Kích hoạt Shizuku (Chọn 1 trong 3 cách phù hợp với màn xe của bạn)

### Cách A — Dành cho màn xe chạy Android 11 thật trở lên (API 30+) — *Dễ nhất, làm ngay trên màn xe*
1. Kết nối màn hình ô tô vào **Wi-Fi** (hoặc điểm phát sóng Wi-Fi từ điện thoại).
2. Mở ứng dụng **Shizuku** trên màn xe → ở mục **Khởi chạy qua Gỡ lỗi không dây**, bấm **Ghép nối (Pairing)**.
3. Bấm **Tùy chọn nhà phát triển** → bật **Gỡ lỗi không dây (Wireless debugging)** → chạm vào chữ *Gỡ lỗi không dây* → chọn **Ghép nối thiết bị bằng mã ghép nối (Pair device with pairing code)** → màn hình hiện **mã 6 chữ số**.
4. Kéo thanh thông báo trên cùng xuống → chạm vào thông báo **"Đã tìm thấy dịch vụ ghép nối"** của Shizuku → nhập **mã 6 chữ số** vừa hiện → bấm gửi.
5. Quay lại app **Shizuku** → bấm **Bắt đầu (Start)** → chờ 3 giây hiện **"Shizuku đang chạy"** là thành công!

---

### Cách B — Dành cho màn OXPRO / Android 10 thật (API 29) — *Kích hoạt bằng ĐIỆN THOẠI qua Wi-Fi, không cần Laptop*
Nhiều đầu màn OXPRO / FYT / TS10 mở sẵn cổng **ADB mạng (`5555`)** khi nối chung Wi-Fi:

1. **Trên điện thoại Android của bạn:**
   - Bật **Điểm phát sóng Wi-Fi (Hotspot)** trên điện thoại.
   - Tải ứng dụng miễn phí **Bugjaeger Mobile ADB** trên CH Play.
2. **Trên màn hình OXPRO:**
   - Kết nối Wi-Fi màn xe vào điểm phát sóng của điện thoại.
   - Chạm vào tên mạng Wi-Fi vừa kết nối trên màn xe để xem **Địa chỉ IP** (ví dụ: `192.168.43.120`).
   - Mở app **Shizuku** 1 lần rồi để đó (để Shizuku tạo sẵn tệp `start.sh` trên bộ nhớ).
3. **Quay lại điện thoại, mở Bugjaeger:**
   - Bấm biểu tượng **Phích cắm Wi-Fi (Connect)** ở góc trên bên phải.
   - Nhập **IP của màn OXPRO** (VD: `192.168.43.120`), ô Port giữ nguyên **`5555`** → bấm **Connect**.
   - Nếu trên màn OXPRO hiện hộp thoại *"Cho phép gỡ lỗi USB?"* → tick **Luôn cho phép** → bấm **OK**.
4. **Chạy lệnh kích hoạt Shizuku trong Bugjaeger:**
   - Chuyển sang tab **Lệnh (`>_`)** trong Bugjaeger, dán dòng lệnh sau rồi bấm nút gửi:
     ```bash
     sh /sdcard/Android/data/moe.shizuku.privileged.api/start.sh
     ```
   - Chờ 2 giây thấy chữ `info: shizuku_starter exit with 0` là **Shizuku đã chạy thành công!**
   - *(Khuyên chạy thêm 3 dòng lệnh dưới đây để mở khóa đa nhiệm mượt nhất cho đầu OXPRO)*:
     ```bash
     settings put global enable_freeform_support 1
     settings put global force_resizable_activities 1
     settings put global enable_non_resizable_multi_window 1
     ```

---

### Cách C — Kích hoạt bằng Máy tính Windows + Cáp USB (Chạy được trên 100% đầu xe khi Cách B không kết nối được cổng 5555)

1. **Chuẩn bị trên máy tính Windows:**
   - Tải bộ công cụ ADB chính chủ Google (**SDK Platform-Tools for Windows**):
     `https://dl.google.com/android/repository/platform-tools-latest-windows.zip`
   - Giải nén ra thư mục dễ nhớ, ví dụ `C:\platform-tools`.
2. **Cắm cáp nối máy tính với màn hình ô tô:**
   - Dùng **cáp USB 2 đầu đực (USB-A to USB-A)** cắm từ máy tính vào **cổng USB dữ liệu (cổng CarPlay/OTG 4-pin)** của màn OXPRO *(nếu màn xe có 2 dây USB trong cốp phụ, hãy thử lần lượt từng dây)*.
   - Trên màn OXPRO, nếu có mục chọn chế độ USB trong Cài đặt nhà máy, chọn **USB Device / ADB Mode** (không để chế độ Host đọc USB nhạc).
3. **Chạy lệnh từ máy tính:**
   - Mở thư mục `C:\platform-tools`, bấm vào thanh địa chỉ gõ `powershell` rồi nhấn **Enter**.
   - Gõ lệnh kiểm tra kết nối:
     ```powershell
     .\adb.exe devices
     ```
     *(Nếu màn OXPRO hiện bảng hỏi "Cho phép gỡ lỗi USB", bấm **Luôn cho phép → OK**, sau đó thấy hiện mã thiết bị + chữ `device` là đã kết nối thành công).*
   - Gõ lệnh kích hoạt **Shizuku**:
     ```powershell
     .\adb.exe shell sh /sdcard/Android/data/moe.shizuku.privileged.api/start.sh
     ```
   - Mở luôn cổng Wi-Fi `5555` và cờ đa nhiệm để lần sau (nếu cần) chỉ dùng điện thoại không cần cắm dây nữa:
     ```powershell
     .\adb.exe tcpip 5555
     .\adb.exe shell settings put global enable_freeform_support 1
     .\adb.exe shell settings put global force_resizable_activities 1
     .\adb.exe shell settings put global enable_non_resizable_multi_window 1
     ```
   - Rút cáp USB. Trên màn OXPRO mở Shizuku sẽ thấy báo **"Shizuku đang chạy"** ✅.

---

## 5. Bước 4 — Cấp quyền Shizuku & Thiết lập 2 khung chuẩn nhất trong AutoDrive Launcher v3.2.0

1. Mở **AutoDrive Launcher v3.2.0** → bấm biểu tượng **Bánh răng (Cài đặt)** ở góc dưới phải.
2. Vào mục **Hệ thống & Ứng dụng**:
   - Bấm vào thẻ **Nhúng 2 ứng dụng chạy trực tiếp song song (Shizuku)** → bấm **Cấp quyền** → chọn **Cho phép luôn (Allow all the time)**.
   - Tại mục **Tỷ lệ thu phóng ứng dụng trong 2 khung**, chọn **`65% (Chuẩn)`** *(hoặc **`55%`** nếu dùng YouTube / GOFA muốn hiện thật rộng rãi đầy đủ mọi nút, không bị phóng to mất góc)*.
   - Bật cả 2 công tắc:
     - **Tự động chạy 2 ứng dụng trong 2 khung khi bật chìa khóa xe** = **BẬT**
     - **Tự chạy lại 2 khung mỗi khi quay về màn hình chính** = **BẬT**
3. Quay về màn hình chính **Home**:
   - Bấm dấu **`+`** ở góc trên bên phải từng khung → chọn **"Nhúng ứng dụng chạy trực tiếp trong khung"** → chọn 2 ứng dụng bạn hay dùng (ví dụ Khung trên: **GOFA / Vietmap Live**, Khung dưới: **YouTube ReVanced / Spotify**).
   - Khi app đang chạy trong khung, bạn có thể bấm nút **`🔍 65%`** ở góc dưới trái từng khung để đổi nhanh mức thu phóng `55% / 65% / 75% / 85% / 100%` riêng cho từng khung sao cho vừa mắt nhất!

---

## 6. Giải đáp nhanh các câu hỏi thường gặp trên đầu OXPRO

- **Tắt máy xe rồi bật lại, Shizuku có bị mất không?**
  - **Không mất** khi xe ngủ chế độ chờ **ACC Sleep** (hầu hết đầu OXPRO chỉ tắt màn hình ngủ đông 1–3 ngày khi tắt chìa khóa). Shizuku vẫn chạy ngầm và **AutoDrive v3.2.0** sẽ tự động kết nối lại và mở lại cả 2 khung.
  - Shizuku chỉ dừng khi đầu màn hình **khởi động lại hoàn toàn từ đầu (Cold Boot / bấm nút Reset / tháo ắc quy)**. Lúc đó chỉ cần chạy lại 1 lệnh `start.sh` bằng điện thoại (Cách B) mất 5 giây.
- **Nếu mở Bugjaeger trên điện thoại báo *"Connection refused"* ở cổng `5555`?**
  - Nghĩa là màn OXPRO chưa mở sẵn cổng ADB Wi-Fi `5555`. Bạn cần dùng **Cách C** (cắm cáp USB với máy tính 1 lần và chạy `.\adb.exe tcpip 5555`), hoặc tìm trong *Cài đặt nhà máy (Factory Settings)* của màn OXPRO xem có công tắc **ADB over Wi-Fi** không.
- **Muốn kiểm tra xem đã bật đúng hết chưa?**
  - Vào **AutoDrive Launcher → Cài đặt → Hệ thống → bấm nút "Kiểm tra"** ở thẻ đầu tiên (*Chẩn đoán & Tối ưu 2 khung cho màn xe*). Khi cả 3 dòng Shizuku hiện dấu **✅**, đầu xe của bạn đã đạt trạng thái tối ưu 100%!
