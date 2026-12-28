# EC Phở · Sổ nâng cấp

**Ngày:** 2026-12-19 · **Phạm vi:** lịch sử tích hợp và thay đổi local · **Trạng thái:** Hiệu lực

Dùng Ctrl+F theo ngày ISO, số PR, SHA, tên món, mã ảnh hoặc chủ đề. [Bộ nhớ](MEMORY.md) giải thích quyết định hiện hành. [Vận hành](OPERATIONS.md) hướng dẫn kiểm thử và xác minh triển khai.

`git grep -n -F "EC1" -- docs/CHANGELOG.md` tìm giá theo mã món. `git diff --stat 5dde3d0^1 5dde3d0` liệt kê thay đổi thực của PR #14 so với main trước đó. Dùng `git show --stat e9c6b06` cho commit đầu tiên.

## Chưa tích hợp tại thời điểm ghi

| Ngày | Chủ đề | Tham chiếu local | Thay đổi và kiểm chứng |
|---|---|---|---|
| 2026-12-28 | SEO · UTF-8 redirect | `seo/fix-indexing-2026-12` · trên nền `b701daf` | Chủ dự án xác nhận Preview cũ trả 404 cho `/home-page/beef-noodle-soupsph%e1%bb%9f` dù dạng hex hoa 301. Sửa đúng 5 nguồn UTF-8 dùng lớp ký tự hex hoa/thường; giữ 16 rule ASCII và tất cả đích/status. Local lint + test:seo đạt 21/21 rule, 432 ca HTTP 301 có/không query, 30/30 404, 25/25 sitemap; compiler path-to-regexp 6.3.0 đạt 216 biến thể và 25 near-miss. Preview script bổ sung 62 ca, chưa chạy trên Preview mới. Không wildcard/NFD; chưa push, deploy, merge hoặc Validate fix. |
| 2026-12-28 | Kiểm thử SEO | `seo/fix-indexing-2026-12` | Ghim độc lập 21 redirect và thêm `npm run test:seo:preview` để kiểm HTTP, neo và canonical. Chưa xác minh Vercel Edge. |
| 2026-12-28 | SEO · Search Console | `seo/fix-indexing-2026-12` | Thêm 11 redirect 301 đúng đích vào `vercel.json` (5 đường dẫn UTF-8 mã hóa phần trăm), giữ 10 rule cũ và giữ `/job-opportunities` 404. Chuẩn hóa nguồn số điện thoại CTA, không có link nội bộ cũ. Local: lint đạt; `npm run test:seo` đạt 25/25 sitemap HTTP 200 self-canonical, không noindex; 627 link nội bộ, 65 link `tel:+12527567272`, 21/21 redirect 301 đúng đích không chuỗi/vòng lặp, 5/5 URL lỗi HTTP 404. Chưa push, deploy, hoặc Validate fix; cần xác minh 5 URL UTF-8 trên Vercel Preview trước phát hành. |
| 2026-12-27 | Giao diện · Hiệu ứng | `git log -1 --diff-filter=A -- src/assets/steam-1.webp` | Trang chủ: khói bốc từ tô phở (ba ảnh `src/assets/steam-*.webp`), tô xoay tròn chậm, logo hiện như nét cọ và có ánh vàng lướt qua, vệt sáng trên nút, khối hiện dần, poster nghiêng ở mép, sáng viền và phóng chậm, kéo ngang bằng chuột, ba nút điều khiển chỉ hiện khi dùng bàn phím, FAQ mở mượt. Blog: thẻ hiện dần, thanh tiến độ đọc. Dùng CSS theo cuộn vì `AnimatePresence initial={false}` tắt hiệu ứng vào ở lần tải đầu. Khối cha của `.reveal` cần `overflow-clip`. Viết lại đoạn giới thiệu trang chủ, chữ Phở viết hoa trong nội dung hiển thị. lint và test:seo đạt. |
| 2026-12-19 | Docs · Agent · Graph | `git log -1 --diff-filter=A -- docs/MEMORY.md` | Thêm bộ nhớ, sổ nâng cấp, quy trình vận hành. Làm mới sơ đồ route và import động. [Kết quả local](OPERATIONS.md#kiem-thu-local). |
| 2026-12-19 | CSP · GA4 | `4584fec` | Đồng bộ riêng dòng CSP của `public/_headers` với `vercel.json` sau #14. Các header khác giữ nguyên. |

## Lịch sử main

Mỗi dòng ứng với một commit theo `git log --first-parent --format="%h %cs %s" main`, mới nhất ở trên. Ngày lấy từ trường committer date của Git, có thể khác thứ tự thời gian theo múi giờ. Dấu — nghĩa là không ghi nhận PR. Việc tích hợp và việc triển khai được xác minh riêng.

| Ngày Git | Chủ đề | PR | SHA trên main | Thay đổi |
|---|---|---|---|---|
| 2026-12-19 | Cleanup · TypeScript | [#17](https://github.com/phongbao-uopeopleuni/ecpho/pull/17) | [`d554ab3`](https://github.com/phongbao-uopeopleuni/ecpho/commit/d554ab3c51105f3f89b358dba2b9d8880f29d037) | Bỏ Badge, urlMigration, Autoprefixer và mã thừa. Bật kiểm tra biến, tham số, nhãn và mã không thể chạy trong tsconfig.json. |
| 2026-12-19 | Hiệu năng · SEO | [#16](https://github.com/phongbao-uopeopleuni/ecpho/pull/16) | [`1006d53`](https://github.com/phongbao-uopeopleuni/ecpho/commit/1006d53b57b89dd9dd2b4f025d03ac09b5233511) | Chia JS theo route, preload mô-đun và phông chữ, cache assets. Kiểm tra JS ban đầu dưới 500.000 byte cho Home và Menu. |
| 2026-12-19 | Bảo mật · CI | [#15](https://github.com/phongbao-uopeopleuni/ecpho/pull/15) | [`4a0275d`](https://github.com/phongbao-uopeopleuni/ecpho/commit/4a0275d8864d221ae3745a256a64b06d8369137e) | Cập nhật Vite, React Router, semver. Giới hạn dev và HMR ở loopback. Thêm bước EC Pho verification cho PR. |
| 2026-12-19 | GA4 · CSP | [#14](https://github.com/phongbao-uopeopleuni/ecpho/pull/14) | [`5dde3d0`](https://github.com/phongbao-uopeopleuni/ecpho/commit/5dde3d0062e4e80de7db914d39a1a5ecf700c3a7) | Sửa vercel.json cho yêu cầu đo lường GA4, tắt Google Signals và cá nhân hóa quảng cáo trong analytics.js. |
| 2026-12-19 | SEO · Ảnh | [#13](https://github.com/phongbao-uopeopleuni/ecpho/pull/13) | [`e09747d`](https://github.com/phongbao-uopeopleuni/ecpho/commit/e09747de45ab33bf385fe29363ce2dacac3dc6ac) | Tạo HTML theo URL, chuẩn hóa redirect, sitemap, schema và 404 noindex. Thêm food_29_A2 Tom Yum Soup và food_30_A2 Garlic Butter Mussels. |
| 2026-12-19 | Menu · Giá | [#12](https://github.com/phongbao-uopeopleuni/ecpho/pull/12) | [`95f7675`](https://github.com/phongbao-uopeopleuni/ecpho/commit/95f7675d0425a682b7dfa82a191480cffeceb5da) | EC1 Pho Oxtail Beef và EC2 Pho Ribs Beef cùng tăng $2.00. Giá mặc định và Regular $24.50, Large $29.00. |
| 2026-12-19 | Updates · Lễ | [#11](https://github.com/phongbao-uopeopleuni/ecpho/pull/11) | [`d3e088b`](https://github.com/phongbao-uopeopleuni/ecpho/commit/d3e088b983a3cafe1778fc1855a35bee6d9bdde2) | Đặt lịch nghỉ 25/12/2026 và 01/01/2027 trước lời chúc Giáng sinh trong business.ts. |
| 2026-12-14 | GA4 · Quyền riêng tư | [#10](https://github.com/phongbao-uopeopleuni/ecpho/pull/10) | [`c6e02f0`](https://github.com/phongbao-uopeopleuni/ecpho/commit/c6e02f03a78c3005e86ffdb9240068058fa7fcdc) | Thêm analytics.js cho tên miền chính, cập nhật CSP và trang Privacy. |
| 2026-12-02 | Updates · Lễ | [#9](https://github.com/phongbao-uopeopleuni/ecpho/pull/9) | [`eb39a4e`](https://github.com/phongbao-uopeopleuni/ecpho/commit/eb39a4ee5b0ab0840b8e38cbf70cf6b948c2e3da) | Thay thông báo Thanksgiving bằng lời chúc Giáng sinh và năm mới. |
| 2026-11-26 | Updates · Giao diện | [#8](https://github.com/phongbao-uopeopleuni/ecpho/pull/8) | [`4adeb93`](https://github.com/phongbao-uopeopleuni/ecpho/commit/4adeb930f17fdd54f165d844cd3bc8ce694d1fcf) | Thêm thanh thông báo Thanksgiving, Pause/Resume và hỗ trợ giảm chuyển động. |
| 2026-11-06 | Nội dung | — | [`81ed8f8`](https://github.com/phongbao-uopeopleuni/ecpho/commit/81ed8f8d68acf4ae4fa32ebd6f48838343132b1a) | Cập nhật Privacy và Terms theo dịch vụ thực tế. |
| 2026-10-25 | Docs | [#7](https://github.com/phongbao-uopeopleuni/ecpho/pull/7) | [`7535827`](https://github.com/phongbao-uopeopleuni/ecpho/commit/75358277330ef6cbfa0032c5c029200bd2afad5f) | Chuẩn hóa cách trình bày tài liệu. |
| 2026-10-25 | CI · Thư viện | [#6](https://github.com/phongbao-uopeopleuni/ecpho/pull/6) | [`1d21cf8`](https://github.com/phongbao-uopeopleuni/ecpho/commit/1d21cf8292d5bdf2646db1819ae32418bc58f7bb) | Sửa lockfile để npm ci chạy được và ghi nhận kiểm thử production. |
| 2026-10-25 | Bảo mật · CSP | [#5](https://github.com/phongbao-uopeopleuni/ecpho/pull/5) | [`d7c6ea6`](https://github.com/phongbao-uopeopleuni/ecpho/commit/d7c6ea655f11529888b2d3ae75608e793b7a68a7) | Vá thư viện và chặn JavaScript nội tuyến. |
| 2026-10-25 | Blog | [#4](https://github.com/phongbao-uopeopleuni/ecpho/pull/4) | [`00e8f0f`](https://github.com/phongbao-uopeopleuni/ecpho/commit/00e8f0fc340061840c26b5f4d18dd60964448f2d) | Xuất bản thêm 5 bài về món ăn và đồ uống. |
| 2026-10-25 | Nội dung | [#3](https://github.com/phongbao-uopeopleuni/ecpho/pull/3) | [`6fd4d80`](https://github.com/phongbao-uopeopleuni/ecpho/commit/6fd4d809cdb1f63bee3807846845e28d5c906156) | Sửa năm trong Footer thành 2012. |
| 2026-10-25 | Docs | [#2](https://github.com/phongbao-uopeopleuni/ecpho/pull/2) | [`d35f3ae`](https://github.com/phongbao-uopeopleuni/ecpho/commit/d35f3aeb78da5bfd0468e3dde12146fdd7c888a9) | Lưu bằng chứng kiểm thử Menu và Blog. |
| 2026-10-16 | Docs · Graph | — | [`441c535`](https://github.com/phongbao-uopeopleuni/ecpho/commit/441c535caa6b5ab85f68c61e4355784ad603e972) | Tạo lại sơ đồ phụ thuộc sau khi sửa đường dẫn. |
| 2026-10-16 | Docs · Graph | — | [`30502d2`](https://github.com/phongbao-uopeopleuni/ecpho/commit/30502d23abd0e0534a92d76953a374fb6a993f95) | Dùng đường dẫn tương đối cho thư mục quét, sửa .gitignore. |
| 2026-10-16 | Docs · Agent | — | [`0a24bd4`](https://github.com/phongbao-uopeopleuni/ecpho/commit/0a24bd46b09dc54eaa03ba9226d0a956dcf135e0) | Thêm ranh giới dự án và báo cáo Blog, bỏ hướng dẫn cũ. |
| 2026-10-16 | Docs · Graph | — | [`c560ed9`](https://github.com/phongbao-uopeopleuni/ecpho/commit/c560ed9391ffec5a3eb683904d70f5786da10349) | Thêm công cụ tạo Code Knowledge Graph và dữ liệu đầu ra. |
| 2026-10-16 | Blog · SEO | — | [`65e179e`](https://github.com/phongbao-uopeopleuni/ecpho/commit/65e179e882e485766e677ffd5bf7fbcf23f6e6de) | Thêm 10 bài về món ăn cùng metadata. |
| 2026-10-16 | Menu | — | [`d049fc4`](https://github.com/phongbao-uopeopleuni/ecpho/commit/d049fc48042d1bb998c8f845c15e0a34789ec466) | Thiết kế lại trang Menu, thanh danh mục cố định và mô tả món. |
| 2026-10-15 | Menu | — | [`8bc7054`](https://github.com/phongbao-uopeopleuni/ecpho/commit/8bc7054df6bc998563d8119b2caeae85c6fdcd9c) | Thêm thanh điều hướng bên cho danh mục. |
| 2026-08-16 | Ảnh · Trang chủ | [#1](https://github.com/phongbao-uopeopleuni/ecpho/pull/1) | [`bef7a3e`](https://github.com/phongbao-uopeopleuni/ecpho/commit/bef7a3e5140c0e20ba54a88fa3d0cdd0f33a3f84) | Cập nhật bộ Signature Masterpieces. |
| 2026-08-03 | Docs · Điều hướng | — | [`5ef7df8`](https://github.com/phongbao-uopeopleuni/ecpho/commit/5ef7df80a275b7bc6c4bf3df33bd8b77b0fbd060) | Lưu kết quả kiểm tra điều hướng và chỉ mục tài liệu. |
| 2026-08-03 | Menu · Hiệu năng | — | [`c24afc7`](https://github.com/phongbao-uopeopleuni/ecpho/commit/c24afc7db28f1f2928a0a83569646d997931ac53) | Rút chu kỳ chạy ảnh từ 85 giây xuống 50 giây. |
| 2026-08-03 | Điều hướng | — | [`1bdbcf7`](https://github.com/phongbao-uopeopleuni/ecpho/commit/1bdbcf7586b110aee43560609c14382b02dde866) | Sửa cuộn trang khi đổi route và neo Menu. |
| 2026-07-22 | Trang chủ | — | [`0b8ce3c`](https://github.com/phongbao-uopeopleuni/ecpho/commit/0b8ce3c398c93abae02ceb38b2586862731e9bcc) | Khôi phục tự động chạy dải đánh giá. |
| 2026-06-28 | SEO · Trợ năng | — | [`2074862`](https://github.com/phongbao-uopeopleuni/ecpho/commit/207486229f3e212eb1da226c394dd32eb839faa7) | Sửa schema và khả năng truy cập phần đánh giá. |
| 2026-06-07 | Nội dung | — | [`9dde8c7`](https://github.com/phongbao-uopeopleuni/ecpho/commit/9dde8c7ad379979b8ad2b0f1cea74835ffe7eb81) | Thêm ghi nhận người thiết kế ở Footer. |
| 2026-06-07 | Ảnh · Hiệu năng | — | [`0506684`](https://github.com/phongbao-uopeopleuni/ecpho/commit/0506684eb40026fc44731b4421b5b36e4e7b688e) | Tối ưu ảnh Menu trên di động. |
| 2026-06-04 | Menu | — | [`f6547d6`](https://github.com/phongbao-uopeopleuni/ecpho/commit/f6547d6999e97721c6fbc24365b8d753acba303b) | Chỉnh khu vực mở đầu trang Menu. |
| 2026-05-29 | SEO · Menu | — | [`81d64c0`](https://github.com/phongbao-uopeopleuni/ecpho/commit/81d64c08ed5f6756c32648d93a2751dd582d5c2d) | Giai đoạn 1–5 về redirect, schema, sitemap, FAQ, canonical, OG và giao diện Menu. |
| 2026-05-17 | Blog · Giao diện | — | [`e31b8a1`](https://github.com/phongbao-uopeopleuni/ecpho/commit/e31b8a1de230ca7104d223747b88035101d62874) | Cập nhật bài viết và giao diện. |
| 2026-05-17 | Vercel | — | [`524abf5`](https://github.com/phongbao-uopeopleuni/ecpho/commit/524abf5e9f6ad269265f29ffa1bbb99a2888883f) | Điều chỉnh đường dẫn gốc cho Vercel. |
| 2026-05-17 | Menu | — | [`bde690b`](https://github.com/phongbao-uopeopleuni/ecpho/commit/bde690bbfe8ba0e1a11d69a9d22a4669c6c25e77) | Chỉnh cuộn danh mục. |
| 2026-05-17 | Pages · Ảnh | — | [`8677dac`](https://github.com/phongbao-uopeopleuni/ecpho/commit/8677dac3ede38ead0bc56374825540d4641b6dd9) | Sửa đường dẫn ảnh cho GitHub Pages. |
| 2026-05-17 | Pages | — | [`6918a1f`](https://github.com/phongbao-uopeopleuni/ecpho/commit/6918a1f34c2a9940019a1dbb345b6913db718bd4) | Tách đường dẫn gốc khi build và khi phát triển. |
| 2026-05-17 | Build | — | [`9fb3275`](https://github.com/phongbao-uopeopleuni/ecpho/commit/9fb3275d1de287dafcd8acf5e5704e875ee9b887) | Khôi phục nội dung App và cấu hình Vite bị cắt. |
| 2026-05-16 | Pages | — | [`84cb605`](https://github.com/phongbao-uopeopleuni/ecpho/commit/84cb6054da5c7e5a46a034de116b9286342c4142) | Sửa trang trắng bằng base và basename cho GitHub Pages. |
| 2026-05-17 | Pages · CI | — | [`1002451`](https://github.com/phongbao-uopeopleuni/ecpho/commit/100245107d1c1ad222980a60bedd6b1e56323456) | Thêm workflow triển khai Pages, chọn Node.js 24 cho Actions. |
| 2026-05-17 | DNS | — | [`c268982`](https://github.com/phongbao-uopeopleuni/ecpho/commit/c268982f6bcc510ee06da53d9f33efae4093636e) | Xóa CNAME. |
| 2026-05-17 | DNS | — | [`65b4cdc`](https://github.com/phongbao-uopeopleuni/ecpho/commit/65b4cdc63b55ec70482cb325a1116cd4d0690096) | Tạo CNAME. |
| 2026-05-17 | Khởi tạo | — | [`e9c6b06`](https://github.com/phongbao-uopeopleuni/ecpho/commit/e9c6b06c0333347bb2aa0d9bcfc260be44d448ad) | Tạo website, Menu, Blog, Gallery và liên kết đặt món. |

## Bằng chứng phát hành

Ngày 2026-12-19, PR #17 có [kiểm tra PR](https://github.com/phongbao-uopeopleuni/ecpho/actions/runs/50494823636), [workflow main](https://github.com/phongbao-uopeopleuni/ecpho/actions/runs/50494906875) và [bản Vercel](https://vercel.com/phongbao-uopeopleunis-projects/ecpho/9JbLsv2Y8tUhA1b6azMG5VpWprHB) tại `d554ab3`. Các liên kết này không xác nhận thay đổi local bên trên.

## Cách ghi tiếp

Ghi thay đổi chưa merge ở bảng local với SHA đã có hoặc lệnh tìm commit. Sau khi merge, chuyển sang bảng main, dùng SHA tích hợp và liên kết PR. Với bản phát hành, thêm bằng chứng kiểm thử, URL triển khai và kết quả kiểm tra tên miền nếu đã thực hiện. Ghi đính chính có ngày khi cần sửa kết luận cũ. Không ghi đè số liệu kiểm thử lịch sử.

## Ghi chép chi tiết theo giai đoạn

Các mục Phase bên dưới mô tả trạng thái tại thời điểm thực hiện. Số Phase độc lập với số PR.

---

## [Phase 15] — 2026-12-19 — Dọn mã và kiểm tra TypeScript

Xóa `Badge.tsx`, `urlMigration.ts`, các import, trường dữ liệu, kiểu CSS và ghi chú không còn sử dụng. Bỏ Autoprefixer khỏi danh sách công cụ phát triển. Quy tắc chuyển hướng vẫn lấy từ `vercel.json`. Thẻ mạng xã hội vẫn do `SEOHead.tsx` tạo.

Lệnh `npm run lint` chạy trong bước bắt buộc `EC Pho verification` trên GitHub. TypeScript báo lỗi khi phát hiện biến cục bộ, import, tham số hoặc nhãn không dùng và câu lệnh không thể chạy. Các tệp không được import vẫn cần được rà soát riêng.

## [Phase 14] — 2026-12-19 — Tối ưu tải trang

Tách JavaScript theo trang và tải song song các mô-đun cần cho URL hiện tại. React tạo sẵn HTML đầy đủ cho từng trang. Trình duyệt nhận liên kết phông chữ ngay trong HTML và lưu các tệp có tên chứa mã băm trong `/assets/` tối đa một năm trên Vercel.

So với bản `4a0275d`, tổng JavaScript ứng dụng tải ban đầu trước nén giảm từ 587 kB xuống khoảng 415 kB trên trang chủ và 424 kB trên Menu. Phép đo tính cả mô-đun dùng chung, không bao gồm Analytics. `npm run test:seo` kiểm tra các tệp này, ngưỡng 500 kB cho hai trang và việc tạo HTML không có JavaScript nội tuyến.

## [Phase 13] — 2026-12-19 — Bảo mật thư viện và GitHub

Cập nhật Vite, React Router và semver. Máy chủ phát triển và HMR dùng chung cổng trên 127.0.0.1. GitHub Actions kiểm tra thư viện, TypeScript và SEO trên PR vào main. Chỉ job triển khai trên main có quyền ghi Pages và cấp token OIDC. Xem [quy tắc bảo vệ main và Dependabot](../SECURITY.md).

---

## [Phase 12] — 2026-11-26 — Thông báo đầu trang và hiệu ứng chú ý

Thêm thanh thông báo trên logo/điều hướng dùng chung, chữ chạy phải sang trái, vệt sáng trên nền và nhãn Updates phát sáng nhẹ. Nội dung ban đầu: nghỉ Thanksgiving 26/11/2026, mở lại 27/11/2026. Cấu hình bật/tắt và nội dung nằm trong business.ts.

Nút Pause/Resume điều khiển cả ba hiệu ứng; chế độ giảm chuyển động hiển thị nội dung tĩnh đầy đủ. Header và khoảng bù nội dung tự cập nhật theo chiều cao thanh, giữ đúng vị trí danh mục Menu trên điện thoại. TypeScript, production build riêng và kiểm tra Chrome desktop/mobile đạt. Hướng dẫn, giới hạn và tác dụng phụ: [announcement-bar-2026-11-26.md](./announcement-bar-2026-11-26.md).

---

## [Phase 11] — 2026-10-25 — Vá thư viện và chặn JavaScript inline

Cập nhật Vite 6.4.5, React Router DOM 7.18.4, esbuild 0.28.2 và dependency liên quan; npm audit giảm từ 13 gói bị cảnh báo về 0. Đồng bộ CSP ở vercel.json và public/_headers: chỉ cho script cùng nguồn, chặn onclick inline, bổ sung object-src / base-uri / form-action / frame-ancestors. Giữ style runtime cần cho animation.

TypeScript và build production riêng đạt; trình duyệt xác nhận chặn script/onclick, cho phép handler hợp lệ, giữ schema và điều hướng menu mobile. Viết lại SECURITY.md theo source thực tế. Báo cáo, giới hạn và tác dụng phụ: [security-fix-2026-10-25.md](./security-fix-2026-10-25.md); baseline và khuyến nghị GitHub/CI còn mở được giữ riêng.

Sau PR #5, đối chiếu CSP và nội dung trên domain production; lưu bằng chứng header/browser. Bổ sung metadata bundled @emnapi mà npm 10 trên CI cần khi cài sạch, giữ nguyên các phiên bản đã vá và không thay workflow để bỏ npm ci.

---

## [Phase 10] — 2026-10-25 — Thêm năm bài món ăn và đồ ngọt

Thêm bài Taro Smoothie with Boba, Three-Bean Dessert, Lemongrass Beef with Vermicelli, Grilled Pork Chop and Egg with Steamed Rice, General Tso’s Chicken with Steamed Rice. Blog có 20 bài; 15 bài cũ giữ nguyên nội dung và ngày đăng. Từng bài có keyword / title / description / ảnh riêng, bài liên quan và URL sitemap.

Thêm menuLink theo nhóm cho hai món chưa có dòng riêng trong catalog; không sửa giá hay dữ liệu menu. Kiểm tra TypeScript, dữ liệu, năm trang local và 10 câu mẫu tìm kiếm web. Báo cáo và tác dụng phụ: [blog-additions-review-2026-10-25.md](./blog-additions-review-2026-10-25.md).

---

## [Content] — 2026-10-25 — Sửa năm trong giới thiệu footer thành 2012

Theo xác nhận của chủ nhà hàng, đổi “since 2015” thành “since 2012” trong `src/layouts/shared/Footer.tsx`. Đây là footer dùng chung trên các trang. Giữ nguyên phần còn lại của câu giới thiệu.

Kiểm chứng: đối chiếu chuỗi trong source và diff đúng một thay đổi năm; không chạy build local hoặc khởi động server cho chỉnh sửa nội dung này.

---

## [Phase 9] — 2026-10-25 — Lưu đầy đủ báo cáo và bằng chứng trong docs

### Context

Rà soát sau yêu cầu kiểm tra thư mục docs: source Menu / Blog và báo cáo Blog đã có trên main, nhưng báo cáo Menu và các bằng chứng chính còn ở cache bị gitignore. Chỉ mục / changelog chưa ghi các thay đổi tháng 10.

### Change

- Thêm [báo cáo Menu](./menu-review-2026-10-16.md) và [báo cáo rà soát docs](./documentation-review-2026-10-25.md).
- Lưu 20 file bằng chứng ngày 16/10 và manifest SHA256 vào [docs/evidence](./evidence/2026-10-16/README.md); chuyển các liên kết chính của báo cáo Blog sang bản đã lưu trong Git.
- Cập nhật chỉ mục, mốc Menu / Blog, trạng thái kế hoạch SEO và tài liệu migration / audit cũ. Ghi rõ code graph là snapshot working tree có MenuPreview chưa commit.
- Tooling / graph và báo cáo Blog đã có ở các commit trước: `c560ed9`, `0a24bd4`, `30502d2`, `441c535`; lượt này không sinh lại graph.

### Verification and limits

Đối chiếu hash bản sao, link tương đối và JSON. Chỉ thay đổi docs; không chạy lại browser, build, plagiarism search hoặc xác minh deploy. Số liệu 16/10 được giữ nguyên ngày kiểm chứng, không gắn ngày 25/10 như một lần test mới.

---

## [Phase 8] — 2026-10-16 — Thêm 10 bài món ăn và SEO blog

Commit source: `65e179e`. Thêm `dishStories.ts` và nối vào blog để có tổng 15 bài; mỗi bài mới có keyword theo món / Greenville NC, title / description, ảnh đúng món, liên kết menu và bài liên quan. Bổ sung Blog / BlogPosting / BreadcrumbList schema, alt ảnh và 10 URL sitemap.

Kiểm tra local 10 trang ở 375 px, danh sách ở 1280 px, ảnh, canonical và liên kết menu. Rà trùng lặp nội bộ và 20 câu mẫu trên web; không phải quét toàn văn qua dịch vụ plagiarism chuyên dụng. Chi tiết và bằng chứng: [báo cáo Blog](./blog-content-review-2026-10-16.md).

---

## [Phase 7] — 2026-10-16 — Hoàn thiện Menu và thanh danh mục mobile

Commit source: `d049fc4`. Menu có bố cục tên / giá gọn, sidebar desktop, thanh danh mục ngang sticky, cuộn section 240 ms và nút liên hệ trong hero. Khôi phục dải 8 ảnh tự chạy 50 giây, hỗ trợ hover / reduced motion; tiêu đề cuối là EC Phở Menu. Câu giới thiệu dùng Lora nghiêng và vùng chữ rộng hơn. Trên điện thoại dưới 640 px, chọn mục đưa mục đó về trái để thấy mục kế tiếp.

Giữ nguyên dữ liệu 80 món. Kiểm tra nhiều viewport, đối chiếu nội dung, tiêu đề, ảnh chạy và 21 thao tác thanh mục mobile. Các vòng test có thời điểm khác nhau; [báo cáo Menu](./menu-review-2026-10-16.md) phân biệt rõ production vòng đầu và các cập nhật cuối.

---

## [Phase 6] — 2026-08-03 — Sửa lỗi điều hướng & cuộn trang

### Context
Báo lỗi từ người dùng: click "Menu" trên desktop bị nhảy xuống footer. Truy vết bằng cách instrument `window.scrollTo` / `Element.prototype.scrollIntoView` cho thấy đây là **hai lỗi độc lập chồng lên nhau**, và audit tiếp theo phát hiện thêm 3 vấn đề trong cùng khu vực.

Báo cáo đầy đủ kèm bằng chứng đo đạc: [`docs/navigation-audit.md`](./navigation-audit.md)

### Change

**`src/components/ScrollToTop.tsx`** *(mới)* — React Router không tự reset cuộn khi đổi route:
```tsx
if (navigationType === 'POP') return;  // back/forward giữ vị trí cũ
if (hash) return;                       // /menu#drinks tự cuộn tới section
window.scrollTo(0, 0);
```
Dependency dùng `location.key` chứ không phải `pathname`, vì `Menu.tsx` gọi thẳng `window.history.pushState` nên router không biết hash đã đổi.

**`src/pages/Menu.tsx`** — effect auto-scroll thanh danh mục kéo cả cửa sổ xuống ~20000px. `scrollIntoView` cuộn **mọi** ancestor kể cả window; các nút nằm trong thanh `position: sticky` nên `block: 'nearest'` tính theo vị trí layout sâu trong document:
```diff
- activeElement.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
+ const offset = (itemRect.left - navRect.left) - (navRect.width - itemRect.width) / 2;
+ nav.scrollTo({ left: nav.scrollLeft + offset, behavior: 'smooth' });
```

**`src/utils/format.ts`** — thêm `slugify()` + `legacySlugify()`. Logic sinh slug trước đây lặp 5 lần trong `Menu.tsx` và gõ tay một bộ khác trong `App.tsx`, khiến `/pho` và `/bun` trỏ tới ID không tồn tại:

| Danh mục | ID cũ | ID mới |
|---|---|---|
| Noodle Soups (Phở) | `noodle-soups--ph--` | `noodle-soups-pho` |
| Vermicelli (Bún) | `vermicelli--b-n-` | `vermicelli-bun` |
| Beer & Wine | `beer---wine` | `beer-wine` |

`legacySlugify()` giữ tương thích ngược: link mang anchor cũ vẫn vào đúng section, đồng thời URL tự chuẩn hoá về dạng sạch.

**`src/pages/Menu.tsx`** — `scrollToCategory` mở đầu bằng `if (isScrollingRef.current) return;` với cờ khoá 750ms, khiến click danh mục thứ hai bị nuốt im lặng. Sửa để click mới **khởi động lại** cửa sổ khoá thay vì bị loại bỏ, kèm dọn timeout khi unmount.

**`src/pages/Gallery.tsx`** — cùng mẫu `scrollIntoView` rủi ro ở thanh tab (không sticky nên rủi ro thấp hơn). Đổi sang cuộn container. Sửa phòng ngừa.

**`src/index.css`** — tốc độ marquee ảnh menu `85s` → `50s` theo yêu cầu riêng, không thuộc phạm vi sửa lỗi.

### Verification
- 11 lần chuyển route từ đáy trang → tất cả về `scrollY = 0`
- Back/forward khôi phục đúng vị trí cũ (`scrollY = 2211`), không bị ép về đầu
- 11/11 section ID sạch và duy nhất; 8/8 anchor cam kết phân giải được
- Anchor cũ `#vermicelli--b-n-` vẫn vào đúng section, URL tự chuẩn hoá
- Click nhanh 5 danh mục cách 120ms: trước mất một nửa, nay 5/5 đúng
- Gallery 9 tab desktop + 4 tab mobile: cửa sổ dịch 0px
- `tsc --noEmit` sạch, `vite build` thành công

### Known limitation
Browser pane dùng để kiểm chứng không vẽ frame (`rAF = 0 fps`) nên mọi cuộn `behavior: 'smooth'` không chạy — lần verify đầu đã bỏ sót lỗi thứ hai vì lý do này. Các lần sau ép `behavior: 'instant'` khi instrument. Chi tiết ở §5 của `navigation-audit.md`.

### Còn tồn
Trang 404 thiếu `noindex` (soft 404) · `urlMigration.ts` dead code · bundle 532 kB.

---

## [Hotfix] — 2026-05-29 — CSP: thêm transparenttextures.com vào img-src

### Context
Google Rich Results Test phát hiện console error: `transparenttextures.com` bị chặn bởi Content-Security-Policy. `Home.tsx` và một số section dùng pattern texture từ domain này làm background, nhưng `vercel.json` CSP chỉ cho phép `images.unsplash.com` và `www.doordash.com` trong `img-src`.

### Change
**`vercel.json`** — `img-src` directive:
```diff
- img-src 'self' data: https://images.unsplash.com https://www.doordash.com
+ img-src 'self' data: https://images.unsplash.com https://www.doordash.com https://www.transparenttextures.com
```

### Verification
- Console error sẽ biến mất sau khi deploy
- Tất cả security headers khác giữ nguyên

---

## [Phase 5] — 2026-05-29 — FAQ Schema & Meta Enhancements

### Context
Three content/metadata improvements: (1) FAQ schema on homepage to trigger Google's "People Also Ask" rich results; (2) `SEOHead` needed to accept multiple schema objects so Homepage could pass both Restaurant + FAQ schemas simultaneously; (3) blog post meta descriptions (already implemented in codebase — confirmed as pre-existing).

### Changes

#### `src/utils/schema.ts`
- **Added `generateFAQSchema()`** — new export producing FAQPage Schema.org markup
  - 6 questions covering: Monday hours, reservations, delivery, location, dishes, contact
  - All answers built dynamically from `business.ts` — no hardcoded strings
  - Hours string (`"Tuesday through Sunday, 11:00 AM – 9:30 PM"`) auto-derives from `business.hours`
  - Closed days string auto-derives from filtered hours array
  - Phone, address, email pulled from `business.contact` and `business.location`

#### `src/layouts/shared/SEOHead.tsx`
- **`schema` prop**: changed type from `any` → `Record<string, unknown> | Record<string, unknown>[]`
- **Rendering**: replaced single `{schema && <script>}` block with array-aware `.map()`:
  ```tsx
  {schema && (Array.isArray(schema) ? schema : [schema]).map((s, i) => (
    <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
  ))}
  ```
- Backward compatible — all other pages passing a single object continue to work unchanged

#### `src/pages/Home.tsx`
- Added import: `generateFAQSchema`
- Changed: `const schema = generateRestaurantSchema()` → `const schemas = [generateRestaurantSchema(), generateFAQSchema()]`
- Changed: `<SEOHead schema={schema} />` → `<SEOHead schema={schemas} />`
- Homepage `<head>` now emits **two** `<script type="application/ld+json">` blocks

#### `src/pages/BlogPostDetail.tsx` _(pre-existing — confirmed correct)_
- Already had `description={post.excerpt}`, `image={post.image}`, `article={true}`
- All 5 blog posts have non-empty excerpts in `blog.ts`

### Expected Google impact
- **People Also Ask**: FAQ schema makes EC Phở eligible for expanded SERP real estate on queries like "is ec pho open monday", "does ec pho deliver", "ec pho greenville nc"
- **Blog rich results**: `article={true}` enables article rich results for blog posts
- **Blog meta descriptions**: each post shows its own excerpt in search results (not the generic site description)

### Verification
- 27/27 audit checks passed
- `generateFAQSchema` exports 6 valid Question/Answer blocks
- `SEOHead` handles both `schema={obj}` and `schema={[obj1, obj2]}`
- All pages other than Home unaffected (backward compatible)
- `SEO.tsx` still deleted, zero references

---

## [Phase 4] — 2026-05-29 — Schema.org & Sitemap Rebuild

### Context
Two high-priority structural issues: (1) `openingHoursSpecification` in Schema.org used raw `"11:00 AM"` strings (invalid — Google's Rich Results Test flags these) and mapped closed days to `opens/closes: "00:00"` (interpreted as open midnight-to-midnight); (2) sitemap.xml was 2+ years stale, listed two redirect-only URLs as canonical pages, had trailing slashes inconsistent with Phase 3 canonicals, and omitted all 5 blog posts.

### Changes

#### `src/utils/schema.ts`
- **Added `to24h()` helper function**: converts `"11:00 AM"` → `"11:00"`, `"9:30 PM"` → `"21:30"` (ISO 8601 24h required by Schema.org)
- **Filter closed days**: `.filter(h => h.open !== 'Closed')` — Monday now excluded entirely from `openingHoursSpecification` (absence of a day = closed, per Schema.org spec)
- **Updated mapping**: `h.open`/`h.close` → `to24h(h.open)`/`to24h(h.close)` 
- Added comment explaining why closed days are excluded (not `"00:00"`)

**Before → After (simulated output):**
```
Monday:    opens: "00:00", closes: "00:00"  (invalid) → EXCLUDED (valid)
Tuesday:   opens: "11:00 AM"               (invalid) → opens: "11:00", closes: "21:30" (valid)
(Wed–Sun identical)
```

#### `public/sitemap.xml` (full rebuild)
| Change | Before | After |
|--------|--------|-------|
| `/home-page/` entry | Included (priority 0.9) | Removed (it's a redirect) |
| `/blogs/` entry | Included (priority 0.6) | Removed (it's a redirect) |
| Trailing slashes | All URLs had trailing `/` | Removed except homepage (matches Phase 3 canonicals) |
| `lastmod` | All `2024-05-16` (2+ years stale) | Updated to actual dates |
| Blog posts | 0 included | All 5 posts added with correct `lastmod` per `blog.ts` |
| Total URLs | 7 | 10 |

**Final sitemap (10 URLs):**
- `/` — priority 1.0, lastmod 2026-05-29
- `/menu` — priority 0.8, lastmod 2026-05-29
- `/contact` — priority 0.8, lastmod 2026-05-29
- `/gallery` — priority 0.6, lastmod 2026-05-01
- `/blog` — priority 0.7, lastmod 2026-05-01
- `/blog/royal-soul-of-bun-bo-hue` — lastmod 2026-03-01
- `/blog/quiet-elegance-of-pho` — lastmod 2026-03-01
- `/blog/banh-mi-symphony` — lastmod 2026-04-01
- `/blog/fresh-shrimp-spring-rolls` — lastmod 2026-04-01
- `/blog/vietnamese-coffee-ritual` — lastmod 2026-05-01

### Verification
- Schema.org: 6 days (Tue–Sun), all `opens: "11:00"` `closes: "21:30"` ISO 8601
- Schema.org: Monday excluded (not `00:00`)
- Sitemap: 10 URLs, no `/home-page`, no `/blogs`, no stale 2024 dates
- Sitemap: all 5 blog slugs match `blog.ts` exactly
- Sitemap: trailing slashes removed except homepage `/`
- `robots.txt` still points to correct sitemap URL
- **Next step post-deploy**: submit updated sitemap in Google Search Console

---

## [Phase 3] — 2026-05-29 — SEOHead & Canonical Fixes

### Context
Four issues addressed: (1) canonical URLs had trailing slashes that didn't match Vercel-served URLs; (2) `SEO.tsx` was a duplicate of `SEOHead.tsx` with no imports — dead code; (3) `seo.ts` had a stale placeholder domain `ecphognc.com`; (4) several page title tags were suboptimal — Menu had no keywords, Privacy/Terms had duplicate brand name appended by SEOHead.

### Changes

#### `src/layouts/shared/SEOHead.tsx`
- **Canonical URL**: Changed `${path}/` → `${path || '/'}` 
  - Homepage: `https://www.ecphonoodlehousenc.com/` (trailing slash on root — correct)
  - All other pages: no trailing slash, matching actual Vercel-served URLs
  - e.g. `/menu` → `https://www.ecphonoodlehousenc.com/menu` (was `/menu/`)
- **Comment updated**: Clarified convention and noted `/home-page` fallback is kept as Phase 2 safety net

#### `src/components/SEO.tsx` _(deleted)_
- Confirmed zero imports across entire `src/` before deletion
- Was a duplicate component with inconsistent default OG image path

#### `src/data/seo.ts`
- Added `import { business } from './business'`
- Replaced stale `url: 'https://ecphognc.com'` → `url: business.canonicalBaseUrl`
- Replaced stale OG image URL with `` `${business.canonicalBaseUrl}/images/og-image.jpg` ``
- Replaced `site_name: 'EC Phở'` → `site_name: business.brandName`
- Added doc comment clarifying which fields are actively rendered vs reference-only
- Added 2 new keywords: `"Vietnamese restaurant near ECU"`, `"best pho Greenville NC"`

#### `src/pages/Menu.tsx`
- Title: `"Menu"` → `"Vietnamese Menu — Phở, Bánh Mì & More"`
- Produces: `"Vietnamese Menu — Phở, Bánh Mì & More | EC Phở"` (targets `pho menu greenville nc`)
- Description enriched with menu category keywords

#### `src/pages/Privacy.tsx` _(bug fix, unplanned)_
- Title: `"Privacy Policy - EC Phở"` → `"Privacy Policy"`
- **Bug**: SEOHead appends `| EC Phở`, so old title produced `"Privacy Policy - EC Phở | EC Phở"` (duplicate brand)

#### `src/pages/Terms.tsx` _(bug fix, unplanned)_
- Title: `"Terms of Service - EC Phở"` → `"Terms of Service"`
- Same duplicate brand bug as Privacy — now produces `"Terms of Service | EC Phở"`

### Final title output (all pages)
| Page | Title rendered in browser |
|------|--------------------------|
| Home | EC Phở Vietnamese Noodle House \| Authentic Vietnamese in Greenville, NC |
| Menu | Vietnamese Menu — Phở, Bánh Mì & More \| EC Phở |
| Gallery | Gallery \| EC Phở |
| Blog | The Story Behind the Bowl \| EC Phở |
| Contact | Contact & Location \| EC Phở |
| Privacy | Privacy Policy \| EC Phở |
| Terms | Terms of Service \| EC Phở |
| Blog posts | {post.title} \| EC Phở (Phase 5) |

### Verification
- Canonical output correct for all 8 routes
- `SEO.tsx` deleted, zero remaining references
- `ecphognc.com` not found in any `.tsx/.ts` file
- All page title tags free of duplicate brand name
- Only files modified: `SEOHead.tsx`, `seo.ts`, `Menu.tsx`, `Privacy.tsx`, `Terms.tsx`; `SEO.tsx` deleted

---

## [Phase 2] — 2026-05-29 — SEO Routing & Redirect Fixes

### Context
Legacy Google Sites URLs (`/home-page`, `/blogs`) were rendering duplicate content instead of redirecting. All internal navigation links throughout the app still pointed to `/home-page` instead of the canonical `/`.

### Changes

#### `src/App.tsx`
- **`/home-page` route**: Changed from `element={<Home />}` → `element={<Navigate to="/" replace />}`  
  _Reason: canonical URL is `/`; `/home-page` must redirect (301-equivalent) to preserve link equity from Google Sites era, not serve duplicate content._
- **`/blogs` route**: Changed from `element={<Blog />}` → `element={<Navigate to="/blog" replace />}`  
  _Reason: same as above — `/blog` is the canonical path._
- **404 page button**: Changed `to="/home-page"` → `to="/"`  
  _Reason: the button linked to a legacy URL that now redirects. More direct to point straight to `/`._
- Added inline comments for both redirect routes explaining the Google Sites migration context.

#### `src/layouts/shared/Footer.tsx`
- **Brand logo link** (line 13): `to="/home-page"` → `to="/"`
- **Quick Links "Home"** (line 38): `to="/home-page"` → `to="/"`

#### `src/layouts/shared/Header.tsx`
- **`navLinks` array** (line 24): `path: '/home-page'` → `path: '/'`  
  _Affects both desktop nav and mobile nav overlay (both iterate navLinks)._
- **Logo link** (line 42): `to="/home-page"` → `to="/"`

### Files NOT changed (intentionally)
| File | Reason kept as-is |
|------|-------------------|
| `src/data/urlMigration.ts` | Historical record of Google Sites URL mapping — not a navigation reference |
| `src/layouts/shared/SEOHead.tsx` | Canonical URL logic already maps `/home-page` → `/` — correct, keep working |

### Verification
- `/home-page` → redirects to `/`
- `/blogs` → redirects to `/blog`
- Footer logo, Footer "Home" link, Header logo, Header nav "Home" → all go to `/`
- Zero remaining `/home-page` navigation references in `src/`
- All other routes unaffected

---

## [Phase 1] — 2026-05-29 — Critical SEO Fixes

### Context
Two critical bugs identified in SEO audit: (1) the OG image referenced in every page's meta tags did not physically exist, breaking all social media share previews; (2) Privacy and Terms pages were linked in the footer but had no route in `App.tsx`, returning 404.

### Changes

#### `public/images/og-image.jpg` _(new file)_
- Created branded Open Graph image: **1200 × 630 px JPEG, 61 KB**
- Design: exterior restaurant photo as blurred background, dark green overlay, real logo (`logoecpho.png`) composited top-left, tagline + address + domain badge
- Referenced by both `SEOHead.tsx` and `SEO.tsx` as the default social share image

#### `src/App.tsx`
- Added import: `import { Privacy } from './pages/Privacy'`
- Added import: `import { Terms } from './pages/Terms'`
- Added route: `<Route path="/privacy" element={<Privacy />} />` (line 42)
- Added route: `<Route path="/terms" element={<Terms />} />` (line 43)  
  _Both placed before the wildcard `path="*"` catch-all to prevent 404._

### Files NOT changed
| File | Reason |
|------|--------|
| `src/pages/Privacy.tsx` | Already existed with correct content and SEOHead |
| `src/pages/Terms.tsx` | Already existed with correct content and SEOHead |
| `src/layouts/shared/Footer.tsx` | Already linked `/privacy` and `/terms` correctly |

### Verification
- `public/images/og-image.jpg` exists, 1200×630px, JPEG, 61KB
- `/privacy` renders Privacy page (not 404)
- `/terms` renders Terms page (not 404)
- Route order: `/privacy` (42) < `/terms` (43) < wildcard (78)
- Only 2 files modified: `src/App.tsx`, `public/images/og-image.jpg`

---

## Phase Status

> Cập nhật 2026-08-03: bảng này trước đây ghi Phase 3–5 là *Pending* trong khi các mục hoàn thành của chúng đã nằm ngay phía trên trong cùng file. Đã sửa cho khớp.

| Phase | Description | Status |
|-------|-------------|--------|
| Phase 1 | OG image · Privacy/Terms 404 | Done — 2026-05-29 |
| Phase 2 | Duplicate routes → 301 redirects · Update nav links | Done — 2026-05-29 |
| Phase 3 | Fix canonical trailing slash · Delete unused `SEO.tsx` · Clean `seo.ts` · Improve Menu title | Done — 2026-05-29 |
| Phase 4 | Fix Schema.org time format (AM/PM → 24h) · Filter closed days · Rebuild sitemap.xml | Done — 2026-05-29 |
| Phase 5 | Add FAQ schema · Blog post meta descriptions · Homepage schema array | Done — 2026-05-29 |
| Phase 6 | Sửa lỗi điều hướng & cuộn trang | Done — 2026-08-03 |

### Kết quả theo dõi audit điều hướng ngày 2026-08-03

| Phát hiện lịch sử | Đã xử lý ngày 2026-12-19 |
|---|---|
| 404 thiếu noindex | #13 trả HTTP 404 và noindex cho URL không tồn tại. |
| urlMigration.ts không được dùng | #17 xóa tệp. Redirect lấy từ vercel.json. |
| JS vượt 500 kB | #16 tách theo route, kiểm tra tổng JS ban đầu của Home và Menu mỗi khi chạy test:seo. |

## Reference Documents

> Danh sách đầy đủ và phân loại: [`docs/README.md`](./README.md)

| Document | Description |
|----------|-------------|
| [`docs/README.md`](./README.md) | **Chỉ mục tài liệu** — điểm vào cho mọi tra cứu |
| [`docs/navigation-audit.md`](./navigation-audit.md) | Audit routing/cuộn trang/anchor kèm checklist hồi quy |
| [`docs/SEO_REFACTOR_PLAN.md`](./SEO_REFACTOR_PLAN.md) | Kế hoạch SEO 5 phase (đã hoàn thành) |
| [`docs/code-knowledge-graph/OVERVIEW.md`](./code-knowledge-graph/OVERVIEW.md) | Bản đồ phụ thuộc mã nguồn |
| [`docs/ec-pho-seo-audit.docx`](./ec-pho-seo-audit.docx) | Full SEO audit report with issue tables and keyword opportunities |
| [`docs/ec-pho-refactor-plan.docx`](./ec-pho-refactor-plan.docx) | Phased refactoring plan with code snippets and risk assessment |
| [`docs/MIGRATION.md`](./MIGRATION.md) | Google Sites → Vercel deployment and DNS migration guide |
