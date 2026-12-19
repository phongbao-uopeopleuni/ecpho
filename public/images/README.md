# Ảnh EC Phở

Vite chép nội dung `public/` vào bản phát hành. Chỉ đặt ảnh được phép công khai ở đây. Đường dẫn trong dữ liệu bắt đầu bằng `/images/`. Giữ đúng chữ hoa, chữ thường và phần mở rộng.

| Nhóm | Ví dụ tính từ thư mục này | Nơi khai báo |
|---|---|---|
| Không gian | `exterior/exterior1.jpg`, `interior/interior1.jpg` | `src/data/gallery.ts` → `restaurantImages` |
| Món trong Gallery | `menu/appetizers/001.jpg`, `menu/pho/016.jpg` | `src/data/gallery.ts` → `menuGallery` |
| Blog | `blogs/part-2-pho-markus-winkler.jpg`, `menu/drinks/taro.jpg` | `src/data/blog.ts` và `src/data/dishStories.ts` |
| Nhận diện và chia sẻ | `logo/logoecpho.png`, `og-image.jpg` | Tìm tên tệp trong `src/` và `index.html` trước khi thay |
| Signature Masterpieces | `signature-masterpieces/480/food_29_A2.webp` và bản `960/` | `src/components/sections/FeaturedDishes.tsx` → `signaturePieces` |

## Thay hoặc thêm ảnh

1. Đối chiếu đường dẫn thật và nội dung ảnh. Mã món trong Menu không quy định tên tệp Gallery. Sửa mô tả ảnh hoặc tiêu đề nếu món thay đổi.
2. Nếu giao diện gọi `optimizedImageUrl` hoặc `optimizedImageSrcSet` trong `src/utils/assets.ts`, cung cấp cả hai tệp JPG tương ứng, ví dụ `optimized/480/menu/pho/016.jpg` và `optimized/960/menu/pho/016.jpg`. Hàm chỉ tạo URL. Build không tự chuyển ảnh.
3. Với Signature Masterpieces, dùng cùng ID và phần mở rộng `.webp` trong hai thư mục `480/` và `960/`. Vị trí trong mảng quyết định thứ tự hiển thị.
4. Chạy `npm run test:seo` để đối chiếu URL ảnh và các cặp poster. Mở bản preview trên desktop và mobile để kiểm tra đúng món, khung cắt và độ nét. Khi thay cùng URL, tính tới cache ảnh trên Vercel.
