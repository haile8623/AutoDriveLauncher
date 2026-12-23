# AutoDrive Launcher v4.1.0 — Giao diện Buồng Lái Thông Minh cho Màn Hình Ô Tô Android

**AutoDrive Launcher** là ứng dụng Car Launcher (Android Native Kotlin) được thiết kế chuyên biệt cho đầu màn hình Android ô tô (OXPRO, Zestech, Gotech, Teyes, Ownice, Bravigo, Kovar, FYT, TS10, TS18…) và Android Box tại Việt Nam.

- **Phiên bản mới nhất:** `v4.1.0` (`docs/downloads/AutoDriveLauncher-v4.1.0.apk` — 9,03 MB)
- **Tác giả:** **Le Hai**
- **Ủng hộ dự án:** Ngân hàng **Agribank** • STK: `8200205069694`

## Điểm mới nổi bật ở v4.1.0

1. **1 Khung Ứng dụng Vuông Lớn (`0dp`) + Thanh chuyển nhanh 3 app 1 chạm:** Sử dụng kiến trúc `SurfaceView` + `HomeKeepService` ổn định không nhấp nháy, kèm cơ chế tự căn gọn hộp thoại sang cột đối diện để không bao giờ bị cửa sổ Freeform đè lên.
2. **Tối ưu hiệu năng cho màn hình đời cũ RAM 2GB (`1024×600`):** 3 Chế độ Hiệu năng (`Tự động` / `Siêu nhẹ` / `Đầy đủ 3D`), đồng hồ tốc độ 0% CPU khi đỗ xe, nạp lười `ViewStub` cho Bản đồ & WebView tiết kiệm 80–120 MB RAM, cache ảnh `RGB_565` & Smart Resume.
3. **3 Góc nhìn tài xế & Thanh Dock Gọn 50dp:** `Cân bằng (53/47)`, `Khung App lớn (40/60)`, `Tập trung Lái xe`.
4. **32 Theme tách biệt hoàn toàn:** 8 Theme ảnh thật Việt Nam (Cờ Đỏ Sao Vàng, Hà Nội, Hà Giang, TP.HCM, Hạ Long, Hải Vân, Đà Lạt, Cực Quang) + 11 Màu buồng lái độc bản + 4 Phong cảnh Vector + 4 Mùa + 5 Ngũ Hành Bản Mệnh (Mùa Đông & Mệnh Kim nền sáng chống chói ngày).
5. **Gara 26 mẫu xe • 9 hãng (đủ 6 màu Ford EcoSport 2016–2020):** Đã cân bằng phẳng chân bánh xe giảm hơn 50% độ vểnh đuôi.
6. **Âm thanh lời chào & thông báo to rõ trên đầu OXPRO:** Ép phát qua loa chính Media (`STREAM_MUSIC`), xin AudioFocus hạ nhạc nền và tích hợp khuếch đại `LoudnessEnhancer` (`0 → +15 dB`, mặc định `+10 dB`).

## Website giới thiệu & Tải APK (GitHub Pages)

Toàn bộ mã nguồn trang web giới thiệu, hướng dẫn cài đặt, hướng dẫn sử dụng chi tiết và file tải trực tiếp APK nằm trong thư mục [`docs/`](docs/).
Xem hướng dẫn từng bước (tiếng Việt 100%) để cập nhật lên GitHub Pages tại [`docs/HUONG_DAN_DANG_GITHUB.md`](docs/HUONG_DAN_DANG_GITHUB.md).
