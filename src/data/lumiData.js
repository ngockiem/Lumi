export const siteInfo = {
  brandName: 'Lumi',
  tagline: 'yoga · aerobics · fitness',
  footerTagline: '· yoga - aerobics - fitness',
  title: 'Lumi — Yoga · Aerobics · Fitness dành cho nữ',
  description:
    'Lumi là studio tập luyện dành riêng cho nữ với các lớp Yoga, Aerobics & Fitness, Stretching và Thiền thở sâu tại Biên Hòa.',
  logo: {
    src: '/imgs/lumi_studio_logo.webp',
    alt: 'Logo Lumi',
    width: 1400,
    height: 1400,
  },
  demoNotice: {
    logoSrc: '/NK.svg',
    logoAlt: 'NK làm web',
    prefix: 'Đây là trang web mẫu — nội dung không có thực và là sản phẩm của',
    brand: 'NK làm web',
    suffix: '.',
  },
  contact: {
    address: '128 Đường Phan Trung, P. Tam Hiệp, TP. Biên Hòa',
    oldAddress: '128 Đường Phan Trung, P. Tân Mai, TP. Biên Hòa',
    hotline: '0908 425 xxx',
    facebookUrl: 'https://facebook.com/nklamweb',
    facebookLabel: 'fb.com/nklamweb',
    mapsUrl: 'https://maps.google.com/?q=128+Phan+Trung,+Tan+Mai,+Bien+Hoa',
  },
  copyright: '© 2026 Lumi Boutique Studio · Dành riêng cho phái nữ · Trang demo bởi NK Web',
};

export const navLinks = [
  { id: 'khoa-hoc', href: '#khoa-hoc', label: 'Khóa học', decoType: 'khoa-hoc' },
  { id: 'ba-phong', href: '#ba-phong', label: 'Phòng tập', decoType: 'ba-phong' },
  { id: 'giao-vien', href: '#giao-vien', label: 'Giáo viên', decoType: 'giao-vien' },
  { id: 'cam-nhan', href: '#cam-nhan', label: 'Học viên', decoType: 'cam-nhan' },
  { id: 'dat-lich', href: '#dat-lich', label: 'Ghé Lumi', decoType: 'dat-lich' },
];

export const heroRotatorLines = [
  {
    text: 'Dành riêng cho nữ',
    colorClass: 'text-secondary font-semibold',
  },
  {
    text: 'Riêng tư, yên tĩnh',
    colorClass: 'text-primary',
  },
  {
    text: 'Đa dạng, phù hợp',
    colorClass: 'text-primary-container',
  },
];

export const heroDesktopQuadrants = [
  {
    id: 'quad-stretching',
    src: '/imgs/hero_stretching_session.webp',
    alt: 'Hai học viên tập giãn cơ với dây và gạch yoga trong phòng tập Lumi',
    width: 1600,
    height: 1200,
    clipClass: 'hero-poly-1',
    wrapClass: 'bg-secondary-container/25 flex items-start justify-start',
    imgClass: 'w-3/5 h-3/5 object-cover object-[40%_48%]',
  },
  {
    id: 'quad-yoga',
    src: '/imgs/hero_yoga_balance.webp',
    alt: 'Hai học viên tập Yoga thăng bằng và vặn xoắn cùng gạch hỗ trợ tại Lumi',
    width: 1600,
    height: 1200,
    clipClass: 'hero-poly-2',
    wrapClass: 'bg-surface-variant/75 flex items-start justify-end',
    imgClass: 'w-3/5 h-3/5 object-cover object-[68%_55%]',
  },
  {
    id: 'quad-resistance',
    src: '/imgs/hero_resistance_dumbbell_training.webp',
    alt: 'Học viên tập tạ tay và dây kháng lực trước gương phòng tập Lumi',
    width: 1600,
    height: 1200,
    clipClass: 'hero-poly-3',
    wrapClass: 'bg-surface-container flex items-end justify-start',
    imgClass: 'w-3/5 h-3/5 object-cover object-[44%_55%]',
  },
  {
    id: 'quad-aerobics',
    src: '/imgs/hero_aerobics_energy.webp',
    alt: 'Lớp Aerobics sôi động kết hợp tạ nhẹ trong phòng gương Lumi',
    width: 1600,
    height: 1200,
    clipClass: 'hero-poly-4',
    wrapClass: 'bg-primary-container/15 flex items-end justify-end',
    imgClass: 'w-3/5 h-3/5 object-cover object-[70%_55%]',
  },
];

export const heroMobilePanels = [
  {
    id: 'mobile-top',
    src: '/imgs/hero_yoga_balance.webp',
    alt: 'Tập Yoga thăng bằng và vặn xoắn cùng gạch hỗ trợ tại Lumi',
    width: 1600,
    height: 1200,
    clipClass: 'mobile-hero-poly-1',
    wrapClass: 'bg-surface-variant/75 flex items-start justify-center',
    imgClass: 'w-full h-[56%] object-cover object-[58%_50%]',
  },
  {
    id: 'mobile-bottom',
    src: '/imgs/hero_aerobics_energy.webp',
    alt: 'Lớp Aerobics sôi động kết hợp tạ nhẹ trong phòng gương Lumi',
    width: 1600,
    height: 1200,
    clipClass: 'mobile-hero-poly-2',
    wrapClass: 'bg-primary-container/15 flex items-end justify-center',
    imgClass: 'w-full h-[56%] object-cover object-[62%_52%]',
  },
];

export const courses = [
  {
    key: 'yoga',
    tabLabel: 'Yoga Nhẹ Nhàng',
    selectLabel: 'Yoga Nhẹ Nhàng (Phòng Mây)',
    img: '/imgs/course_yoga_illustration.webp',
    alt: 'Minh họa khóa học Yoga Nhẹ Nhàng tại Lumi',
    width: 1400,
    height: 1400,
    clipClass: 'course-blob-clip-3',
    rimPath: 'M 49,3 C 68,3 94,44 96,68 C 98,90 72,98 48,97 C 24,96 2,88 4,66 C 6,42 30,3 49,3 Z',
    pace: '60 phút · Nhịp chậm rãi',
    room: 'Phòng 01 · Tối đa 8 nữ',
    title: 'Yoga Flow & Cân Bằng Cột Sống',
    desc: 'Kết hợp hơi thở chậm rãi giúp giải tỏa mỏi vai gáy, kéo giãn lưng êm ái và ngủ sâu hơn mỗi tối.',
    teacher: 'Minh Thư',
    schedule: 'Thứ 2 · 4 · 6 (06:30 & 18:15)',
    price: 'Gói 8 buổi / tháng · 790.000đ',
  },
  {
    key: 'aerobic',
    tabLabel: 'Aerobics & Fitness',
    selectLabel: 'Aerobics & Fitness (Phòng Nắng)',
    img: '/imgs/course_aerobics_illustration.webp',
    alt: 'Minh họa khóa học Aerobics & Fitness tại Lumi',
    width: 1400,
    height: 1400,
    clipClass: 'course-blob-clip-5',
    rimPath: 'M 50,3 C 66,2 92,22 96,38 C 99,54 88,84 74,94 C 60,102 38,98 24,92 C 10,86 2,58 5,40 C 8,22 34,4 50,3 Z',
    pace: '45 phút · Nhịp sôi động',
    room: 'Phòng 03 · Tối đa 10 nữ',
    title: 'Aerobics Nhịp Điệu & Fitness Săn Chắc',
    desc: 'Âm nhạc tươi vui, cardio vừa sức kết hợp tạ tay nhỏ giúp đốt năng lượng và thon gọn vòng eo.',
    teacher: 'Bảo Ngọc',
    schedule: 'Thứ 3 · 5 · 7 (17:45 & 19:00)',
    price: 'Gói 8 buổi / tháng · 750.000đ',
  },
  {
    key: 'stretching',
    tabLabel: 'Stretching Giãn Cơ',
    selectLabel: 'Stretching Giãn Cơ (Phòng Mây)',
    img: '/imgs/course_stretching_illustration.webp',
    alt: 'Minh họa khóa học Stretching Giãn Cơ tại Lumi',
    width: 1400,
    height: 1400,
    clipClass: 'course-blob-clip-4',
    rimPath: 'M 36,4 C 58,1 88,8 95,32 C 101,56 94,86 72,95 C 50,102 18,94 7,72 C -2,50 14,7 36,4 Z',
    pace: '50 phút · Kéo giãn êm ái',
    room: 'Phòng 01 · Tối đa 8 nữ',
    title: 'Stretching Giãn Cơ & Mở Khớp',
    desc: 'Kéo giãn toàn thân cùng dây và gạch hỗ trợ, giúp giảm đau lưng văn phòng và tăng độ dẻo dai tự nhiên.',
    teacher: 'Minh Thư',
    schedule: 'Thứ 3 · 5 (18:15) & Thứ 7 (08:30)',
    price: 'Gói 6 buổi / tháng · 620.000đ',
  },
  {
    key: 'meditation',
    tabLabel: 'Thiền Thở Sâu',
    selectLabel: 'Thiền Thở Sâu (Phòng Tĩnh)',
    img: '/imgs/course_meditation_illustration.webp',
    alt: 'Minh họa khóa học Thiền Thở Sâu tại Lumi',
    width: 1400,
    height: 1400,
    clipClass: 'course-blob-clip-3',
    rimPath: 'M 49,3 C 68,3 94,44 96,68 C 98,90 72,98 48,97 C 24,96 2,88 4,66 C 6,42 30,3 49,3 Z',
    pace: '45 phút · Thư giãn sâu',
    room: 'Phòng 02 · Tối đa 6 nữ',
    title: 'Thiền Thở Sâu & An Tĩnh',
    desc: 'Không gian tĩnh lặng với ánh đèn ấm, thả lỏng tâm trí, điều hòa hơi thở và cân bằng giấc ngủ cuối tuần.',
    teacher: 'Minh Thư',
    schedule: 'Chủ Nhật (09:00 & 19:00)',
    price: 'Gói 4 buổi / tháng · 480.000đ',
  },
];

export const studioRooms = [
  {
    id: 'phong-may',
    meta: 'Phòng 01 · 40m² · Sàn gỗ · Máy lạnh',
    title: 'Phòng Mây — Yoga',
    description:
      'Phòng kín máy lạnh dịu êm, sàn gỗ ấm áp với tối đa 8 thảm tập gọn gàng và tinh dầu khuynh diệp.',
    src: '/imgs/studio_room_may_yoga.webp',
    alt: 'Phòng Mây — Yoga sàn gỗ, máy lạnh, cửa kính thoáng sáng',
    width: 1600,
    height: 1200,
    accentClass: 'text-primary',
    polyClass: 'room-poly-1',
    imgPlacementClass: 'room-img-1',
  },
  {
    id: 'phong-tinh',
    meta: 'Phòng 02 · 32m² · Yên tĩnh · Máy lạnh',
    title: 'Phòng Tĩnh — Thiền',
    description:
      'Phòng kín gọn gàng, ánh đèn ấm dịu mắt, thảm tập và đệm ngồi êm giúp bạn thả lỏng trọn vẹn.',
    src: '/imgs/studio_room_tinh_meditation.webp',
    alt: 'Phòng Tĩnh — Thiền sàn gỗ gọn gàng, đệm ngồi êm và máy lạnh',
    width: 1600,
    height: 1200,
    accentClass: 'text-secondary',
    polyClass: 'room-poly-2',
    imgPlacementClass: 'room-img-2',
  },
  {
    id: 'phong-nang',
    meta: 'Phòng 03 · 55m² · Gương rộng · Máy lạnh',
    title: 'Phòng Nắng — Aerobics',
    description:
      'Sàn gỗ hiện đại, gương lớn tràn viền, đầy đủ tạ tay nhỏ và dây kháng lực cho buổi tập năng động.',
    src: '/imgs/studio_room_nang_aerobics.webp',
    alt: 'Phòng Nắng — Aerobics sàn gỗ, gương lớn và máy lạnh',
    width: 1600,
    height: 1200,
    accentClass: 'text-primary',
    polyClass: 'room-poly-3',
    imgPlacementClass: 'room-img-3',
  },
];

export const instructors = [
  {
    id: 'minh-thu',
    name: 'Minh Thư',
    quote:
      '“Mình luôn muốn mỗi buổi tập là lúc bạn được lắng nghe cơ thể mình—chậm lại một chút, thở sâu hơn và bước ra với bờ vai thật nhẹ.”',
    certificate: 'Chứng chỉ HLV Yoga & Giãn cơ 200h',
    certColorClass: 'text-primary/80',
    src: '/imgs/instructor_minh_thu_portrait.webp',
    alt: 'Minh Thư — Huấn luyện viên đa môn có bằng cấp tại Lumi',
    width: 1400,
    height: 1400,
    clipClass: 'teacher-blob-clip-1',
    puddleBgClass: 'bg-primary-container/25 animate-puddle-a',
  },
  {
    id: 'bao-ngoc',
    name: 'Bảo Ngọc',
    quote:
      '“Không cần dẻo hay khỏe sẵn mới bắt đầu. Chỉ cần bạn bước lên thảm, mình sẽ đi cùng bạn từng nhịp thở và từng động tác vừa sức nhất.”',
    certificate: 'Chứng nhận HLV Thể dục Nhịp điệu & Fitness',
    certColorClass: 'text-secondary',
    src: '/imgs/instructor_bao_ngoc_coaching.webp',
    alt: 'Bảo Ngọc — Huấn luyện viên đa môn hướng dẫn học viên tại Lumi',
    width: 1400,
    height: 1400,
    clipClass: 'teacher-blob-clip-2',
    puddleBgClass: 'bg-secondary-container/30 animate-puddle-b',
  },
];

export const testimonials = [
  {
    id: 'story-1',
    quote:
      '“Mình ngại phòng gym đông người nên rất thích Lumi. Lớp chỉ có 7–8 bạn nữ, cô Thư nhớ cả chỗ mình hay mỏi cổ để nhắc chỉnh tư thế.”',
    author: 'Chị Thanh Hà',
    meta: '31 tuổi · Lớp Yoga tối',
    authorClass: 'text-primary',
  },
  {
    id: 'story-2',
    quote:
      '“Tập Aerobics với cô Bảo Ngọc vui lắm, hết giờ làm mệt mà vào phòng Nắng nhảy 45 phút là người nhẹ tênh, ngủ ngon hẳn.”',
    author: 'Bạn Khánh Linh',
    meta: '25 tuổi · Lớp Aerobics',
    authorClass: 'text-secondary',
  },
  {
    id: 'story-3',
    quote:
      '“Phòng Tĩnh tách riêng hẳn tiếng nhạc bên ngoài nên rất dễ thả lỏng. Mình tập giãn cơ 1 tháng là đỡ hẳn đau lưng khi ngồi văn phòng.”',
    author: 'Chị Minh Châu',
    meta: '34 tuổi · Stretching & Thiền',
    authorClass: 'text-primary',
  },
  {
    id: 'story-4',
    quote:
      '“Mình chưa tập Yoga bao giờ nhưng cô Ngọc hướng dẫn chậm rãi, không ép uốn dẻo quá sức nên buổi nào cũng thấy thoải mái.”',
    author: 'Bạn Thảo Vy',
    meta: '27 tuổi · Yoga Nhẹ Nhàng',
    authorClass: 'text-secondary',
  },
  {
    id: 'story-5',
    quote:
      '“Không gian sạch sẽ, máy lạnh dịu êm, lại toàn chị em nữ với nhau nên đi tập buổi sáng rất tự nhiên và vui vẻ.”',
    author: 'Cô Thu Hương',
    meta: '46 tuổi · Yoga buổi sáng',
    authorClass: 'text-primary',
  },
  {
    id: 'story-6',
    quote:
      '“Mình chọn gói 8 buổi/tháng gần nhà ở Tân Mai, giờ giấc linh hoạt nên bận việc vẫn đổi ca tập tối cùng các chị em được.”',
    author: 'Chị Ngọc Lan',
    meta: '36 tuổi · Aerobics & Fitness',
    authorClass: 'text-secondary',
  },
  {
    id: 'story-7',
    quote:
      '“Tập thử một buổi xong đăng ký luôn vì thích cách hai cô giáo để ý từng học viên, không khí ấm áp như một nhóm bạn.”',
    author: 'Bạn Bảo Trâm',
    meta: '24 tuổi · Lớp Yoga tối',
    authorClass: 'text-primary',
  },
];

export const visitImages = {
  storefront: {
    src: '/imgs/studio_exterior_storefront.webp',
    alt: 'Mặt tiền phòng tập Lumi với logo và dòng Yoga Aerobics Fitness tại Biên Hòa',
    width: 1600,
    height: 2143,
  },
  map: {
    src: '/imgs/studio_directions_map.webp',
    alt: 'Bản đồ 2D chỉ đường từ Chợ Tân Hiệp và vòng xoay Đồng Khởi - Phan Trung qua Cafe Mộc vào Lumi',
    width: 1600,
    height: 2143,
  },
};

export const experienceOptions = [
  { value: 'Mới tập lần đầu', label: 'Mới tập lần đầu' },
  { value: 'Đã từng tập trước đây', label: 'Đã từng tập trước đây' },
  { value: 'Đang tập đều hàng tuần', label: 'Đang tập đều hàng tuần' },
];

/*
 * Static export + GitHub Pages subpath: next/image with `unoptimized: true`
 * doesn't prepend `basePath` to local image paths, so do it manually here.
 * Khi build với NEXT_PUBLIC_BASE_PATH=/Lumi, mọi ảnh sẽ trỏ tới /Lumi/imgs/...
 */
const assetPrefix = process.env.NEXT_PUBLIC_BASE_PATH || '';

if (assetPrefix) {
  const prefix = (path) => `${assetPrefix}${path}`;

  siteInfo.logo.src = prefix(siteInfo.logo.src);
  siteInfo.demoNotice.logoSrc = prefix(siteInfo.demoNotice.logoSrc);
  heroDesktopQuadrants.forEach((item) => {
    item.src = prefix(item.src);
  });
  heroMobilePanels.forEach((item) => {
    item.src = prefix(item.src);
  });
  courses.forEach((item) => {
    item.img = prefix(item.img);
  });
  studioRooms.forEach((item) => {
    item.src = prefix(item.src);
  });
  instructors.forEach((item) => {
    item.src = prefix(item.src);
  });
  visitImages.storefront.src = prefix(visitImages.storefront.src);
  visitImages.map.src = prefix(visitImages.map.src);
}
