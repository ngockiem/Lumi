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
│   │   ├── page.tsx            # Trang chủ lắp ghép & lazy-load section
│   │   ├── icon.png            # Favicon (128x128) chuyển từ design/favicon.png
│   │   └── apple-icon.png      # Apple touch icon (180x180)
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

> **Lưu ý về `NEXT_PUBLIC_SITE_URL`:** biến này dùng để tạo URL tuyệt đối cho Open Graph/Twitter Card. Khi deploy, nên set bằng domain thật, ví dụ `NEXT_PUBLIC_SITE_URL=https://lumi.example.com`. Nếu không set, mặc định là `http://localhost:3000`.

## Build & Deploy (GitHub Pages / Cloudflare Pages)

Build bản tĩnh (xuất ra thư mục `out/`):

```bash
npm run build
```

Xem thử bản build tĩnh ở local (serve thư mục `out/` tại `http://localhost:3000`):

```bash
npm start
```

- **Cloudflare Pages:**
  - Build command: `npm run build`
  - Build output directory: `out`
- **GitHub Pages (tự động qua GitHub Actions):**
  - Workflow `.github/workflows/deploy.yml` sẽ tự build và deploy mỗi khi push lên nhánh `main`.
  - Lần đầu tiên: vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
  - **Custom domain hiện tại:** `https://lumi.nklamweb.com/` (chạy ở gốc nên `NEXT_PUBLIC_BASE_PATH` để trống). File `public/CNAME` giữ custom domain qua mỗi lần deploy.
  - Nếu muốn quay lại deploy dạng subpath `https://<user>.github.io/<repo>/`: tạo biến `NEXT_PUBLIC_BASE_PATH=/<repo>` trong **Settings → Secrets and variables → Actions → Variables** rồi push lại.
  - Nếu dùng Cloudflare DNS cho custom domain: record `CNAME lumi → ngockiem.github.io`, nên để **Proxy status = DNS only (đám mây xám)** để GitHub cấp SSL ổn định.
- **Build thủ công:**
  - Nếu deploy ở custom domain hoặc root: dùng lệnh `npm run build` và đẩy nội dung thư mục `out/`.
  - Nếu deploy dưới subpath `https://<username>.github.io/<repo>/`: build với biến môi trường `NEXT_PUBLIC_BASE_PATH=/<repo> npm run build`.
