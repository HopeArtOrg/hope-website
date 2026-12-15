---
layout: ../layouts/reading-layout.astro
title: "Chính sách Cookie"
description: "Chính sách Cookie cho hope-art.app. Tìm hiểu các khóa lưu trữ cục bộ, cách hoạt động của phân tích GoatCounter tùy chọn và cách chấp nhận, từ chối hoặc rút lại đồng ý."
publishDate: 2026-12-16
---

**Cập nhật lần cuối:** 16/12/2026

Chính sách Cookie này giải thích các cookie và bộ nhớ trình duyệt được trang web tĩnh tại [https://hope-art.app](https://hope-art.app) sử dụng. Chính sách nên được đọc cùng với [Chính sách Quyền riêng tư](/privacy).

## 1. Tóm tắt

- Trang web **không** đặt cookie của bên thứ nhất.
- Chúng tôi **không** sử dụng cookie quảng cáo, mã theo dõi tiếp thị, theo dõi xuyên trang, ghi lại phiên hoặc cookie mạng xã hội.
- Dịch vụ phân tích tùy chọn duy nhất là **GoatCounter**, và chỉ được tải **sau khi bạn nhấn "Chấp nhận phân tích"**.
- Trang web lưu hai tùy chọn chức năng của bên thứ nhất trong `localStorage`: `hope-theme` và `hope-analytics-consent`. Script GoatCounter có thể đặt thêm khóa `skipgc` tùy chọn chỉ khi bạn dùng tùy chọn từ chối qua hash `#toggle-goatcounter` sau khi đã chấp nhận phân tích. Các khóa này đều không phải mã nhận dạng theo dõi.

## 2. Bộ nhớ Trình duyệt Chúng tôi Sử dụng

| Khóa                     | Danh mục             | Mục đích                                                                                                      | Giá trị                       | Thời hạn                          |
| ------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------- | --------------------------------- |
| `hope-theme`             | Chức năng / tùy chọn | Ghi nhớ giao diện màu đã chọn để trang không bị nháy sai giao diện                                            | `light`, `dark` hoặc `system` | Cho đến khi xóa trong trình duyệt |
| `hope-analytics-consent` | Chức năng / tùy chọn | Ghi nhớ việc bạn đã chấp nhận hay từ chối phân tích tùy chọn                                                  | `granted` hoặc `denied`       | Cho đến khi xóa trong trình duyệt |
| `skipgc`                 | Chức năng tùy chọn   | Do script GoatCounter đặt chỉ khi bạn chủ động mở URL có `#toggle-goatcounter` sau khi đã chấp nhận phân tích | `t`                           | Cho đến khi xóa trong trình duyệt |

Chúng tôi không sử dụng `sessionStorage`. Xóa dữ liệu trang trong trình duyệt sẽ xóa các khóa này; xóa `hope-analytics-consent` sẽ khiến biểu ngữ đồng ý hiển thị lại trong lần truy cập tiếp theo.

## 3. Phân tích Tùy chọn: GoatCounter

GoatCounter là dịch vụ phân tích tập trung vào quyền riêng tư và không dùng cookie. Khi bạn chấp nhận phân tích:

- trình duyệt tải script từ `https://gc.zgo.at/count.js`;
- script gửi một yêu cầu ghi nhận lượt xem trang đến `https://noahtran.goatcounter.com/count` gồm đường dẫn trang, tiêu đề trang, trang giới thiệu, chiều rộng màn hình, chuỗi truy vấn, tín hiệu bot và siêu dữ liệu yêu cầu tiêu chuẩn (địa chỉ IP và user agent) được GoatCounter xử lý thành thống kê tổng hợp về trình duyệt, hệ điều hành, ngôn ngữ và quốc gia gần đúng;
- chúng tôi cấu hình không tự động ghi nhận khi tải trang, không gắn sự kiện và không theo dõi phiên (`no_session`). TODO(PRIVACY): Xác minh trong tài khoản GoatCounter rằng tính năng thu thập từng lượt xem riêng lẻ vẫn bị tắt; thiết lập phía tài khoản này không thể xác nhận từ kho mã này;
- theo chính sách quyền riêng tư công khai của GoatCounter, GoatCounter không đặt cookie và không lưu mã nhận dạng phân tích trong trình duyệt (script có thể đặt khóa từ chối tùy chọn `skipgc` nêu trên), đồng thời không lưu địa chỉ IP, toàn bộ header user-agent hay mã theo dõi;
- dữ liệu tổng hợp được GoatCounter.com (do Martin Tournoij, Ireland vận hành) lưu trên máy chủ Hetzner Online GmbH tại Phần Lan và Đức, bản sao lưu có thể được lưu tối đa 30 ngày theo [chính sách quyền riêng tư của GoatCounter](https://www.goatcounter.com/help/privacy).

Nếu bạn từ chối phân tích, script GoatCounter không được tải. Nếu sau đó rút lại đồng ý, script bị gỡ và các yêu cầu ghi nhận lượt xem trong tương lai trên trang hiện tại bị vô hiệu hóa; các lần tải trang tiếp theo sẽ không tải phân tích trừ khi bạn đồng ý lại. GoatCounter không có quyền truy cập thiết bị của bạn ngoài yêu cầu này và không nhận bất kỳ thông tin nào từ ứng dụng Hope:RE.

## 4. Cách Chấp nhận, Từ chối hoặc Rút lại

Sử dụng biểu ngữ đồng ý hiển thị trong lần truy cập đầu tiên hoặc mở **"Tùy chọn cookie"** ở chân trang bất cứ lúc nào. Biểu ngữ có hai nút **"Chấp nhận phân tích"** và **"Từ chối không thiết yếu"** với mức độ nổi bật ngang nhau; từ chối phân tích không làm giảm chức năng của trang web.

Bạn cũng có thể chặn hoặc xóa bộ nhớ trang trong cài đặt trình duyệt. Việc chặn bộ nhớ có thể đặt lại tùy chọn giao diện và khiến biểu ngữ đồng ý hiển thị lại, nhưng trang web vẫn sử dụng được.

## 5. Dịch vụ và Nội dung Nhúng Bên thứ ba

- **Lưu trữ:** GitHub Pages phân phối trang web và có thể xử lý dữ liệu yêu cầu kỹ thuật theo [Tuyên bố Quyền riêng tư của GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **GitHub API:** trang chủ yêu cầu siêu dữ liệu kho công khai từ `api.github.com`; GitHub nhận siêu dữ liệu kết nối tiêu chuẩn.
- **YouTube:** video nhúng trong bài viết dùng chế độ tăng cường quyền riêng tư `youtube-nocookie.com`. Khi tải khung nhúng, trình duyệt liên hệ Google/YouTube và có thể gửi dữ liệu kết nối như địa chỉ IP; Google có thể đặt hoặc đọc bộ nhớ trình duyệt khi bạn phát video. Xem [Chính sách Quyền riêng tư của Google](https://policies.google.com/privacy).
- **Liên kết bên ngoài:** liên kết đến Google Forms, GitHub, mạng xã hội, trang ủng hộ và trang cá nhân tác giả chỉ được liên hệ khi bạn nhấn vào; các trang đó có thể đặt cookie hoặc bộ nhớ riêng theo chính sách của họ.

## 6. Thay đổi và Liên hệ

Chúng tôi sẽ cập nhật trang này nếu thực tiễn lưu trữ hoặc bên thứ ba thay đổi, kèm ngày "Cập nhật lần cuối" mới. Câu hỏi có thể gửi đến [trananhquan1009@gmail.com](mailto:trananhquan1009@gmail.com).

- **Website:** [https://hope-art.app](https://hope-art.app)
- **Mã nguồn ứng dụng:** [https://github.com/HopeArtOrg/hope-re](https://github.com/HopeArtOrg/hope-re)
- **Mã nguồn trang web:** [https://github.com/HopeArtOrg/hope-website](https://github.com/HopeArtOrg/hope-website)

## Hạng mục Cần Xác minh

Chính sách này phản ánh cách triển khai hiện tại và không phải tư vấn pháp lý. Các hạng mục sau cần chủ dự án hoặc cố vấn pháp lý xác nhận:

- TODO(BUSINESS): Add verified legal business name, registered address, and tax or registration details if required.
- TODO(LEGAL): Confirm governing law, jurisdiction, age threshold, data retention, and any required disclosures for the target jurisdictions.
- TODO(PRIVACY): Confirm the analytics legal basis, GoatCounter data processing terms, any international transfer safeguards for the target jurisdictions, and verify in the GoatCounter account that individual page-view collection remains disabled.
