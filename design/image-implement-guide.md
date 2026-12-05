# Lumi Studio — Image Export & Placement Guide

All 16 active images used on the Lumi Boutique Wellness homepage have been exported as crisp standalone assets (`1600x1200 px` for horizontal images, `1400x1400 px` for square images, and `1600x2142 px` for portrait cards) in `images/export/` and placed in a dedicated 3-column grid on the canvas for easy selection and download (**Download `Shift+D`** or **Export `Cmd/Ctrl+Shift+E`**).

## 1. Brand & Header / Footer
| Canvas Image Title | Export File | Dimensions | Homepage Placement |
| :--- | :--- | :--- | :--- |
| `Lumi Studio Logo` | `images/export/lumi-studio-logo.jpg` | `1400x1400` | Header brand mark, hero bridge lockup, and footer mark |
| `Lumi Studio Favicon` | `images/export/lumi-studio-favicon.png` | `1400x1400` | Browser tab favicon (`<link rel="icon">`) |

## 2. Hero 4-Quadrant Stage (`#top`)
| Canvas Image Title | Export File | Dimensions | Homepage Placement |
| :--- | :--- | :--- | :--- |
| `Hero Stretching Session` | `images/export/hero-stretching-session.jpg` | `1600x1200` | Hero Top-Left quadrant (`#hero-blob-1`) |
| `Hero Yoga Balance` | `images/export/hero-yoga-balance.jpg` | `1600x1200` | Hero Top-Right quadrant (`#hero-blob-2`) |
| `Hero Resistance & Dumbbell Training` | `images/export/hero-community-tea.jpg` | `1600x1200` | Hero Bottom-Left quadrant (`#hero-blob-3`) |
| `Hero Aerobics Energy` | `images/export/hero-aerobics-energy.jpg` | `1600x1200` | Hero Bottom-Right quadrant (`#hero-blob-4`) |

## 3. Courses 2D Illustrations (`#khoa-hoc`)
| Canvas Image Title | Export File | Dimensions | Homepage Placement |
| :--- | :--- | :--- | :--- |
| `Course Yoga Illustration` | `images/export/course-yoga-illustration.jpg` | `1400x1400` | Tab 1 — *Yoga Nhẹ Nhàng* (`#course-blob-3`) |
| `Course Aerobics Illustration` | `images/export/course-aerobics-illustration.jpg` | `1400x1400` | Tab 2 — *Aerobics & Fitness* (`#course-blob-5`) |
| `Course Stretching Illustration` | `images/export/course-stretching-illustration.jpg` | `1400x1400` | Tab 3 — *Stretching Giãn Cơ* (`#course-blob-4`) |
| `Course Meditation Illustration` | `images/export/course-meditation-illustration.jpg` | `1400x1400` | Tab 4 — *Thiền Thở Sâu* (`#course-blob-3`) |

## 4. Three Studio Rooms (`#ba-phong`)
| Canvas Image Title | Export File | Dimensions | Homepage Placement |
| :--- | :--- | :--- | :--- |
| `Studio Room May (Yoga)` | `images/export/studio-room-may-yoga.jpg` | `1600x1200` | Column 1 — *Phòng Mây (40m²)* |
| `Studio Room Tinh (Meditation)` | `images/export/studio-room-tinh-meditation.jpg` | `1600x1200` | Column 2 — *Phòng Tĩnh (32m²)* |
| `Studio Room Nang (Aerobics)` | `images/export/studio-room-nang-aerobics.jpg` | `1600x1200` | Column 3 — *Phòng Nắng (55m²)* |

## 5. Instructors (`#giao-vien`)
| Canvas Image Title | Export File | Dimensions | Homepage Placement |
| :--- | :--- | :--- | :--- |
| `Instructor Minh Thu Portrait` | `images/export/instructor-minh-thu-portrait.jpg` | `1400x1400` | Left 4-corner blob portrait — *Minh Thư* |
| `Instructor Bao Ngoc Coaching` | `images/export/instructor-bao-ngoc-coaching.jpg` | `1400x1400` | Right 4-corner blob portrait — *Bảo Ngọc* |

## 6. Visit & Trial Booking (`#dat-lich`)
| Canvas Image Title | Export File | Dimensions | Homepage Placement |
| :--- | :--- | :--- | :--- |
| `Studio Exterior Storefront` | `images/export/studio-exterior-storefront.jpg` | `1600x2143` | Column 1 — *Lumi storefront with header-matched sign* |
| `Studio Directions Map` | `images/export/studio-directions-map.jpg` | `1600x2143` | Column 2 — *2D Google-style directional map (Phan Trung, Biên Hòa)* |

## How to Attach or Swap Images in HTML
1. From `screens/homepage/Homepage.html`, reference any exported image using a relative path such as `../../images/export/<filename>.jpg`.
2. Keep `object-cover` on framed containers (blobs, diagonal room stages, and storefront cards) and `object-top` on instructor portraits so faces remain framed cleanly across desktop and mobile viewports.
