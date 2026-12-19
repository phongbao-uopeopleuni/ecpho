# EC Phở Vietnamese Noodle House

Website [EC Phở tại Greenville, NC](https://www.ecphonoodlehousenc.com/) gồm Menu, Gallery, Blog, thông tin nhà hàng và liên kết đặt món DoorDash. React 19, React Router 7, TypeScript, Tailwind CSS 4 và Vite 6 tạo HTML tĩnh cho từng URL. Express phục vụ bản local.

[Quy tắc cho agent](AGENTS.md) · [Bộ nhớ dự án](docs/MEMORY.md) · [Sổ nâng cấp](docs/CHANGELOG.md) · [Chỉ mục](docs/README.md) · [Bảo mật](SECURITY.md)

## Chạy tại máy

Dùng Node.js 24 như [GitHub Actions](.github/workflows/deploy.yml). Chạy lệnh ở thư mục gốc. Với bản clone mới, dùng `npm ci` theo `package-lock.json`. Lệnh này thay thế `node_modules/` nếu đã có.

| Lệnh | Kết quả |
|---|---|
| `npm run dev` | Mở `http://127.0.0.1:3000` theo mặc định. Dừng bằng Ctrl+C. |
| `npm run lint` | Chạy TypeScript `tsc --noEmit`, kiểm tra cả biến, import, tham số và nhãn thừa cùng mã không thể chạy. |
| `npm run test:seo` | Build trong `.seo-build-*`, kiểm tra qua HTTP ở cổng tạm rồi dọn thư mục. Giữ `dist/`. |
| `npm run test:seo -- --preview` | Giữ bản kiểm thử ở URL in ra sau khi đạt. Nhấn Enter để đóng và dọn. |
| `npm run build` | Xóa và tạo lại `dist/`. Chỉ chạy khi chấp nhận mất bản build cũ. |
| `npm start` | Phục vụ `dist/server.cjs` đã build, mặc định `0.0.0.0:3000`. Đặt `HOST=127.0.0.1` nếu chỉ xem trên máy. |
| `npm run graph:code` | Ghi lại bản đồ mã nguồn trong `docs/code-knowledge-graph/`. |

`PORT` đổi cổng dev và start. `HOST` chỉ tác động đến start. Sau khi dừng, kiểm tra cổng thực tế trên PowerShell bằng `netstat -ano | Select-String ':3000\s'`.

## Cập nhật và phát hành

- Tìm đúng tệp trong [bảng nguồn dữ liệu](docs/MEMORY.md) và [hướng dẫn ảnh](public/images/README.md).
- Khi thêm trang hoặc bài viết, đồng bộ [sitemap](public/sitemap.xml) với [danh sách URL](src/entry-server.tsx). Build sẽ dừng nếu hai bên lệch.
- Theo [quy trình kiểm thử và xác minh](docs/OPERATIONS.md) trước khi phát hành. [Vercel](vercel.json) phục vụ `dist/` trên tên miền chính. Quy trình GitHub Pages chạy riêng.
