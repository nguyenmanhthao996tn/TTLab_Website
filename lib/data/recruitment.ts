import type { Post } from "@/lib/posts-repo";

// Bài tuyển sinh viên nghiên cứu — trang tĩnh tại app/news/tuyen-sinh-vien, nằm trong git (không qua data/posts.json).
// Thêm đề tài: bỏ poster vào public/news/tuyen-sinh-vien/ rồi thêm 1 dòng vào `projects` (partner: tùy chọn).
export const recruitment = {
  slug: "tuyen-sinh-vien",
  title: "TTLab tuyển sinh viên tham gia đề tài nghiên cứu",
  excerpt:
    "TTLab tuyển sinh viên năm 2 tham gia các đề tài về IoT, truyền thông không dây, TinyML và hệ thống nhúng, trong đó có các đề tài phối hợp với BEI Lab.",
  publishedAt: "2026-12-08T00:00:00+07:00",
  formUrl: "https://forms.gle/TxuVcb8Q2E9yfDVy9",
  contacts: ["thaonm@uit.edu.vn", "huytl@uit.edu.vn", "tuanphant@uit.edu.vn"],
  requirements: [
    "Sinh viên năm 2",
    "Thiết kế bo mạch",
    "Lập trình nhúng và IoT",
    "Chăm chỉ, siêng năng",
    "Có chứng chỉ tiếng Anh sẽ là một lợi thế",
  ],
  benefits: [
    "Phát triển đề tài thành khóa luận tốt nghiệp",
    "Tham gia các seminar về chuyên môn, kỹ năng mềm",
    "Được hỗ trợ kinh phí thực hiện đề tài",
  ],
  projects: [
    { title: "High-Throughput Long-Range Wireless Communication for Embedded IoT Systems", slots: 2, supervisor: "TS. Nguyễn Mạnh Thảo", image: "/news/tuyen-sinh-vien/1.jpg" },
    { title: "TinyML for Audio Applications on Resource-Constrained IoT Devices", slots: 2, supervisor: "TS. Nguyễn Mạnh Thảo", image: "/news/tuyen-sinh-vien/2.jpg" },
    { title: "Energy-Aware Wake-up Communication for Plant-Powered IoT Nodes", slots: 2, supervisor: "TS. Nguyễn Mạnh Thảo", image: "/news/tuyen-sinh-vien/3.jpg" },
    { title: "Low-Cost Embedded IoT Device for Real-Time Soil Respiration Monitoring", slots: 2, supervisor: "PGS.TS. Trịnh Lê Huy", partner: "BEI Lab", image: "/news/tuyen-sinh-vien/4.jpg" },
    { title: "Low-Power ISAC-Based Parking Slot Detection Device for Smart Parking", slots: 2, supervisor: "PGS.TS. Trịnh Lê Huy", partner: "BEI Lab", image: "/news/tuyen-sinh-vien/5.jpg" },
    { title: "Wake-Up Radio (WuR) Technology Development Based on the E04 Module", slots: 2, supervisor: "PGS.TS. Trịnh Lê Huy", partner: "BEI Lab", image: "/news/tuyen-sinh-vien/6.jpg" },
    { title: "Vehicle-Mounted Embedded Device for Road Surface Quality Monitoring", slots: 2, supervisor: "PGS.TS. Trịnh Lê Huy", partner: "BEI Lab", image: "/news/tuyen-sinh-vien/7.jpg" },
  ],
};

// Dạng Post để hiện chung danh sách tin tức (trang chủ + /news)
export const recruitmentPost: Post = {
  id: "static-tuyen-sinh-vien",
  slug: recruitment.slug,
  title: recruitment.title,
  excerpt: recruitment.excerpt,
  content: null,
  coverImage: recruitment.projects[0].image,
  source: "internal",
  sourceUrl: null,
  status: "published",
  publishedAt: recruitment.publishedAt,
  createdAt: recruitment.publishedAt,
  updatedAt: recruitment.publishedAt,
};
