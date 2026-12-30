# Blog Tĩnh — Admin Thành (TThanh2412)

Website blog cá nhân dạng tĩnh (HTML5, CSS3, JavaScript thuần), không cần backend hay cơ sở dữ liệu.

## Cấu trúc thư mục

- `index.html`: Trang chủ (giới thiệu ngắn, bài viết nổi bật, bài viết mới nhất, tìm kiếm/lọc, danh mục).
- `post.html`: Trang chi tiết bài viết (đọc tham số `?slug=...`, hiển thị bài viết liên quan).
- `categories.html`: Trang danh mục và lọc bài viết theo chủ đề (`?cat=...`).
- `about.html`: Trang giới thiệu thương hiệu Admin Thành (TThanh2412).
- `contact.html`: Trang thông tin liên hệ & mạng xã hội (đang dùng dữ liệu placeholder).
- `404.html`: Trang thông báo không tìm thấy đường dẫn hoặc bài viết.
- `data/posts.js`: Tệp lưu trữ cấu hình thương hiệu, danh mục và danh sách bài viết.
- `assets/css/style.css`: Giao diện, bố cục responsive và chế độ sáng/tối.
- `assets/js/app.js`: Xử lý điều hướng, tìm kiếm, lọc danh mục, chuyển giao diện sáng/tối.

## Cách chạy website

1. **Mở trực tiếp:** Nhấp đúp vào `index.html` để mở bằng trình duyệt.
2. **Hoặc chạy qua máy chủ tĩnh cục bộ (khuyên dùng khi phát triển):**
   - Dùng Python: `python -m http.server 8080` rồi truy cập `http://localhost:8080`
   - Hoặc dùng VS Code Live Server.

## Cách thêm, sửa, xóa bài viết & danh mục

Mở tệp `data/posts.js`:

1. **Thêm bài viết mới:** Thêm một đối tượng vào mảng `POSTS`:
   ```js
   {
     id: 5,
     slug: "duong-dan-bai-viet-moi",
     title: "Tiêu đề bài viết",
     excerpt: "Mô tả ngắn gọn...",
     category: "cong-nghe", // Khớp với id trong CATEGORIES
     date: "2026-12-31",    // Định dạng YYYY-MM-DD
     readTime: "4 phút đọc",
     featured: false,       // true nếu muốn hiện ở mục Bài viết nổi bật
     coverImage: "",        // Đường dẫn ảnh (tùy chọn)
     content: `<p>Nội dung HTML của bài viết...</p>`
   }
   ```
2. **Sửa bài viết:** Chỉnh trực tiếp các trường trong đối tượng tương ứng của `POSTS`.
3. **Xóa bài viết:** Xóa đối tượng bài viết đó khỏi mảng `POSTS`.
4. **Thêm danh mục mới:** Thêm một đối tượng `{ id: "ten-slug", name: "Tên danh mục", description: "Mô tả" }` vào mảng `CATEGORIES`.
5. **Cập nhật thông tin liên hệ:** Sửa `SITE_CONFIG.contact` trong `data/posts.js`.
