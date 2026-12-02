# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vanilla HTML5 + CSS3 + ES6+ JavaScript (Progressive Web App / PWA tĩnh với Service Worker và Web App Manifest để cài đặt trực tiếp lên màn hình chính iPhone qua Safari, hoạt động offline 100%, triển khai trên GitHub Pages).

## Users

Cá nhân sử dụng hằng ngày trên iPhone (ưu tiên thao tác một tay trên iOS PWA) và máy tính để tự quản lý học tập, công việc cá nhân, mục tiêu mỗi ngày và rèn luyện tính kỷ luật bản thân.

## Product Purpose

NKXC là trạm điều phối công việc, mục tiêu hằng ngày và kỷ luật cá nhân chạy độc lập trên thiết bị. Sản phẩm giúp người dùng lập kế hoạch công việc theo mức độ ưu tiên, bấm giờ tập trung thực tế (Focus/Pomodoro), ghi nhận kết quả đầu ra và phản tư cuối ngày, đồng thời duy trì động lực dài hạn qua chuỗi ngày liên tiếp (Streak) và thống kê hiệu suất trong tháng.

## Positioning

Ứng dụng PWA cá nhân hóa hoàn toàn không cần tài khoản hay máy chủ trung gian: kết hợp liền mạch giữa Quản lý công việc theo khung giờ & mức ưu tiên, Đồng hồ bấm giờ làm thực tế gắn trực tiếp vào từng đầu việc, Chuỗi kỷ luật (Streak + Streak Freeze) và Bản đồ nhiệt (Heatmap) thống kê kết quả thực chất ngay trên iPhone, kèm cơ chế sao lưu file JSON an toàn vào ứng dụng Tệp (Files/iCloud).

## Operating Context

- Mở nhanh từ biểu tượng Home Screen trên iPhone (chế độ `standalone`, hỗ trợ vùng an toàn Dynamic Island / Notch và thanh Home Indicator iOS).
- Buổi sáng: xem mục tiêu lặp lại hằng ngày (Daily Habits), lên danh sách công việc trong ngày với mức độ ưu tiên, khung giờ dự kiến và danh sách việc con (Subtasks).
- Trong ngày: chọn công việc và bật đồng hồ Pomodoro / Focus Timer để ghi nhận tự động thời gian làm thực tế; cập nhật trạng thái và ghi chú kết quả đạt được.
- Buổi tối / Cuối tháng: thực hiện Daily Review (chấm điểm 1–5 sao, ghi bài học rút ra), theo dõi lịch tháng, biểu đồ thống kê hoàn thành, thời lượng tập trung, bản đồ nhiệt kiểu GitHub và cột mốc Streak (7, 14, 30, 100 ngày).

## Capabilities and Constraints

- **Quản lý công việc (Tasks):** Tiêu đề, ngày thực hiện, khung giờ / thời gian dự kiến & thời gian thực tế, mức độ ưu tiên (Khẩn cấp/Cao, Trung bình, Thấp), danh sách việc con (Subtasks checklist), trạng thái hoàn thành và ghi nhận Kết quả thực tế (Outcome/Result).
- **Mục tiêu hằng ngày (Daily Goals & Habits):** Mục tiêu trọng tâm trong ngày và thói quen tự động lặp lại mỗi ngày.
- **Đồng hồ tập trung (Focus / Pomodoro Timer):** Chế độ đếm ngược 25/50 phút hoặc bấm giờ xuôi gắn trực tiếp vào một công việc cụ thể, cộng dồn số phút làm việc thực tế vào thống kê.
- **Lịch (Calendar View):** Lịch tháng trực quan hiển thị mật độ công việc, trạng thái hoàn thành từng ngày, chạm vào ngày bất kỳ để xem/lên lịch công việc và nhật ký của ngày đó.
- **Thống kê tháng & Chuỗi Streak:** Tổng số việc hoàn thành, tỷ lệ đạt mục tiêu (%), tổng giờ tập trung trong tháng, phân bổ theo mức độ ưu tiên, Heatmap năng suất kiểu GitHub, chuỗi Streak hiện tại / kỷ lục, huy hiệu cột mốc (7, 14, 30, 100 ngày) và vé bảo vệ chuỗi (Streak Freeze).
- **Nhật ký phản tư cuối ngày (Daily Review):** Chấm điểm ngày làm việc (1–5 sao) và ghi chú kết quả / bài học rút ra.
- **Chế độ Tu Tiên tùy chọn (Cultivation Leveling Mode):** Nút gạt bật/tắt linh hoạt (`Kỷ Luật Thường` ↔ `Chế Độ Tu Tiên`) trong khi Tu Vi vẫn tự động tích lũy ngầm từ mọi công việc, giờ tập trung, thói quen và phản tư. Bao gồm:
  - **Hệ thống 9 Đại Cảnh Giới (33 tầng):** Phàm Nhân → Luyện Khí → Trúc Cơ → Kim Đan → Nguyên Anh → Hóa Thần → Luyện Hư → Đại Thừa → Độ Kiếp (mỗi cảnh giới chia 4 tiểu cảnh: Sơ Kỳ, Trung Kỳ, Hậu Kỳ, Đỉnh Phong).
  - **Bế Quan Tu Luyện & Ngộ Đạo:** Bấm giờ Focus chuyển hóa thành *Bế Quan Tu Luyện* (+Linh Khí mỗi phút thực tế); hoàn thành công việc ưu tiên cao tăng mạnh Tu Vi và có xác suất *Đốn Ngộ* nhân đôi thu hoạch.
  - **Độ Kiếp Đột Phá & Trấn Áp Tâm Ma:** Khi đầy bình cảnh Tu Vi của tầng hiện tại, người dùng thực hiện nghi thức *Độ Kiếp Đột Phá* lên cảnh giới mới; cảnh báo *Tâm Ma xâm nhập* khi có nguy cơ đứt chuỗi Streak ngày hôm qua và dùng *Hộ Tâm Đan* (vé bảo vệ) để trấn áp.
  - **Linh Thạch & Tàng Bảo Các:** Tích lũy Linh Thạch từ hoàn thành công việc để đổi *Hộ Tâm Đan* (Streak Freeze), *Tụ Linh Đan* (+Tu Vi) hoặc mở khóa *Đạo Hiệu* cá nhân hiển thị trên bảng điều phối.
- **Lưu trữ & Sao lưu:** Lưu trữ bền vững qua `localStorage`, hỗ trợ Xuất (Export) và Nhập (Import) tệp `.json` trực tiếp để lưu vào iPhone Files / iCloud Drive, kèm dữ liệu mẫu minh họa có nhãn rõ ràng có thể xóa sạch trong 1 chạm.
- **Ràng buộc kỹ thuật:** 0 phụ thuộc build step, chạy trực tiếp trên GitHub Pages (`https://ngdong1808.github.io/NKXC/`), hoạt động mượt khi mất mạng nhờ Service Worker.

## Brand Commitments

- Tên dự án / ứng dụng: **NKXC** (Nhật Ký & Xếp Việc Cá Nhân / Trạm Kỷ Luật Hằng Ngày).
- Ngôn ngữ giao diện: Tiếng Việt tự nhiên, rõ ràng, súc tích, không sáo rỗng.

## Evidence on Hand

- Kho mã nguồn khởi tạo mới (greenfield), chưa có tài nguyên hình ảnh thương hiệu có sẵn. Mọi biểu tượng ứng dụng (Apple Touch Icon, PWA Icons, SVG minh họa) và dữ liệu mẫu ban đầu sẽ được thiết kế trực tiếp và gắn nhãn dữ liệu mẫu rõ ràng để người dùng dễ dàng thay thế bằng dữ liệu thật.

## Product Principles

1. **Thao tác một chạm cho di động:** Mọi tác vụ thường xuyên (thêm việc, bật hẹn giờ, đánh dấu hoàn thành, ghi kết quả) phải thực hiện được nhanh gọn bằng ngón cái trên màn hình iPhone.
2. **Đo lường kết quả thực chất thay vì bận rộn ảo:** Mỗi công việc không chỉ có nút tick xong mà gắn liền với thời gian làm thực tế và kết quả đầu ra cụ thể.
3. **Kỷ luật bền vững, không gây áp lực độc hại:** Chuỗi Streak đi kèm Streak Freeze và phản tư cuối ngày giúp duy trì nhịp độ đều đặn thay vì bỏ cuộc khi lỡ một ngày.
4. **An toàn dữ liệu cá nhân tuyệt đối:** Hoạt động độc lập không cần mạng, quyền kiểm soát và sao lưu dữ liệu nằm trọn trong tay người dùng.
