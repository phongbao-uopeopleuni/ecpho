# EC Phở · Chỉ mục tài liệu

**Ngày:** 2026-12-19 · **Phạm vi:** hướng dẫn hiện hành và hồ sơ kiểm chứng · **Trạng thái:** Hiệu lực

## Bắt đầu theo công việc

| Mục tiêu | Tài liệu |
|---|---|
| Tiếp nhận dự án | [AGENTS.md](../AGENTS.md) → [MEMORY.md](MEMORY.md) |
| Tra nâng cấp theo ngày, chủ đề, PR, SHA hoặc mã món | [CHANGELOG.md](CHANGELOG.md) |
| Cài đặt, chạy, xem trước | [README gốc](../README.md) |
| Sửa Menu, Updates, giờ mở cửa, Gallery, Blog | [Bảng nguồn dữ liệu](MEMORY.md) và [quy ước ảnh](../public/images/README.md) |
| Kiểm thử, SEO, GA4, CSP và phát hành | [OPERATIONS.md](OPERATIONS.md) và [SECURITY.md](../SECURITY.md) |
| Tìm route, module và phụ thuộc | [Tổng quan](code-knowledge-graph/OVERVIEW.md), [viewer local](code-knowledge-graph/viewer.html), [JSON](code-knowledge-graph/ecpho.code-knowledge-graph.json), [dữ liệu nhúng](code-knowledge-graph/ecpho.code-knowledge-graph.data.js) |

Mở `viewer.html` trên máy cùng tệp dữ liệu nhúng. Sơ đồ được sinh từ [công cụ trong repo](../scripts/generate-code-knowledge-graph.mjs).

## Hồ sơ lịch sử

Mỗi báo cáo phản ánh thời điểm ghi nhận. Tra [sổ nâng cấp](CHANGELOG.md) để xem thay đổi sau đó. Đặc biệt, hướng dẫn chuyển miền, mô tả redirect, giá cũ và thông báo nghỉ lễ trong hồ sơ có thể đã hết hiệu lực.

| Chủ đề | Hồ sơ và bằng chứng |
|---|---|
| Di chuyển và SEO | [Google Sites và DNS](MIGRATION.md), [kế hoạch SEO](SEO_REFACTOR_PLAN.md), [audit Word](ec-pho-seo-audit.docx), [kế hoạch Word](ec-pho-refactor-plan.docx) |
| Điều hướng | [Cuộn trang, anchor, URL cũ](navigation-audit.md) |
| Menu và Blog 16/10/2026 | [Menu](menu-review-2026-10-16.md), [10 bài viết](blog-content-review-2026-10-16.md), [bằng chứng](evidence/2026-10-16/README.md), [kiểm tra Menu](evidence/2026-10-16/menu/audit.md) |
| Blog 25/10/2026 | [5 bài bổ sung](blog-additions-review-2026-10-25.md), [bằng chứng](evidence/2026-10-25/blog-additions/README.md) |
| Bảo mật 25/10/2026 | [Đánh giá](security-review-2026-10-25.md), [khắc phục](security-fix-2026-10-25.md), [kiểm tra production](evidence/2026-10-25/security-fix/browser-production.json) |
| Tài liệu 25/10/2026 | [Rà soát](documentation-review-2026-10-25.md), [kết quả](evidence/2026-10-25/documentation-checks.json) |
| Updates 26/11/2026 | [Cơ chế thanh thông báo và ví dụ Thanksgiving](announcement-bar-2026-11-26.md) |

## Quy ước duy trì

- Cập nhật hướng dẫn hiện hành tại chỗ. Nếu cần tài liệu mới, đặt trong `docs/`, ưu tiên tên `kebab-case.md`, ghi ngày, phạm vi, trạng thái và thêm vào chỉ mục. Giữ báo cáo đã hoàn thành và bằng chứng lưu trữ theo ngày.
- Duy trì một dòng thời gian trong `CHANGELOG.md`. Ghi việc còn mở và điều kiện cần xem lại trong `MEMORY.md`. Không lặp toàn bộ lịch sử vào bộ nhớ.
- Kiểm tra liên kết, câu lệnh và đường dẫn theo mã thực tế. Tránh thêm chú thích lặp nội dung, biểu tượng trang trí, bí mật hay dữ liệu cá nhân.
