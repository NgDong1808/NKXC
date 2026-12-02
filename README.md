# NKXC — Lộ Trình Công Việc, Mục Tiêu & Chuỗi Kỷ Luật (iOS PWA)

Ứng dụng web tĩnh chuẩn **Progressive Web App (PWA)** lấy cảm hứng từ hệ thống lịch trình tàu cao tốc **JR Timetable (Shinkansen)** — tối ưu cho việc cài đặt trực tiếp lên màn hình chính **iPhone** qua Safari và triển khai miễn phí trên **GitHub Pages**.

## Tính năng chính

- **Lộ trình công việc theo khung giờ (Chrono-Timetable):** Sắp xếp công việc theo giờ bắt đầu, thời lượng dự kiến, mức độ ưu tiên (Cao, Trung bình, Thấp) và danh sách việc con (Subtasks).
- **Đồng hồ tập trung thực tế (Focus / Pomodoro Timer):** Chế độ 15 / 25 / 50 phút gắn trực tiếp vào từng công việc, tự động cộng dồn số phút làm việc thực tế.
- **Đóng dấu Kết quả đầu ra (Outcome Stamp):** Ghi nhận kết quả thực chất đạt được khi hoàn thành từng đầu việc.
- **Mục tiêu lặp lại hằng ngày (Daily Habits):** Theo dõi thói quen cốt lõi mỗi ngày với thao tác chạm một ngón cái.
- **Lịch tháng trực quan (Calendar View):** Xem mật độ công việc đã lên lịch và đã hoàn thành theo từng ngày trong tháng.
- **Thống kê hiệu suất tháng & Chuỗi Streak:** Tỷ lệ đạt mục tiêu (%), tổng giờ làm thực tế, phân bổ ưu tiên, bản đồ nhiệt năng suất (Heatmap), cột mốc Streak (7, 14, 30, 100 ngày) và **Vé bảo vệ chuỗi (Streak Freeze)**.
- **Nhật ký phản tư cuối ngày (Daily Review):** Chấm điểm 1–5 sao, ghi nhận thành tựu trọng tâm và bài học cải thiện.
- **Chế độ Tu Tiên tùy chọn (Cultivation Leveling Mode):** Bật/tắt linh hoạt bằng nút `Tu Tiên` ngay trên thanh đầu trang (Tu Vi vẫn tích lũy ngầm ngay cả khi tắt):
  - **9 Đại Cảnh Giới (33 tầng):** *Phàm Nhân → Luyện Khí → Trúc Cơ → Kim Đan → Nguyên Anh → Hóa Thần → Luyện Hư → Đại Thừa → Độ Kiếp* (chia *Sơ Kỳ, Trung Kỳ, Hậu Kỳ, Đỉnh Phong*).
  - **Bế Quan Tu Luyện & Đốn Ngộ:** Mỗi phút bấm giờ Focus cộng `+2 Tu Vi`; hoàn thành việc Ưu tiên cao có 25% cơ hội **Đốn Ngộ x2** Tu Vi & Linh Thạch.
  - **Lôi Đài Độ Kiếp & Cảnh báo Tâm Ma:** Khi đầy bình cảnh Tu Vi sẽ mở nút **Độ Kiếp Đột Phá** (chuỗi Streak càng dài tỷ lệ thành công càng cao); cảnh báo **Tâm Ma** khi lỡ ngày hôm qua và dùng **Hộ Tâm Đan** để trấn áp.
  - **Linh Thạch & Tàng Bảo Các:** Đổi Linh Thạch lấy *Hộ Tâm Đan* (bảo vệ Streak), *Tụ Linh Đan* (+120 Tu Vi) hoặc trang bị các **Đạo Hiệu** cá nhân (*Bất Động Minh Tâm, Trảm Việc Kiếm Tôn, Tiêu Dao Đạo Tổ*).
- **Hoạt động Offline 100% & Sao lưu an toàn:** Lưu trữ bền vững trên thiết bị (`localStorage`), kèm chức năng Xuất / Nhập file `.json` vào ứng dụng **Tệp (Files / iCloud Drive)** trên iPhone.

## Cách tải về màn hình chính iPhone

1. Bật **GitHub Pages** tại mục **Settings → Pages → Deploy from a branch (`main` / `/root`)**.
2. Mở đường dẫn `https://ngdong1808.github.io/NKXC/` bằng trình duyệt **Safari** trên iPhone.
3. Nhấn biểu tượng **Chia sẻ (Share)** ở thanh dưới cùng → chọn **Thêm vào MH chính (Add to Home Screen)** → nhấn **Thêm (Add)**.
