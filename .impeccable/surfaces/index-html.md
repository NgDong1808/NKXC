---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface Brief: index.html

- **Scope & Mode:** Toàn bộ ứng dụng PWA một trang đa phân khu (`index.html`), chế độ **Operate**.
- **Audience & Job:** Người dùng cá nhân mở từ màn hình chính iPhone hằng ngày để lên lịch công việc theo giờ & mức ưu tiên, bấm đồng hồ tập trung thực tế, đánh dấu mục tiêu lặp lại, ghi nhận kết quả đầu ra + phản tư cuối ngày, và theo dõi lịch / thống kê tháng + chuỗi Streak.
- **Constraints:** Vanilla HTML/CSS/JS thuần chạy tĩnh trên GitHub Pages, hoạt động offline hoàn toàn qua Service Worker, hỗ trợ safe-area iOS (`viewport-fit=cover`), không dùng thư viện nặng gây chậm.

## Direction contract

THESIS: Ngày làm việc vận hành chuẩn xác như bảng giờ tàu cao tốc Shinkansen (JR Timetable) — mọi đầu việc neo trên trục giờ thẳng hàng tuyệt đối gắn liền thời lượng thực tế và con dấu kết quả cụ thể, từ chối kiểu thẻ nhắc việc rời rạc vô thưởng vô phạt.
OWN-WORLD: Nền giấy ngà mát mắt (`#F4F3EE`), vùng điều phối đầu trang xanh rừng đậm (`#0F3D3E`), mực than chì (`#162124`), chỉ báo hành động & chuỗi Streak màu cam tín hiệu (`#E25822`), kết hợp chữ giao diện tiếng Việt sắc gọn (`Be Vietnam Pro`) và bộ số tabular (`JetBrains Mono`) cho giờ giấc, bộ đếm Focus và thống kê.
STORY: Mở ứng dụng trên iPhone thấy ngay nhịp độ kỷ luật hôm nay (chuỗi Streak, vé bảo vệ chuỗi, đồng hồ Focus đang chạy), chạm một ngón cái để hoàn thành thói quen ngày, bấm giờ làm việc theo thứ tự ưu tiên, đóng dấu kết quả thực tế và xem lại thành quả qua lịch tháng, Heatmap và phản tư cuối ngày.
FIRST VIEWPORT: Thanh đầu trang xanh rừng đậm hiển thị thương hiệu NKXC, huy hiệu chuỗi Streak kèm Streak Freeze và khay điều khiển nhanh đồng hồ Pomodoro/Focus đang gắn với công việc hiện tại; ngay bên dưới là dải mục tiêu hằng ngày (Daily Habits) một chạm và trục lộ trình công việc theo khung giờ có nút thêm việc nhanh cùng thanh tab điều hướng đáy chuẩn iPhone.
FORM: Sổ Lịch Tàu Shinkansen (JR Timetable), position 5 on grounded list, seed:1b98fd5087a766dc.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
