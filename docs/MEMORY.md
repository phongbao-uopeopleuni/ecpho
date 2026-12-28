# EC Phở · Bộ nhớ dự án

**Ngày:** 2026-12-19 · **Phạm vi:** quyết định và điểm vào mã nguồn · **Trạng thái:** Hiệu lực

Đọc [AGENTS.md](../AGENTS.md) trước. Kiểm tra nhánh và thay đổi local mỗi phiên. [Sổ nâng cấp](CHANGELOG.md) ghi từng mốc, [hướng dẫn vận hành](OPERATIONS.md) ghi cách kiểm chứng. Tài liệu không cấp quyền sửa, push hay triển khai.

## Những quyết định cần giữ

- Chủ dự án chọn Menu hiện tại. Đã bỏ Menu Preview. Giữ kiểu trình bày, giá, danh mục, neo cuộn và SEO khi làm việc ngoài phạm vi này.
- Thanh Updates dùng `business.announcement`. Lịch đóng cửa đứng trước lời chúc. Sau ngày 01/01/2027 cần rà lại thông báo vì không có hẹn giờ tự tắt. Chỉ đổi nội dung khi có yêu cầu.
- Chữ Phở luôn viết hoa trong nội dung hiển thị. Từ khóa SEO, id và slug giữ chữ thường.
- Ba nút điều khiển của dãy Signature Masterpieces được ẩn theo yêu cầu, chỉ hiện khi dùng bàn phím. Hiệu ứng nằm trong [index.css](../src/index.css) và tắt khi máy bật giảm chuyển động, trừ thanh đọc bài.
- Nội dung ở các tệp TypeScript. Đặt món đi ra DoorDash. Không lưu dữ liệu khách hay khóa bí mật trong mã trình duyệt.
- Website chính là [www.ecphonoodlehousenc.com](https://www.ecphonoodlehousenc.com/) trên Vercel. Trạng thái GitHub Pages không xác nhận bản Vercel đang phục vụ.

## Tìm nhanh

| Cần sửa | Nguồn chính | Kiểm tra kèm theo |
|---|---|---|
| Giờ, địa chỉ, liên hệ, Updates | [business.ts](../src/data/business.ts) | [AnnouncementBar](../src/layouts/shared/AnnouncementBar.tsx), Header, Footer, schema |
| Giá, mã món, khẩu phần | [menu.ts](../src/data/menu.ts) | [Menu](../src/pages/Menu.tsx), [Menu JSON-LD](../src/utils/menuSchema.ts), giá mặc định và từng cỡ |
| Ảnh Gallery và poster trang chủ | [gallery.ts](../src/data/gallery.ts), [FeaturedDishes](../src/components/sections/FeaturedDishes.tsx) | [Hai kích thước ảnh](../public/images/README.md) |
| Blog | [blog.ts](../src/data/blog.ts), [dishStories.ts](../src/data/dishStories.ts) | Slug, ảnh, [sitemap](../public/sitemap.xml), BlogPosting |
| SEO | [seo.ts](../src/data/seo.ts), [SEOHead](../src/layouts/shared/SEOHead.tsx), [schema.ts](../src/utils/schema.ts) | HTML tạo sẵn, canonical, Open Graph, JSON-LD |
| Route, redirect, 404 | [App.tsx](../src/App.tsx), [entry-server.tsx](../src/entry-server.tsx), [vercel.json](../vercel.json) | [server.ts](../server.ts), [matcher redirect](../src/utils/redirectSource.ts), query và anchor, 404 có noindex |
| GA4, CSP | [analytics.js](../public/analytics.js), [vercel.json](../vercel.json), [_headers](../public/_headers) | So chính sách, phân biệt host thật và localhost |

`scripts/build.mjs` dựng HTML từng URL. `src/main.tsx` dùng lại HTML có sẵn và gắn tương tác. Bản đồ [route → component](code-knowledge-graph/OVERVIEW.md) hỗ trợ tra cứu. Một tệp đứng riêng trên sơ đồ vẫn có thể được dùng khi build hoặc qua URL công khai.

Chỉ cập nhật bộ nhớ khi quyết định, nguồn dữ liệu hoặc cách vận hành đổi. Ghi lịch sử, PR và bằng chứng vào sổ để tránh duy trì hai dòng thời gian.
