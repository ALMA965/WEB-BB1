/**
 * Dữ liệu cấu hình và bài viết cho blog tĩnh Admin Thành (TThanh2412).
 * Hướng dẫn thêm/sửa/xóa bài viết và danh mục nằm trong README.md.
 */

const SITE_CONFIG = {
  brandName: "Admin Thành",
  handle: "TThanh2412",
  titleSuffix: "Admin Thành (TThanh2412)",
  tagline: "Góc nhỏ chia sẻ kiến thức, kinh nghiệm công nghệ và những ghi chép cá nhân.",
  copyrightYear: "2026",
  contact: {
    email: "ngthinhthanh2k10@gmail.com",
    github: "https://github.com/ngthinhthanh2k10-hue",
    facebook: "https://www.facebook.com/nguyen.thinh.thanh.55797/",
    location: "Việt Nam" // [Placeholder] Khu vực sinh sống/làm việc
  }
};

const CATEGORIES = [
  {
    id: "cong-nghe",
    name: "Công nghệ & Lập trình",
    description: "Ghi chép về phát triển web, công cụ làm việc và kỹ thuật lập trình thực tế."
  },
  {
    id: "kinh-nghiem",
    name: "Kinh nghiệm & Kỹ năng",
    description: "Những bài học rút ra trong quá trình học tập, làm việc và tối ưu hiệu suất."
  },
  {
    id: "ghi-chep",
    name: "Ghi chép cá nhân",
    description: "Suy nghĩ, trải nghiệm đời sống và những điều đáng nhớ."
  }
];

/**
 * Danh sách bài viết (dữ liệu mẫu / placeholder để minh họa cấu trúc).
 * Bạn có thể thêm, sửa hoặc xóa các đối tượng trong mảng POSTS bên dưới.
 */
const POSTS = [
  {
    id: 1,
    slug: "chao-mung-den-voi-blog-admin-thanh",
    title: "[Bài viết mẫu] Chào mừng đến với blog của Admin Thành (TThanh2412)",
    excerpt: "Giới thiệu ngắn gọn về không gian chia sẻ kiến thức, trải nghiệm cá nhân và định hướng nội dung của blog.",
    category: "ghi-chep",
    date: "2026-12-30",
    readTime: "3 phút đọc",
    featured: true,
    coverImage: "",
    content: `
      <p><em>Lưu ý: Đây là bài viết mẫu (placeholder) dùng để minh họa bố cục trang bài viết. Bạn có thể chỉnh sửa hoặc thay thế nội dung này trong tệp <code>data/posts.js</code>.</em></p>
      <h2>Vì sao blog này ra đời?</h2>
      <p>Mỗi người đều có những kiến thức học được qua công việc, những lỗi từng gặp khi lập trình hay đơn giản là một góc nhìn đáng lưu lại. Blog <strong>Admin Thành (TThanh2412)</strong> được tạo ra như một cuốn sổ tay mở trên web: gọn nhẹ, dễ đọc và tập trung vào giá trị thực tế.</p>
      <h2>Những chủ đề sẽ xuất hiện tại đây</h2>
      <ul>
        <li><strong>Công nghệ &amp; Lập trình:</strong> Các hướng dẫn ngắn gọn, dễ áp dụng về HTML, CSS, JavaScript và công cụ phát triển web.</li>
        <li><strong>Kinh nghiệm &amp; Kỹ năng:</strong> Cách tổ chức công việc, tự học hiệu quả và xử lý vấn đề thường gặp.</li>
        <li><strong>Ghi chép cá nhân:</strong> Những suy nghĩ, trải nghiệm và bài học đời thường.</li>
      </ul>
      <blockquote>Một ghi chép nhỏ hôm nay có thể giúp chính bạn hoặc một ai đó tiết kiệm hàng giờ tìm kiếm vào ngày mai.</blockquote>
      <p>Cảm ơn bạn đã ghé thăm. Hãy chọn một danh mục hoặc sử dụng ô tìm kiếm để khám phá các bài viết khác.</p>
    `
  },
  {
    id: 2,
    slug: "tai-sao-chon-website-blog-tinh",
    title: "[Bài viết mẫu] Vì sao website blog tĩnh vẫn là lựa chọn tuyệt vời?",
    excerpt: "Tốc độ tải nhanh, bảo mật cao, dễ bảo trì và gần như không tốn chi phí vận hành là những ưu điểm nổi bật của static blog.",
    category: "cong-nghe",
    date: "2026-12-28",
    readTime: "4 phút đọc",
    featured: true,
    coverImage: "",
    content: `
      <p><em>Lưu ý: Đây là bài viết mẫu (placeholder). Hãy thay thế bằng bài viết thực tế của bạn trong <code>data/posts.js</code>.</em></p>
      <h2>Đơn giản nhưng hiệu quả</h2>
      <p>Khi mục tiêu chính là viết và chia sẻ nội dung, bạn không nhất thiết phải cài đặt cơ sở dữ liệu phức tạp hay hệ thống quản trị cồng kềnh. Một website tĩnh chỉ gồm HTML, CSS và JavaScript thuần mang lại nhiều lợi thế rõ rệt:</p>
      <ul>
        <li><strong>Tốc độ tải trang nhanh:</strong> Không phải chờ truy vấn cơ sở dữ liệu hay render phía máy chủ.</li>
        <li><strong>Dễ lưu trữ và sao lưu:</strong> Toàn bộ mã nguồn và bài viết nằm gọn trong một thư mục.</li>
        <li><strong>An toàn và ổn định:</strong> Hạn chế tối đa bề mặt tấn công vì không có backend xử lý động.</li>
      </ul>
      <h2>Cấu trúc tách biệt dữ liệu</h2>
      <p>Bằng cách tách danh sách bài viết ra khỏi giao diện HTML, việc thêm mới hoặc cập nhật nội dung trở nên nhẹ nhàng hơn rất nhiều mà vẫn giữ được giao diện đồng nhất trên mọi trang.</p>
    `
  },
  {
    id: 3,
    slug: "nguyen-tac-viet-ghi-chep-ky-thuat-de-hieu",
    title: "[Bài viết mẫu] Nguyên tắc viết ghi chép kỹ thuật rõ ràng và dễ nhớ",
    excerpt: "Cách trình bày vấn đề, chia nhỏ bước thực hiện và giữ ví dụ ngắn gọn để người đọc nắm bắt nhanh chóng.",
    category: "kinh-nghiem",
    date: "2026-12-25",
    readTime: "5 phút đọc",
    featured: false,
    coverImage: "",
    content: `
      <p><em>Lưu ý: Đây là bài viết mẫu (placeholder). Bạn có thể thay nội dung này bất cứ lúc nào.</em></p>
      <h2>1. Bắt đầu từ bối cảnh cụ thể</h2>
      <p>Trước khi đi vào giải pháp, hãy nêu rõ vấn đề bạn đang gặp là gì và điều kiện môi trường ra sao. Điều này giúp người đọc biết bài viết có phù hợp với trường hợp của họ hay không.</p>
      <h2>2. Chia nhỏ thành các bước rõ ràng</h2>
      <p>Thay vì viết một đoạn văn dài, hãy tách thành từng mục có tiêu đề phụ. Người đọc thường lướt qua tiêu đề trước khi đọc chi tiết.</p>
      <pre><code>// Ví dụ minh họa khối mã nguồn
function greet(name) {
  return "Xin chào, " + name;
}</code></pre>
      <h2>3. Tổng kết ngắn gọn</h2>
      <p>Cuối bài viết nên có một đoạn tóm tắt hoặc lưu ý quan trọng để người đọc dễ ghi nhớ.</p>
    `
  },
  {
    id: 4,
    slug: "toi-uu-hinh-anh-va-toc-do-cho-trang-web",
    title: "[Bài viết mẫu] Một vài lưu ý cơ bản để giữ trang web nhẹ và mượt",
    excerpt: "Kiểm soát kích thước ảnh, hạn chế thư viện dư thừa và giữ CSS/JS gọn gàng giúp cải thiện trải nghiệm người dùng đáng kể.",
    category: "cong-nghe",
    date: "2026-12-20",
    readTime: "3 phút đọc",
    featured: false,
    coverImage: "",
    content: `
      <p><em>Lưu ý: Đây là bài viết mẫu (placeholder) minh họa cho danh mục Công nghệ &amp; Lập trình.</em></p>
      <h2>Giữ mọi thứ vừa đủ dùng</h2>
      <p>Hiệu năng web không chỉ đến từ kỹ thuật phức tạp mà bắt đầu từ sự tiết chế:</p>
      <ul>
        <li>Chỉ tải những font chữ và trọng lượng thực sự cần thiết.</li>
        <li>Nén ảnh trước khi đưa vào bài viết và ưu tiên định dạng nhẹ như WebP.</li>
        <li>Tránh lạm dụng hiệu ứng chuyển động gây rối mắt hoặc nặng trình duyệt trên thiết bị yếu.</li>
      </ul>
      <p>Một trang web tải nhanh và dễ đọc luôn tạo thiện cảm tốt hơn cho người truy cập.</p>
    `
  }
];
