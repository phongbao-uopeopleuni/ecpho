# EC Phở · Kiểm thử và phát hành

**Ngày:** 2026-12-19 · **Phạm vi:** build, SEO, GA4, CSP và triển khai · **Trạng thái:** Hiệu lực

[Chạy tại máy](../README.md) · [Tệp theo chức năng](MEMORY.md) · [Bảo mật](../SECURITY.md) · [Sổ nâng cấp](CHANGELOG.md)

## Khi thay đổi nội dung

- **Thông tin nhà hàng.** Khi có thay đổi, đối chiếu địa chỉ, giờ mở cửa và liên kết DoorDash với thông tin chủ quán xác nhận. Kiểm tra đích bản đồ và số điện thoại trên di động.
- **Menu.** Đối chiếu giá mặc định và từng biến thể trong `menu.ts` với nội dung hiển thị và Menu JSON-LD. Thử danh mục, cuộn, tải lại URL có neo trên desktop và mobile. Kiểm thử tự động đếm món và phần tử giá, cần kiểm tra riêng giá trị từng món thay đổi.
- **Updates.** Kiểm tra thứ tự câu, Pause/Resume, chế độ giảm chuyển động và khoảng bù của header khi mở `/menu#noodle-soups-pho`. Cấu hình nằm ở `business.announcement`.
- **Blog và trang mới.** Giữ slug duy nhất. Cập nhật [sitemap](../public/sitemap.xml) cùng bài. Với trang mới, đối chiếu `pages` trong [App.tsx](../src/App.tsx), `indexable` và `pageModule` trong [entry-server.tsx](../src/entry-server.tsx). Tên khóa trang phải khớp tên module trong `src/pages/` để preload.
- **Ảnh.** Kiểm tra [đường dẫn và hai kích thước](../public/images/README.md). Ảnh chính trong [Hero](../src/components/sections/Hero.tsx) vẫn tải từ Unsplash. Kiểm tra riêng ảnh ngoài và độ tương phản chữ trên ảnh khi thay giao diện. Không tự đưa ảnh nháp vào `public/`.

## HTML, URL và SEO

[Build](../scripts/build.mjs) dùng [index.html](../index.html) làm mẫu, tạo HTML cho từng URL và liên kết tải trước mô-đun. Danh sách sitemap gồm `/`, `/menu`, `/contact`, `/gallery`, `/blog` và các bài. Privacy và Terms có HTML, canonical riêng và nằm ngoài sitemap. Trang lỗi dùng `404.html` với `noindex`.

[vercel.json](../vercel.json) quy định URL sạch và redirect 301. [Express](../server.ts) và router dùng lại danh sách này. Khi đổi đích, thử `/pho?utm_source=test` và xác nhận tới `/menu?utm_source=test#noodle-soups-pho`. URL sai phải trả HTTP 404 khi yêu cầu trực tiếp. Tránh chuyển mọi URL về trang chủ.

### Kiểm chứng redirect lịch sử sau khi được phép phát hành

[Bảng kiểm độc lập](../scripts/check-seo.mjs) ghim 10 redirect cũ và 11 redirect bổ sung. Chỉ `/home-page` được về `/`.

**Chỉ dùng HTTP để kiểm redirect trên Preview.** Chạy `npm run test:seo:preview -- https://<deployment>.vercel.app` với Preview đã được phép. Có thể dùng `curl -I` không kèm `-L` để xem từng phản hồi. Không dùng trình duyệt làm bằng chứng. Nếu Edge bỏ sót một đường dẫn và trả HTTP 404, `Fallback` trong [App.tsx](../src/App.tsx) vẫn có thể gọi `Navigate` theo bảng redirect và đưa trình duyệt đến đúng trang.

- Khi không truyền URL, lệnh chỉ báo `PENDING`. Nếu Preview được bảo vệ, đặt `VERCEL_AUTOMATION_BYPASS_SECRET` trong môi trường.
- Kiểm 21 nguồn có và không có `?utm_source=test`. Với 5 slug tiếng Việt, kiểm ba dạng hex viết hoa, viết thường và hỗn hợp (trộn ngay trong một byte nếu có thể), tổng cộng 62 ca HTTP. Mỗi nguồn phải trả 301 đúng đích trong một lần chuyển, giữ query trước neo. Đích phải trả 200 và có đúng id nếu URL có neo.
- Riêng `/home-page/salads/` có dấu gạch chéo cuối sẽ qua hai bước trên Vercel, 308 bỏ dấu gạch chéo rồi 301 đến `/menu#salads`. Chấp nhận trường hợp này và giữ nguyên cấu hình.
- `/job-opportunities`, `/home-page/nonexistent` và 25 biến thể không thuộc 5 URL lịch sử (viết hoa chữ trong slug, thêm hậu tố, đổi ký tự Unicode, mã hóa hai lần, dạng NFD) phải trả 404, không có `Location`. Kiểm 25 URL sitemap trả 200 với đúng một canonical tương ứng trên tên miền chính. Bỏ qua `noindex` do Vercel tự gắn trên Preview.

**Preview của `b701daf` chưa đạt.** Chủ dự án đã kiểm HTTP thực tế: `/home-page/beef-noodle-soupsph%E1%BB%9F` đạt 301 nhưng `/home-page/beef-noodle-soupsph%e1%bb%9f` trả 404. Vercel so khớp nguồn phân biệt hoa/thường; sửa đúng 5 nguồn thành mẫu `:slug(...)` có lớp ký tự `[Ee]`, `[Bb]` chỉ tại chữ số hex của các byte UTF-8, giữ nguyên phần chữ của slug và đích đến. [Matcher local](../src/utils/redirectSource.ts) chuyển đúng cú pháp tham số này thành RegExp cho Express và router; không áp dụng wildcard. Local kiểm đủ 216 biến thể đường dẫn (200 tổ hợp cho 5 slug tiếng Việt, 16 đường dẫn còn lại), 432 ca HTTP có/không query, 30 URL lỗi 404 và 25 sitemap. Đối chiếu compiler `path-to-regexp` 6.3.0 với 216 biến thể và 25 near-miss cũng đạt; không phải bằng chứng Vercel Edge.

**Chờ Preview mới và dữ liệu xuất Search Console.** Chưa thêm dạng NFD hoặc nguồn chưa mã hóa; chỉ mở rộng khi có bằng chứng chính xác từng byte URL trong bản export. Nếu bất kỳ ca Preview nào thất bại, giữ nhánh và không phát hành.

Chỉ phát hành khi Preview đạt. Sau đó, khi chủ dự án cho phép, lặp lại kiểm tra HTTP trên tên miền chính và chỉ Validate fix trong Search Console cho nhóm lỗi đã khắc phục. Khi cần rollback, hoàn tác cả cấu hình và kiểm thử SEO cùng nhau, rồi kiểm lại HTTP. Không thêm wildcard hoặc đổi canonical để che lỗi 404.

<a id="kiem-thu-local"></a>
## Kiểm thử local

1. Chạy `npm run lint` rồi `npm run test:seo`. [Bộ kiểm thử](../scripts/check-seo.mjs) kiểm tra HTTP, HTML, H1, title, canonical, Open Graph URL, JSON-LD, ảnh, neo, redirect, 404 và giới hạn JS. Thư mục `.seo-build-*` được dọn ở cuối. Vite có thể thay đổi cache trong `node_modules/`.
2. Khi cần kiểm tra tương tác, chạy `npm run test:seo -- --preview`. Mở URL được in ra, thử màn hình 1440×900 và 390×844. Xem lỗi console, điều hướng và ảnh. Nhấn Enter để kết thúc. Xác minh cổng bằng `netstat -ano` với đúng số cổng.
3. Khi thay đổi cấu trúc mã, chạy `npm run graph:code` sau khi đóng preview. So [bảng route](code-knowledge-graph/OVERVIEW.md) với App. Kiểm tra cả JSON và dữ liệu nhúng cho viewer. Tín hiệu tĩnh cần đối chiếu với luồng chạy thực tế.

### Mốc kiểm tra 2026-12-19

Trên nền `d554ab3` với CSP local `4584fec`, Node.js 26.14.0, `tsc --noEmit` và `node scripts/build.mjs --check` đều đạt. Đây là hai lệnh tương ứng với lint và test:seo. CI dùng Node.js 24.

| Phép đo local | Kết quả |
|---|---|
| HTML tạo sẵn | 28 tệp, gồm 25 URL sitemap (20 bài), Privacy, Terms và 404 |
| Kiểm tra HTTP | 27 trang có tiêu đề riêng, 10 redirect 301 và 3 URL lỗi 404 có noindex |
| Nội dung | 80 món, 135 URL ảnh, 31 poster đủ hai cỡ |
| JS ứng dụng ban đầu chưa nén | Home 415.226 byte, Menu 423.916 byte. Ngưỡng dưới 500.000 byte mỗi trang, không tính Analytics. |

## GA4 và CSP

[index.html](../index.html) tải [analytics.js](../public/analytics.js). GA4 `G-X58Q03Q4G6` chỉ khởi tạo trên `www.ecphonoodlehousenc.com` và `ecphonoodlehousenc.com`. Local và tên miền preview sẽ không gửi GA4 qua script này. Vercel Analytics được gắn riêng trong App.

GA4 đặt `ad_storage`, `ad_user_data` và `ad_personalization` thành `denied`, tắt Google Signals và cá nhân hóa quảng cáo. Khi điều hướng phía trình duyệt, mã dựa vào Enhanced Measurement. Kiểm tra cài đặt GA4 nếu thiếu hoặc trùng `page_view`. Mã nguồn không xác nhận được cấu hình tài khoản.

Vercel áp dụng CSP từ [vercel.json](../vercel.json). Host hỗ trợ [_headers](../public/_headers) có thể đọc bản sao. Express local không tự áp dụng hai cấu hình đó. So riêng giá trị CSP bằng PowerShell sau mỗi lần sửa.

```powershell
$config = Get-Content -Raw vercel.json | ConvertFrom-Json
$expected = ($config.headers.headers | Where-Object key -eq 'Content-Security-Policy').value
$lines = @(Get-Content public/_headers | Where-Object { $_ -match '^\s*Content-Security-Policy:' })
if (!$expected -or $lines.Count -ne 1 -or $lines[0].Split(':', 2)[1].Trim() -cne $expected) {
  throw 'CSP mismatch'
}
```

## Khi được phép phát hành

1. Kiểm tra phạm vi diff, tách commit, đồng bộ với main và chạy lại kiểm thử. [Workflow](../.github/workflows/deploy.yml) kiểm tra `npm ci`, `npm audit --audit-level=high`, lint và SEO. Chờ `EC Pho verification` đạt trên PR cập nhật với main.
2. Sau khi merge, ghi SHA của main, kiểm tra workflow và bản Vercel đúng SHA. Job Pages chỉ phát hành từ main ngoài sự kiện pull request.
3. Trên [tên miền chính](https://www.ecphonoodlehousenc.com/), kiểm tra Home, Menu, một bài Blog, sitemap, URL cũ và URL sai. So HTTP, canonical, schema, CSP và nội dung mới. Thử desktop và mobile khi có thay đổi giao diện.
4. Nếu liên quan GA4, dùng Network kiểm tra `gtag/js` và `g/collect` đúng mã đo lường khi tải và chuyển trang. Kiểm tra Console xem CSP có chặn yêu cầu hay không. Ghi rõ nếu chưa xác minh dữ liệu trong GA4.
5. Ghi PR, SHA, kết quả và giới hạn xác minh vào [sổ nâng cấp](CHANGELOG.md).
