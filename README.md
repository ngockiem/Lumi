# Lumi — Yoga · Aerobics · Fitness dành cho nữ (Trang Demo của NK Web)

> **Lưu ý:** Đây là **trang web mẫu (demo)** — toàn bộ nội dung, lịch học, giảng viên, địa chỉ và thông tin liên hệ chỉ mang tính chất minh họa và là sản phẩm của **NK làm web (NK Web)**.

## Giới thiệu dự án

**Lumi** là website giới thiệu boutique studio vận động dành riêng cho phái nữ (Yoga, Aerobics & Fitness, Stretching Giãn Cơ và Thiền Thở Sâu), được chuyển đổi và tối ưu từ bản thiết kế mẫu trong thư mục `design/` sang **Next.js + TypeScript + Tailwind CSS** với cấu hình **Static Export** (`output: 'export'`), sẵn sàng triển khai lên **GitHub Pages** hoặc **Cloudflare Pages**.

### Điểm nổi bật

- **Giao diện Responsive cho cả Desktop & Mobile:** Kết hợp bố cục 4-blob lượn sóng trên desktop (`design/index.html`) và 2-panel gọn gàng cùng menu drawer mượt mà trên di động (`design/index.mobile.html`).
- **Thanh thông báo trang mẫu (NK Web):** Hiển thị cố định ở đầu trang kèm logo `NK.svg` tương tự trang mẫu của NK làm web.
- **Dữ liệu tách biệt (`src/data/lumiData.js`):** Toàn bộ nội dung khóa học, phòng tập, huấn luyện viên, cảm nhận học viên và đường dẫn ảnh được quản lý tập trung tại một file JavaScript riêng.
- **Tối ưu Next.js cho Static Hosting:**
  - Sử dụng `next/image` với kích thước ảnh chuẩn theo `design/image-implement-guide.md`, ưu tiên `priority` cho ảnh Hero/Logo và `loading="lazy"` + `decoding="async"` cho các phần bên dưới.
  - Tách code các section tương tác bằng `next/dynamic` và sử dụng `next/font/google` (`Cormorant Garamond`, `Be Vietnam Pro`, `Spline Sans Mono`) hỗ trợ tiếng Việt đầy đủ.
  - Đính kèm `public/.nojekyll` (cho GitHub Pages) và `public/_headers` (cấu hình `Cache-Control` cho Cloudflare Pages).
  - Favicon đa kích thước (`favicon.ico`, `icon.png`, `apple-icon.png`) được chuyển đổi trực tiếp từ `design/favicon.png`.

## Cấu trúc thư mục chính

```text
├── design/                     # Tài liệu & HTML/hình ảnh thiết kế gốc
├── public/
│   ├── imgs/                   # 16 ảnh WebP local tối ưu
│   ├── NK.svg                  # Logo NK làm web cho banner đầu trang
│   ├── favicon.ico             # Favicon chuyển đổi từ design/favicon.png
│   ├── _headers                # Cấu hình cache cho Cloudflare Pages
│   └── .nojekyll               # Hỗ trợ thư mục _next/ trên GitHub Pages
├── src/
│   ├── app/
│   │   ├── globals.css         # Design tokens & keyframes Tailwind CSS v4
│   │   ├── layout.tsx          # Root layout, Google Fonts & SEO Metadata
│   │   └── page.tsx            # Trang chủ lắp ghép & lazy-load section
│   ├── components/             # Các component giao diện (Header, Hero, Courses, Rooms, ...)
│   └── data/
│       ├── lumiData.js         # File JS lưu trữ toàn bộ data trang web
│       └── lumiData.d.ts       # Khai báo kiểu TypeScript cho lumiData.js
├── next.config.ts              # Cấu hình Static Export (out/)
└── package.json
```

## Chạy dự án ở local

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Build & Deploy (GitHub Pages / Cloudflare Pages)

Build bản tĩnh (xuất ra thư mục `out/`):

```bash
npm run build
```

- **Cloudflare Pages:**
  - Build command: `npm run build`
  - Build output directory: `out`
- **GitHub Pages:**
  - Nếu deploy ở custom domain hoặc root: dùng lệnh `npm run build` và đẩy nội dung thư mục `out/`.
  - Nếu deploy dưới subpath `https://<username>.github.io/<repo>/`: build với biến môi trường `NEXT_PUBLIC_BASE_PATH=/<repo> npm run build`.
