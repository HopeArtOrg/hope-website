---
layout: ../layouts/reading-layout.astro
title: "Chính sách Quyền riêng tư"
description: "Đọc Chính sách Quyền riêng tư của Hope:RE. Tìm hiểu cách trang web tĩnh, phân tích tùy chọn và ứng dụng máy tính xử lý dữ liệu."
publishDate: 2026-12-16
---

**Cập nhật lần cuối:** 16/12/2026

Chính sách Quyền riêng tư này giải thích cách dự án **Hope Art** ("chúng tôi") xử lý thông tin liên quan đến ứng dụng máy tính **Hope:RE** và trang web tại [https://hope-art.app](https://hope-art.app). Hope:RE là phần mềm mã nguồn mở miễn phí phát hành theo Giấy phép MIT.

## 1. Tóm tắt

- **Ứng dụng Hope:RE:** chạy cục bộ trên thiết bị của bạn. Ứng dụng không có telemetry, phân tích, tài khoản hay báo cáo sử dụng và không gửi tranh vẽ hoặc dữ liệu sử dụng của bạn cho chúng tôi.
- **Trang web:** là trang web tĩnh lưu trữ trên GitHub Pages. Trang web không có tài khoản, đăng nhập, biểu mẫu liên hệ, bản tin, bình luận, thanh toán hay xử lý giao dịch.
- **Phân tích tùy chọn:** GoatCounter chỉ được tải sau khi bạn nhấn "Chấp nhận phân tích". Công cụ không đặt cookie và script chỉ lưu tùy chọn `skipgc` tùy chọn trong `localStorage` nếu bạn dùng tùy chọn từ chối qua hash `#toggle-goatcounter`. Chúng tôi tải nó với chế độ tắt theo dõi phiên và tắt tự động gắn sự kiện.
- **Tùy chọn cục bộ:** lựa chọn giao diện và lựa chọn phân tích chỉ được lưu trong `localStorage` của trình duyệt.
- **Không bán dữ liệu:** chúng tôi không bán, cho thuê hoặc chia sẻ thông tin cá nhân cho quảng cáo hay tiếp thị.

## 2. Thông tin Chúng tôi Xử lý

### Liên lạc tự nguyện

Nếu bạn gửi email, mở issue trên GitHub hoặc gửi pull request, chúng tôi nhận được thông tin bạn chủ động cung cấp như tên, địa chỉ email, tên người dùng GitHub, nội dung tin nhắn và tệp đính kèm. Issue và pull request công khai trên GitHub được mọi người xem và cũng được GitHub xử lý theo điều khoản và chính sách riêng tư của GitHub. Vui lòng không gửi thông tin cá nhân nhạy cảm.

### Phân tích GoatCounter (tùy chọn)

Nếu bạn chấp nhận phân tích trong biểu ngữ đồng ý hoặc tại "Tùy chọn cookie" ở chân trang, trình duyệt sẽ tải script GoatCounter từ `https://gc.zgo.at/count.js` và gửi yêu cầu ghi nhận lượt xem trang đến `https://noahtran.goatcounter.com/count`.

- **Nhà cung cấp:** GoatCounter.com, do Martin Tournoij (Ireland) vận hành, dữ liệu lưu trên máy chủ của Hetzner Online GmbH tại Phần Lan và Đức.
- **Dữ liệu script trình duyệt gửi:** đường dẫn trang, tiêu đề trang, trang giới thiệu, chiều rộng màn hình, chuỗi truy vấn, tín hiệu nhận diện bot và siêu dữ liệu HTTP tiêu chuẩn (địa chỉ IP và user agent) được GoatCounter xử lý để tạo số liệu tổng hợp về trình duyệt, hệ điều hành, ngôn ngữ và quốc gia gần đúng.
- **Thiết lập quyền riêng tư:** chúng tôi chỉ tải script sau khi có sự đồng ý và cấu hình GoatCounter không tự động ghi nhận khi tải trang, không gắn sự kiện và không theo dõi phiên (`no_session`). TODO(PRIVACY): Xác minh trong tài khoản GoatCounter rằng tính năng thu thập từng lượt xem riêng lẻ vẫn bị tắt; thiết lập phía tài khoản này không thể xác nhận từ kho mã này.
- **Cookie và bộ nhớ trình duyệt:** chính sách quyền riêng tư công khai của GoatCounter nêu rằng GoatCounter không đặt cookie và không lưu mã nhận dạng phân tích trong trình duyệt. Script có thể đặt cờ cục bộ `skipgc` tùy chọn chỉ khi bạn chủ động truy cập URL có phần `#toggle-goatcounter` sau khi đã chấp nhận phân tích.
- **Dữ liệu lưu giữ:** theo tài liệu quyền riêng tư công khai của GoatCounter, GoatCounter lưu số liệu tổng hợp và không lưu địa chỉ IP, toàn bộ header user-agent hay mã theo dõi. Một số dữ liệu có thể còn trong bản sao lưu tối đa 30 ngày. Xem thêm tại [chính sách quyền riêng tư của GoatCounter](https://www.goatcounter.com/help/privacy).
- **Rút lại đồng ý:** từ chối hoặc rút lại đồng ý sẽ dừng các yêu cầu ghi nhận lượt xem trong tương lai và gỡ phần tử script trên trang hiện tại. Bạn có thể rút lại bất cứ lúc nào tại "Tùy chọn cookie" ở chân trang.

### Bộ nhớ cục bộ của trình duyệt

Trang web lưu hai khóa tùy chọn của bên thứ nhất trong `localStorage`: `hope-theme` (giao diện màu đã chọn) và `hope-analytics-consent` (lựa chọn phân tích của bạn). GoatCounter có thể đặt thêm khóa tùy chọn `skipgc` được mô tả trong Chính sách Cookie. Đây là tùy chọn chức năng, không phải mã nhận dạng theo dõi. Xem [Chính sách Cookie](/cookie-policy) để biết chi tiết và cách xóa chúng.

### Lưu trữ và yêu cầu bên thứ ba

- **GitHub Pages:** trang web được lưu trữ trên GitHub Pages. GitHub có thể xử lý thông tin kỹ thuật như địa chỉ IP, header yêu cầu và nhật ký để cung cấp và bảo vệ dịch vụ. Chúng tôi không nhận hoặc kiểm soát nhật ký máy chủ của GitHub Pages. Xem [Tuyên bố Quyền riêng tư của GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **GitHub API:** trang chủ yêu cầu siêu dữ liệu công khai của kho Hope:RE từ `api.github.com` để hiển thị số sao. GitHub nhận được yêu cầu và siêu dữ liệu kết nối tiêu chuẩn.
- **Nhúng YouTube:** một số bài viết có thể nhúng video bằng chế độ tăng cường quyền riêng tư `youtube-nocookie.com`. Khi tải khung nhúng, trình duyệt sẽ liên hệ Google/YouTube và có thể gửi siêu dữ liệu kết nối như địa chỉ IP; Google cũng có thể đặt hoặc đọc bộ nhớ trình duyệt khi bạn phát video. Xem [Chính sách Quyền riêng tư của Google](https://policies.google.com/privacy).
- **Liên kết bên ngoài:** các liên kết đến GitHub, Google Forms, mạng xã hội, trang ủng hộ và trang cá nhân của tác giả chỉ được liên hệ khi bạn mở chúng. Chính sách quyền riêng tư của các bên đó sẽ áp dụng.
- **Tải xuống:** các bản phát hành Hope:RE được phân phối qua GitHub Releases; GitHub xử lý các yêu cầu tải xuống.

### Biểu mẫu góp ý

Chân trang có liên kết đến một Google Form bên ngoài để gửi góp ý. Chúng tôi không nhúng biểu mẫu và không nhận dữ liệu cho đến khi bạn mở biểu mẫu; điều khoản và chính sách quyền riêng tư của Google áp dụng khi bạn sử dụng Google Forms. Vui lòng không nhập dữ liệu cá nhân nhạy cảm.

## 3. Cách Chúng tôi Sử dụng Thông tin

Chúng tôi chỉ sử dụng thông tin để:

- trả lời câu hỏi, góp ý và đóng góp;
- duy trì, bảo vệ và cải thiện dự án và trang web;
- hiểu lưu lượng truy cập tổng hợp của trang web nếu bạn đã chấp nhận phân tích; và
- tuân thủ các nghĩa vụ pháp lý áp dụng.

Chúng tôi không bán, cho thuê hoặc sử dụng thông tin cá nhân cho quảng cáo.

## 4. Cơ sở Pháp lý

Khi các luật bảo vệ dữ liệu như GDPR hoặc UK GDPR áp dụng, chúng tôi dựa trên: (a) lợi ích chính đáng trong việc phản hồi liên lạc, duy trì dự án và phòng chống lạm dụng; (b) sự đồng ý của bạn đối với phân tích GoatCounter tùy chọn, có thể rút lại bất cứ lúc nào; và (c) nghĩa vụ pháp lý khi có.

## 5. Thời hạn Lưu giữ

Thư từ tự nguyện và đóng góp công khai được lưu trong thời gian cần thiết để xử lý yêu cầu hoặc duy trì lịch sử công khai của dự án. Tùy chọn cục bộ tồn tại trong trình duyệt cho đến khi bạn xóa. Số liệu phân tích tổng hợp được lưu theo cài đặt tài khoản GoatCounter, bản sao lưu có thể được lưu tối đa 30 ngày theo tài liệu công khai của GoatCounter.

## 6. Quyền của Bạn

Tùy theo nơi cư trú, bạn có thể có quyền truy cập, chỉnh sửa, xóa, hạn chế hoặc phản đối việc xử lý dữ liệu cá nhân, quyền chuyển dữ liệu, quyền rút lại đồng ý và quyền khiếu nại với cơ quan giám sát tại địa phương. Vì trang web thu thập rất ít dữ liệu và GoatCounter tổng hợp thống kê mà không lưu địa chỉ IP hay mã theo dõi, chúng tôi có thể không xác định được từng bản ghi phân tích cá nhân. Để gửi yêu cầu, hãy email [trananhquan1009@gmail.com](mailto:trananhquan1009@gmail.com).

## 7. Chuyển Dữ liệu Quốc tế

Các nhà cung cấp dịch vụ (GitHub, GoatCounter, Google/YouTube) có thể xử lý dữ liệu tại quốc gia khác nơi bạn cư trú. Khi được yêu cầu, việc chuyển dữ liệu dựa trên các biện pháp bảo vệ được mô tả bởi các nhà cung cấp đó. Chúng tôi không kiểm soát hạ tầng của họ.

## 8. Quyền riêng tư của Trẻ em

Trang web và phần mềm không hướng đến trẻ em dưới 13 tuổi. Chúng tôi không cố ý thu thập thông tin cá nhân của trẻ em dưới 13 tuổi qua trang web. Nếu bạn cho rằng trẻ em đã gửi thông tin cá nhân cho chúng tôi, hãy liên hệ để chúng tôi có biện pháp xóa. Độ tuổi áp dụng có thể cao hơn tại một số quốc gia.

## 9. Thay đổi Chính sách

Chúng tôi có thể cập nhật Chính sách Quyền riêng tư này để phản ánh thay đổi trong thực tiễn, nhà cung cấp hoặc yêu cầu pháp lý. Phiên bản sửa đổi sẽ được đăng trên trang này với ngày cập nhật mới. Thay đổi quan trọng sẽ được nêu rõ trên trang này trước hoặc khi có hiệu lực.

## 10. Liên hệ

- **Email:** [trananhquan1009@gmail.com](mailto:trananhquan1009@gmail.com)
- **Website:** [https://hope-art.app](https://hope-art.app)
- **Mã nguồn ứng dụng:** [https://github.com/HopeArtOrg/hope-re](https://github.com/HopeArtOrg/hope-re)
- **Mã nguồn trang web:** [https://github.com/HopeArtOrg/hope-website](https://github.com/HopeArtOrg/hope-website)

## Hạng mục Cần Xác minh

Chính sách này phản ánh cách triển khai hiện tại và không phải tư vấn pháp lý. Các hạng mục sau cần chủ dự án hoặc cố vấn pháp lý xác nhận:

- TODO(BUSINESS): Add verified legal business name, registered address, and tax or registration details if required.
- TODO(LEGAL): Confirm governing law, jurisdiction, age threshold, data retention, and any required disclosures for the target jurisdictions.
- TODO(PRIVACY): Confirm the analytics legal basis, GoatCounter data processing terms, any international transfer safeguards for the target jurisdictions, and verify in the GoatCounter account that individual page-view collection remains disabled.
- TODO(COPYRIGHT): Verify provenance and licenses for demo samples, author photos, app screenshots, landing SVGs, and public logo and favicon assets.
