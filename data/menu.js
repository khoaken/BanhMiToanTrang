/**
 * Dữ liệu thực đơn chính thức của Bánh Mì Toàn Trang.
 * Nguồn: thư mục Menu/ (MenuTong.jpg và ảnh từng món).
 * Để cập nhật tên món, giá bán hoặc hình ảnh, chỉ cần chỉnh sửa file này.
 */

export const MENU_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'truyen-thong', label: 'Bánh mì truyền thống' },
  { id: 'dac-biet', label: 'Tạo hình & Đặc biệt' },
  { id: 'an-vat', label: 'Bánh sấy ăn vặt' },
];

export const MENU_POSTER = {
  src: './Menu/MenuTong.jpg',
  alt: 'Bảng thực đơn tổng hợp Bánh Mì Toàn Trang',
  caption: 'Bảng thực đơn chính thức — Bánh Mì Toàn Trang',
};

export const MENU_ITEMS = [
  {
    id: 'banh-mi-thuong',
    name: 'Bánh Mì Thường',
    price: 2500,
    unit: 'ổ',
    category: 'truyen-thong',
    image: './Menu/BanhMiThuong.jpg',
    cropPosition: '50% 66%',
    tag: 'Bán chạy',
    note: 'Ổ truyền thống vỏ giòn mỏng, ruột xốp nhẹ.',
  },
  {
    id: 'banh-mi-dac-ruot',
    name: 'Bánh Mì Đặc Ruột',
    price: 3000,
    unit: 'ổ',
    category: 'truyen-thong',
    image: './Menu/BanhMiDacRuot.jpg',
    cropPosition: '50% 62%',
    tag: 'Truyền thống',
    note: 'Ruột dày mềm, thơm bùi, chắc tay khi ăn kèm.',
  },
  {
    id: 'banh-mi-dai',
    name: 'Bánh Mì Đại',
    price: 5000,
    unit: 'ổ',
    category: 'truyen-thong',
    image: './Menu/BanhMiDai.jpg',
    cropPosition: '50% 62%',
    tag: 'Ổ lớn',
    note: 'Ổ cỡ đại phủ mè rang, phù hợp chia sẻ gia đình.',
  },
  {
    id: 'banh-mi-coc',
    name: 'Bánh Mì Cóc',
    price: 2000,
    unit: 'ổ',
    category: 'truyen-thong',
    image: './Menu/BanhMiCoc.jpg',
    cropPosition: '50% 62%',
    tag: 'Nhỏ gọn',
    note: 'Ổ nhỏ xinh, vừa miệng cho bữa xế hoặc trẻ nhỏ.',
  },
  {
    id: 'banh-mi-que',
    name: 'Bánh Mì Que',
    price: 2000,
    unit: 'ổ',
    category: 'dac-biet',
    image: './Menu/BanhMiQue.jpg',
    cropPosition: '50% 64%',
    tag: 'Classic & Big Size',
    note: 'Có hai lựa chọn Classic và Big Size, giòn rụm dọc thân bánh.',
  },
  {
    id: 'banh-mi-hoa-hong',
    name: 'Bánh Mì Hoa Hồng',
    price: 2000,
    unit: 'ổ',
    category: 'dac-biet',
    image: './Menu/BanhMiHoaHong.jpg',
    cropPosition: '50% 80%',
    tag: 'Tạo hình',
    note: 'Ổ tròn nhỏ tạo khía cánh hoa, rắc mè nhẹ thơm bùi.',
  },
  {
    id: 'banh-mi-cua',
    name: 'Bánh Mì Cua',
    price: 3500,
    unit: 'ổ',
    category: 'dac-biet',
    image: './Menu/BanhMiCua.jpg',
    cropPosition: '50% 68%',
    tag: 'Đặc trưng',
    note: 'Tạo hình chú cua ngộ nghĩnh, vỏ vàng đều đẹp mắt.',
  },
  {
    id: 'banh-mi-khay',
    name: 'Bánh Mì Khay',
    price: 10000,
    unit: 'khay',
    category: 'dac-biet',
    image: './Menu/BanhMiKhay.jpg',
    cropPosition: '50% 72%',
    tag: 'Gia đình',
    note: 'Bánh nướng nguyên khay tròn, dễ xé tay thưởng thức cùng nhau.',
  },
  {
    id: 'banh-mi-say-bo-duong',
    name: 'Bánh Mì Sấy Bơ Đường (Gói)',
    shortName: 'BM Sấy Bơ Đường [Gói]',
    price: 10000,
    unit: 'gói',
    category: 'an-vat',
    image: './Menu/BanhMiSayBoDuong.jpg',
    cropPosition: '50% 78%',
    tag: 'Đóng gói',
    note: 'Lát bánh mì sấy giòn phủ bơ đường thơm ngọt, tiện mang theo.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    figure: 'Hình 01',
    title: 'Bánh Mì Khay Nướng Nguyên Mẻ',
    subtitle: 'Vỏ vàng ruộm, từng múi bánh tách nhẹ thơm mùi bơ bột.',
    image: './Menu/BanhMiKhay.jpg',
    cropPosition: '50% 72%',
    span: 'featured',
  },
  {
    id: 'gal-2',
    figure: 'Hình 02',
    title: 'Bánh Mì Cua Tạo Hình Thủ Công',
    subtitle: 'Nét vui mắt quen thuộc của tiệm bánh mì truyền thống.',
    image: './Menu/BanhMiCua.jpg',
    cropPosition: '50% 78%',
    span: 'tall',
  },
  {
    id: 'gal-3',
    figure: 'Hình 03',
    title: 'Mẻ Bánh Mì Hoa Hồng Vừa Ra Lò',
    subtitle: 'Xếp đầy khay gỗ, rắc mè rang nhẹ.',
    image: './Menu/BanhMiHoaHong.jpg',
    cropPosition: '50% 78%',
    span: 'standard',
  },
  {
    id: 'gal-4',
    figure: 'Hình 04',
    title: 'Bánh Mì Sấy Bơ Đường Giòn Tan',
    subtitle: 'Thơm béo vị bơ, ngọt thanh dễ ăn mọi lúc.',
    image: './Menu/BanhMiSayBoDuong.jpg',
    cropPosition: '50% 78%',
    span: 'wide',
  },
  {
    id: 'gal-5',
    figure: 'Hình 05',
    title: 'Bánh Mì Que — Classic & Big Size',
    subtitle: 'Dáng thon dài, nướng giòn đều từ đầu tới đuôi.',
    image: './Menu/BanhMiQue.jpg',
    cropPosition: '50% 68%',
    span: 'featured',
  },
  {
    id: 'gal-6',
    figure: 'Hình 06',
    title: 'Bánh Mì Đại Phủ Mè',
    subtitle: 'Ổ lớn vàng óng, vết rạch nở bung chuẩn lò truyền thống.',
    image: './Menu/BanhMiDai.jpg',
    cropPosition: '50% 66%',
    span: 'tall',
  },
];

export function formatVnd(amount) {
  return `${amount.toLocaleString('vi-VN')} VND`;
}
