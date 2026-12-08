import { FallbackImageKind, Product } from '../types';

type RawQLRow = [
  sku: string,
  name: string,
  categoryId: string,
  brand: string,
  price: number,
  stock: 'Còn hàng' | 'Hết hàng',
  origin: string,
  imgFile: string,
  specSummary: string,
];

const QL_IMG_BASE = 'https://vanhaitech86-lab.github.io/quangloi-ecommerce/img/products/';

function fallbackForCategory(catId: string): FallbackImageKind {
  switch (catId) {
    case 'man-hinh':
      return 'monitor';
    case 'vat-tu-may-in':
    case 'vat-tu-may-photo':
      return 'component';
    default:
      return 'printer';
  }
}

const RAW_QL_PRODUCTS: RawQLRow[] = [
  // ==================== MAY PHOTOCOPY (92) + KHAC (1 -> may-photocopy) ====================
  ['QL002', 'Máy photocopy Canon iR ADV DX6855i', 'may-photocopy', 'Canon', 0, 'Còn hàng', 'Thái Lan', 'QL002-a54566.jpg', 'A3 ADVANCE DX, màn hình cảm ứng 10.1", bảo mật nâng cao'],
  ['QL003', 'Máy photocopy Canon iR 2425', 'may-photocopy', 'Canon', 0, 'Còn hàng', 'Hàn Quốc', 'QL003-3518eb.png', 'Copier đen trắng A3, 25 trang/phút, Copy + In + Scan Màu + Wireless'],
  ['QL004', 'Máy photocopy Canon iR2925i', 'may-photocopy', 'Canon', 0, 'Còn hàng', 'Thái Lan', 'QL004-ae0e79.jpg', 'Copy, In, Scan, tốc độ sao chụp 25 trang A4/phút'],
  ['QL005', 'Máy Photocopy Canon IR-ADV DX 6755i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Trung Quốc', 'QL005-4bdf1f.png', 'A3 đơn sắc, tốc độ in lên đến 55 trang/phút'],
  ['QL006', 'Máy photocopy Canon iR2545W kèm DADF-AA1', 'may-photocopy', 'Canon', 78000000, 'Hết hàng', 'Thái Lan', 'QL006-d368ae.jpg', 'Copy, In mạng, Scan màu, Duplex, DADF'],
  ['QL031', 'Máy photocopy Fujifilm Apeos 2560', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL031-8780a9.jpg', 'Trắng đen, In, Copy, Scan, DADF, Duplex, 25 trang/phút A4'],
  ['QL032', 'Máy photocopy Fujifilm Apeos 2561', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL032-8ea5db.jpg', 'A3 đa năng, Copy, In mạng, Scan màu, 25 trang/phút'],
  ['QL045', 'Máy Photocopy Ricoh Aficio MP 7502', 'may-photocopy', 'Ricoh', 60000000, 'Còn hàng', 'USA/Japan/Canada', 'QL045-f8847f.jpg', 'Máy công nghiệp tốc độ cao, in 2 mặt chuẩn'],
  ['QL046', 'Máy Photocopy Ricoh Aficio MP 7001', 'may-photocopy', 'Ricoh', 48000000, 'Còn hàng', 'USA/Japan/EU', 'QL046-a5501c.jpg', 'Máy công nghiệp tốc độ cao, Copy/In/Scan'],
  ['QL047', 'Máy Photocopy Ricoh Aficio MP 5002', 'may-photocopy', 'Ricoh', 35000000, 'Hết hàng', 'USA/Japan/Canada', 'QL047-3ea30b.jpg', 'A3 đa chức năng, tốc độ 50 trang/phút'],
  ['QL048', 'Máy Photocopy Ricoh Aficio MP 4002', 'may-photocopy', 'Ricoh', 32000000, 'Hết hàng', 'USA/Japan/Canada', 'QL048-03bfc3.jpg', 'A3 đa chức năng, quét & phân phối tài liệu'],
  ['QL049', 'Máy Photocopy Ricoh Aficio MP 3353', 'may-photocopy', 'Ricoh', 0, 'Hết hàng', 'USA/Japan/Canada', 'QL049-0681cc.jpg', 'Màn hình cảm ứng LCD 9"'],
  ['QL050', 'Máy Photocopy Ricoh Aficio MP 4054', 'may-photocopy', 'Ricoh', 28500000, 'Còn hàng', 'USA/Japan/Canada', 'QL050-84e851.jpg', 'Thế hệ mới Ricoh, màn hình cảm ứng 9"'],
  ['QL051', 'Máy Photocopy Xerox Workcentre 5330', 'may-photocopy', 'Xerox', 22000000, 'Hết hàng', 'USA/Japan/Canada', 'QL051-4600ad.png', 'Nhập khẩu nguyên chiếc, mới 95%, chống kẹt giấy'],
  ['QL052', 'Máy photocopy Ricoh Aficio MP 3054', 'may-photocopy', 'Ricoh', 28000000, 'Còn hàng', 'USA/Japan/Canada', 'QL052-4c4d08.jpg', 'Trắng đen A3 đa chức năng, kết nối đám mây'],
  ['QL125', 'Máy photocopy Fujifilm Apeos 3061', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL125-3cb9db.jpg', 'A3 đen trắng, 30 trang/phút, 1200x2400 dpi, RAM 4GB'],
  ['QL126', 'Máy photocopy Fujifilm Apeos 3560', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL126-02c851.jpg', 'Trắng đen, In, Copy, Scan, DADF, Duplex, 35 trang/phút A4'],
  ['QL127', 'Máy photocopy Sharp MX-M4070 + MXDE25N', 'may-photocopy', 'Sharp', 98000000, 'Còn hàng', '', 'QL127-1e64b2.jpg', 'Copy/In mạng 40 bản/phút A4'],
  ['QL128', 'Máy photocopy Konica Minolta bizhub 458E', 'may-photocopy', 'Konica Minolta', 115000000, 'Còn hàng', '', 'QL128-da2785.jpg', 'Copy, In mạng, Scan màu, màn hình cảm ứng màu 9"'],
  ['QL129', 'Máy photocopy Canon imageRUNNER ADVANCE 4545i III kèm DADF AV1', 'may-photocopy', 'Canon', 120000000, 'Còn hàng', 'Thái Lan', 'QL129-d9edc8.jpg', 'In, Copy, Scan, Gửi dữ liệu, Lưu trữ, Fax (tùy chọn)'],
  ['QL131', 'Máy photocopy Sharp AR-M460N', 'may-photocopy', 'Sharp', 105000000, 'Còn hàng', 'Trung Quốc', 'QL131-1bf088.jpg', 'Copy/In mạng 46 bản/phút A4'],
  ['QL132', 'Máy photocopy Canon imageRUNNER ADVANCE 4551i kèm DADF AV1', 'may-photocopy', 'Canon', 190000000, 'Còn hàng', 'Thái Lan', 'QL132-0afdc1.jpg', 'Tốc độ in/copy 51 trang/phút A4, 25 trang/phút A3'],
  ['QL133', 'Máy photocopy màu Canon C3930i', 'may-photocopy', 'Canon', 0, 'Còn hàng', '', 'QL133-0aa5f2.png', 'Máy photocopy màu iR-ADV DX C3900i series'],
  ['QL134', 'Máy photocopy Fujifilm Apeos 3561', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL134-ecd80e.jpg', 'A3 đen trắng thế hệ mới, tốc độ 35 trang/phút'],
  ['QL135', 'Máy Konica Bizhub 558e kèm DF', 'may-photocopy', 'Konica Minolta', 135000000, 'Còn hàng', '', 'QL135-1585b4.jpg', 'Copy, In mạng, Quét mạng màu, màn hình 9"'],
  ['QL136', 'Máy photocopy Sharp MX-M315NV', 'may-photocopy', 'Sharp', 92000000, 'Còn hàng', 'Trung Quốc', 'QL136-9a305e.jpg', 'Copy, In mạng, Scan màu, DADF, Duplex, 31 trang/phút A4, RAM 2GB'],
  ['QL137', 'Máy photocopy Canon imageRUNNER ADVANCE 6565i III', 'may-photocopy', 'Canon', 290000000, 'Hết hàng', 'Thái Lan', 'QL137-219d28.jpg', 'Công suất lớn, màn hình cảm ứng lớn trực quan'],
  ['QL138', 'Máy Photocopy Canon IR-ADV DX 6765i', 'may-photocopy', 'Canon', 0, 'Còn hàng', 'Trung Quốc', 'QL138-c03e7f.png', 'A3 đơn sắc, tốc độ in lên đến 65 trang/phút'],
  ['QL139', 'Máy photocopy màu Fujifilm Apeos C2061', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', '', 'QL139-313882.jpg', 'Máy photocopy màu đa năng dòng Apeos mới'],
  ['QL140', 'Máy photocopy Konica Bizhub 658e', 'may-photocopy', 'Konica Minolta', 184000000, 'Còn hàng', '', 'QL140-64d87f.jpg', 'Copy, In mạng, Quét mạng màu, màn hình 9"'],
  ['QL141', 'Máy photocopy Fuji Xerox DocuCentre S2320 CPS', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Trung Quốc', 'QL141-264852.jpg', 'A3 nhỏ gọn, Copy, In, Scan màu, Duplex, DADF'],
  ['QL142', 'Konica Minolta Bizhub 225i', 'may-photocopy', 'Konica Minolta', 29000000, 'Còn hàng', '', 'QL142-539dd8.jpg', 'A3 đen trắng, Copy/In 22 bản A4/phút, Quét màu'],
  ['QL143', 'Máy photocopy Sharp MX-M5070', 'may-photocopy', 'Sharp', 120000000, 'Còn hàng', '', 'QL143-3ee815.jpg', 'Copy/In mạng 50 bản/phút A4'],
  ['QL144', 'Máy photo Canon iR ADV 4535i III', 'may-photocopy', 'Canon', 102000000, 'Hết hàng', 'Thái Lan', 'QL144-b850c8.png', 'Copy, In mạng, Scan màu, Duplex, DADF, 35 trang/phút A4'],
  ['QL145', 'Máy photocopy Fujifilm Apeos 4570', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Trung Quốc', 'QL145-355ab8.jpg', 'Năng suất cao, hỗ trợ làm việc từ xa'],
  ['QL146', 'Máy Photocopy Canon imageFORCE 6155', 'may-photocopy', 'Canon', 0, 'Còn hàng', 'Thái Lan', 'QL146-6a0075.jpg', 'A3 đen trắng thế hệ mới, 55 trang/phút A4'],
  ['QL147', 'Máy photocopy màu Canon iR-ADV C3525i III', 'may-photocopy', 'Canon', 145000000, 'Hết hàng', 'Thái Lan', 'QL147-88f214.jpg', 'Copy, In mạng, Scan màu, Duplex, DADF'],
  ['QL148', 'Máy photocopy Canon iR2725i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL148-02f04d.png', 'A3 trắng đen (thay thế iR2625i), Copy, In mạng, Scan màu, Duplex, DADF'],
  ['QL149', 'Máy photocopy Canon IR-ADV DX 4745i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL149-d487a5.png', 'Trắng đen A3 đa chức năng, tốc độ in 45 trang/phút'],
  ['QL150', 'Máy photocopy Canon iR2735i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL150-7eb307.jpg', 'Màn hình cảm ứng 7"'],
  ['QL151', 'Máy photocopy màu Canon C3326i', 'may-photocopy', 'Canon', 0, 'Còn hàng', '', 'QL151-0c95db.jpg', 'Máy photocopy màu, bảng điều khiển cảm ứng 7"'],
  ['QL152', 'Máy Photocopy Canon IR-ADV DX 6780i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Trung Quốc', 'QL152-bbdf97.png', 'A3 đơn sắc, tốc độ in lên đến 80 trang/phút'],
  ['QL153', 'Máy photocopy Canon iR2625i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL153-159919.png', 'Trắng đen (thay thế iR 2525W), màn hình cảm ứng'],
  ['QL154', 'Máy photocopy Canon IR-ADV DX 4751i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL154-f5506a.png', 'Trắng đen A3, tốc độ in lên đến 51 trang/phút'],
  ['QL155', 'Máy photocopy Canon iR 2635i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL155-0c00ea.png', 'Màn hình điều khiển cảm ứng 7"'],
  ['QL156', 'Máy photocopy Canon iR2935i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL156-15f52f.jpg', 'Laser trắng đen A3, In/Copy/Scan/Send/Fax tùy chọn, cảm ứng 7"'],
  ['QL157', 'Máy photocopy Canon iR 2645i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL157-aae4b9.png', 'Copy, In, Quét màu, cảm ứng 7"'],
  ['QL158', 'Máy photocopy Canon iR2745i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL158-6f9b5d.jpg', 'Dung lượng mực lớn 30.000 trang'],
  ['QL159', 'Máy Photocopy Canon IR-ADV DX C3730i', 'may-photocopy', 'Canon', 0, 'Hết hàng', 'Thái Lan', 'QL159-b3d218.png', 'Máy photocopy màu, công nghệ màu V², bảo mật McAfee'],
  ['QL160', 'Konica Minolta Bizhub 205i', 'may-photocopy', 'Konica Minolta', 28500000, 'Còn hàng', '', 'QL160-e4e569.jpg', 'A3 đen trắng, Copy/In 20 bản A4/phút, Quét màu'],
  ['QL161', 'Máy photocopy Konica Minolta Bizhub 360i', 'may-photocopy', 'Konica Minolta', 55000000, 'Còn hàng', '', 'QL161-6667f7.jpg', 'Copy, In mạng, Quét mạng màu, khổ A3'],
  ['QL162', 'Máy Photocopy Konica Minolta Bizhub-300i', 'may-photocopy', 'Konica Minolta', 0, 'Còn hàng', 'Malaysia', 'QL162-e024aa.jpg', 'Copy, In, Scan, Fax, DADF 100 bản A6-A3, bảo mật vân tay/thẻ'],
  ['QL163', 'Máy photocopy Konica Minolta Bizhub 226', 'may-photocopy', 'Konica Minolta', 3200000, 'Còn hàng', '', 'QL163-7419f8.jpg', 'Copy + In + Scan màu, 22 trang/phút'],
  ['QL164', 'Máy photocopy Konica Minolta Bizhub 551i', 'may-photocopy', 'Konica Minolta', 0, 'Còn hàng', 'Trung Quốc', 'QL164-ed49cb.jpg', 'i-Series, tốc độ 55 trang/phút'],
  ['QL165', 'Máy photocopy Konica Minolta Bizhub 266', 'may-photocopy', 'Konica Minolta', 36000000, 'Còn hàng', '', 'QL165-d1d38b.jpg', 'Copy, In mạng, Scan màu, DADF, Duplex, 26 trang A4/phút'],
  ['QL166', 'Máy photocopy Konica Minolta Bizhub 306i (New)', 'may-photocopy', 'Konica Minolta', 48000000, 'Còn hàng', '', 'QL166-0f33b8.jpg', 'Copy/In/Quét mạng 30 bản A4/phút, tối đa A3'],
  ['QL167', 'Máy photocopy Konica Minolta Bizhub 308E', 'may-photocopy', 'Konica Minolta', 0, 'Còn hàng', 'Malaysia', 'QL167-736475.jpg', 'Copy + In mạng + Scan màu, màn hình 9"'],
  ['QL168', 'Máy photocopy Konica Minolta Bizhub 368E', 'may-photocopy', 'Konica Minolta', 0, 'Hết hàng', 'Malaysia', 'QL168-b97662.jpg', 'Copy, In mạng, Quét mạng màu, Duplex, màn hình 9"'],
  ['QL169', 'Máy photocopy màu Fujifilm Apeos C2561', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL169-4085c6.jpg', 'Copy/In màu/Scan mạng màu, DADF, Duplex, RAM 4GB'],
  ['QL170', 'Máy photocopy màu Fujifilm Apeos C3061', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL170-955c9c.jpg', 'Máy photocopy màu Apeos C3061, RAM 4GB'],
  ['QL171', 'Máy photocopy Ricoh IM 3000', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', 'Thái Lan', 'QL171-6c8a73.jpg', '30 bản/phút, A6-A3, 600x600 dpi'],
  ['QL172', 'Máy photocopy Ricoh IM 2500', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', 'Thái Lan', 'QL172-256833.jpg', '25 bản/phút, A6-A3, 600x600 dpi'],
  ['QL173', 'Máy photocopy Ricoh IM 4000', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', 'Thái Lan', 'QL173-2b3d49.jpg', '40 bản/phút, A6-A3, 600x600 dpi'],
  ['QL174', 'Máy photocopy Ricoh IM 5000', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', 'Thái Lan', 'QL174-ca4726.jpg', '50 bản/phút, A6-A3, 600x600 dpi'],
  ['QL175', 'Máy photocopy Ricoh IM 6000', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', 'Thái Lan', 'QL175-49c581.jpg', '60 bản/phút, A6-A3, 600x600 dpi'],
  ['QL176', 'Máy photocopy màu Ricoh IM C2010', 'may-photocopy', 'Ricoh', 120000000, 'Còn hàng', 'Thái Lan', 'QL176-77a781.jpg', 'In/chép màu 20 trang/phút, 1200x1200 dpi'],
  ['QL177', 'Máy photocopy Ricoh MP 2014AD', 'may-photocopy', 'Ricoh', 28500000, 'Hết hàng', 'Trung Quốc', 'QL177-4b4a5c.jpg', 'Copy, In, Scan màu, 20 trang/phút A4'],
  ['QL178', 'Máy photocopy Ricoh M2701', 'may-photocopy', 'Ricoh', 50000000, 'Còn hàng', 'Trung Quốc', 'QL178-e8992f.jpg', 'Trắng đen A3, Copy/In/Scan màu, 27 trang/phút'],
  ['QL179', 'Máy photocopy Ricoh IM 3500', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', 'Thái Lan', 'QL179-e09bdf.jpg', 'A3 trắng đen, Copy/In/Scan, Fax chọn thêm'],
  ['QL180', 'Máy photocopy Ricoh IM 2702', 'may-photocopy', 'Ricoh', 60000000, 'Còn hàng', 'Trung Quốc', 'QL180-bdf9ab.png', 'A3 Copy/In/Scan màu, Duplex, LAN, in di động'],
  ['QL181', 'Máy photocopy Ricoh IM 2500 (DADF)', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', '', 'QL181-529ada.png', 'Copy, In mạng, Scan màu, DADF sẵn'],
  ['QL182', 'Máy photocopy Ricoh Aficio MP 4055SP', 'may-photocopy', 'Ricoh', 130000000, 'Hết hàng', 'Trung Quốc', 'QL182-769a0f.jpg', 'A3, cảm ứng LCD 10.1"'],
  ['QL183', 'Máy photocopy Ricoh Aficio MP 5055SP', 'may-photocopy', 'Ricoh', 185000000, 'Hết hàng', 'Trung Quốc', 'QL183-b1b883.jpg', 'A3, cảm ứng LCD 10.1"'],
  ['QL184', 'Máy photocopy Ricoh Aficio MP 3555SP', 'may-photocopy', 'Ricoh', 115000000, 'Hết hàng', 'Trung Quốc', 'QL184-474316.jpg', 'A3, 35 bản/phút, cảm ứng 10.1"'],
  ['QL185', 'Máy photocopy Ricoh IM 3000 (DADF)', 'may-photocopy', 'Ricoh', 0, 'Còn hàng', 'Thái Lan', 'QL185-c4384d.jpg', 'Copy, In mạng, Scan màu, DADF sẵn'],
  ['QL186', 'Máy photocopy Ricoh Aficio MP 3055SP', 'may-photocopy', 'Ricoh', 95000000, 'Hết hàng', 'Trung Quốc', 'QL186-5b5008.jpg', 'A3, màn hình cảm ứng 10.1"'],
  ['QL187', 'Máy photocopy Sharp BP-30M35', 'may-photocopy', 'Sharp', 0, 'Còn hàng', 'Trung Quốc', 'QL187-2e0c1f.jpg', 'Copy, In mạng, Scan màu mạng, tối đa A3, 35 trang/phút'],
  ['QL188', 'Máy photocopy Sharp MX-M356NV', 'may-photocopy', 'Sharp', 90000000, 'Còn hàng', 'Trung Quốc', 'QL188-c2b79c.jpg', '35 bản A4/phút, 2 khay 500 tờ + khay tay 100 tờ, cảm ứng 7"'],
  ['QL189', 'Máy photocopy Sharp AR-6020DV + AR-RP11N', 'may-photocopy', 'Sharp', 34000000, 'Còn hàng', 'Trung Quốc', 'QL189-52dcf2.jpg', 'Copy, In đảo mặt, Scan màu, 20 trang/phút, A3-A6'],
  ['QL190', 'Máy Photocopy SHARP AR-6023NV', 'may-photocopy', 'Sharp', 40000000, 'Còn hàng', 'Trung Quốc', 'QL190-31a2b0.jpg', 'Copy, In qua mạng, Scan màu, 23 trang/phút, A3-A6'],
  ['QL191', 'Máy Photocopy SHARP AR-7024D + AR-RP12', 'may-photocopy', 'Sharp', 22000000, 'Còn hàng', '', 'QL191-b4252d.jpg', 'Copy, In, Scan, DADF, Duplex, 24 trang/phút A4'],
  ['QL192', 'Máy Photocopy SHARP BP-20M28', 'may-photocopy', 'Sharp', 0, 'Còn hàng', '', 'QL192-76e6e3.jpg', 'Copy/In mạng 28 bản/phút A4, A3-A5'],
  ['QL193', 'Máy Photocopy SHARP BP-20M31', 'may-photocopy', 'Sharp', 0, 'Còn hàng', '', 'QL193-f762f9.jpg', 'Copy, In, Scan, DADF, Duplex, 31 trang/phút A4, tối đa A3'],
  ['QL194', 'Máy Photocopy SHARP AR-6026NV', 'may-photocopy', 'Sharp', 50000000, 'Còn hàng', 'Trung Quốc', 'QL194-0c881d.jpg', 'Copy, In qua mạng, Scan màu, 26 trang/phút, A3-A6'],
  ['QL195', 'Máy Photocopy SHARP AR-6031NV', 'may-photocopy', 'Sharp', 54000000, 'Còn hàng', 'Trung Quốc', 'QL195-155d33.jpg', 'Copy/In 31 trang A4/phút, RAM 64MB'],
  ['QL196', 'Máy photocopy Sharp MX-265NV', 'may-photocopy', 'Sharp', 79000000, 'Còn hàng', 'Trung Quốc', 'QL196-313a88.jpg', 'Copy, In mạng, Scan màu, DADF, Duplex, 26 trang/phút A4, tối đa A3'],
  ['QL197', 'Máy photo Fujifilm Apeos 2150NDA', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Trung Quốc', 'QL197-9a4ef8.jpg', 'Copy/Print/Scan màu, 21 trang/phút, quét 2 mặt 1 lượt'],
  ['QL198', 'Máy photocopy Fuji Xerox DocuCentre S2520 CPS', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Trung Quốc', 'QL198-711fc8.jpg', 'Trắng đen, Copy, In, Scan màu, Duplex, DADF'],
  ['QL199', 'Máy photocopy Fujifilm Apeos 2150 ND', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Trung Quốc', 'QL199-b0b9be.jpg', '21 trang/phút, quét 2 mặt 1 lượt, sao chụp thẻ ID'],
  ['QL200', 'Máy photocopy Fujifilm Apeos 5570', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Trung Quốc', 'QL200-f19356.jpg', 'Copy/In 55 trang/phút, Scan 80 trang/phút, RAM 4GB'],
  ['QL201', 'Máy photocopy Fuji Xerox DocuCentre S2110', 'may-photocopy', 'Fujifilm', 24000000, 'Hết hàng', 'Trung Quốc', 'QL201-8d65ec.jpg', 'Copy 2 mặt, In, Scan màu (thay thế S2011 CPS)'],
  ['QL202', 'Máy Photocopy Fujifilm Apeos 3060', 'may-photocopy', 'Fujifilm', 0, 'Còn hàng', 'Việt Nam', 'QL202-9fca5e.jpg', 'RAM 4GB, hiệu năng văn phòng hiện đại'],
  ['QL076', 'Máy photocopy đa năng HP M72630dn', 'may-photocopy', 'HP', 50000000, 'Còn hàng', '', 'QL076-efe638.jpg', 'Copy/In/Scan A3 (Fax chọn thêm), cảm ứng màu 7.0", 999 bản liên tục'],

  // ==================== MAY IN (61) ====================
  ['QL001', 'Máy in đa năng Canon iR2224N', 'may-in', 'Canon', 0, 'Còn hàng', 'Hàn Quốc', 'QL001-a1ac99.png', 'A3 trắng đen, Copy/In mạng/Scan màu/Duplex/DADF, 24 trang/phút A4'],
  ['QL007', 'Máy in laser Canon LBP248x', 'may-in', 'Canon', 0, 'Còn hàng', 'Việt Nam', 'QL007-6fa4be.jpg', 'Laser đen trắng đơn năng, cảm ứng LCD 5"'],
  ['QL008', 'Máy in laser Canon LBP243dw II', 'may-in', 'Canon', 0, 'Còn hàng', 'Việt Nam', 'QL008-76ee44.png', 'Laser A4, 36 trang/phút, 600x600 dpi'],
  ['QL009', 'Máy in Laser đa năng Canon iR 1643i II', 'may-in', 'Canon', 25000000, 'Còn hàng', '', 'QL009-2174f7.png', 'Đen trắng đa năng A4, In/Copy/Scan, cảm ứng màu 5"'],
  ['QL010', 'Máy in laser Canon LBP6030', 'may-in', 'Canon', 0, 'Còn hàng', 'Việt Nam', 'QL010-cd7740.png', '18 trang/phút A4 (thay thế LBP2900)'],
  ['QL011', 'Máy in laser Canon LBP 6030w', 'may-in', 'Canon', 3550000, 'Còn hàng', 'Việt Nam', 'QL011-33389e.png', 'Đơn năng laser đen trắng Wi-Fi, 18 trang/phút A4'],
  ['QL012', 'Máy in laser Canon LBP 6030B', 'may-in', 'Canon', 0, 'Còn hàng', '', 'QL012-9b6c2d.jpg', 'Thiết kế nhỏ gọn màu đen, FPOT 7,8s'],
  ['QL071', 'Máy in HP LaserJet Pro M706n', 'may-in', 'HP', 0, 'Còn hàng', 'Trung Quốc', 'QL071-712531.jpg', 'Laser trắng đen, in mạng, khổ tối đa A3'],
  ['QL072', 'Máy in phun màu đa năng Canon Pixma G2010', 'may-in', 'Canon', 4180000, 'Còn hàng', '', 'QL072-67d97f.png', 'In, Quét, Sao chụp, tiếp mực liên tục, 8.8 đen / 5.0 màu'],
  ['QL073', 'Máy in HP LaserJet Pro M404dn', 'may-in', 'HP', 7500000, 'Còn hàng', 'Philippin', 'QL073-6fdc85.jpg', 'Laser trắng đen A4, In 2 mặt, in mạng'],
  ['QL074', 'Máy in laser màu đa chức năng Canon 635CX', 'may-in', 'Canon', 18900000, 'Hết hàng', '', 'QL074-161613.png', 'Laser màu 4-in-1 (In, Copy, Scan, Fax), cảm ứng 5"'],
  ['QL075', 'Máy in laser màu Canon imageCLASS LBP7018C', 'may-in', 'Canon', 7260000, 'Còn hàng', '', 'QL075-a68da6.png', 'In màu A4/A5, 16 trang đen / 4 trang màu'],
  ['QL078', 'Máy in phun màu Canon Pixma TS707', 'may-in', 'Canon', 4180000, 'Còn hàng', '', 'QL078-9773ca.png', 'Phun màu A4, Wi-Fi, Bluetooth, in đảo mặt, 15/10 ipm'],
  ['QL079', 'Máy in đa chức năng HP LaserJet M125A', 'may-in', 'HP', 3000000, 'Còn hàng', '', 'QL079-194d87.png', 'Laser đa năng A4, Copy – Print – Scan'],
  ['QL080', 'Máy in HP LaserJet Pro M201D (CF466A)', 'may-in', 'HP', 5500000, 'Còn hàng', '', 'QL080-aa6176.jpg', 'Laser trắng đen A4, In đảo mặt'],
  ['QL081', 'Máy in laser màu Canon LBP611CN', 'may-in', 'Canon', 8900000, 'Hết hàng', '', 'QL081-9298d8.png', 'Laser màu A4, mạng LAN'],
  ['QL082', 'Máy in kim EPSON LQ-310', 'may-in', 'Epson', 5400000, 'Còn hàng', '', 'QL082-8ab1f2.png', 'In kim 24 kim, 347-416 ký tự/giây'],
  ['QL084', 'Máy in laser Canon imageCLASS LBP623Cdw', 'may-in', 'Canon', 14850000, 'Còn hàng', '', 'QL084-cc1a6b.png', 'A4/A5, in đảo mặt, 21 trang/phút, 1200x1200 dpi'],
  ['QL085', 'Máy in Olivetti PR2 Plus', 'may-in', 'Olivetti', 12500000, 'Còn hàng', '', 'QL085-7f4b11.jpg', 'In sổ tiết kiệm, bằng, hộ chiếu, hóa đơn A4, 24-pin'],
  ['QL086', 'Máy in HP Color LaserJet Enterprise M750dn (A3, Network, Duplex)', 'may-in', 'HP', 85000000, 'Còn hàng', '', 'QL086-b1ee69.jpg', 'Laser màu A3, Network, Duplex, 30 trang/phút'],
  ['QL087', 'Máy in HP LaserJet Pro MFP M426fdw', 'may-in', 'HP', 19500000, 'Còn hàng', 'Trung Quốc', 'QL087-934e65.jpg', 'Laser đa năng A4: In mạng, Copy, Scan màu, Fax, Wi-Fi'],
  ['QL088', 'Máy in Laser đa chức năng Canon MF3010AE', 'may-in', 'Canon', 5200000, 'Còn hàng', '', 'QL088-386678.jpg', 'Laser đa năng trắng đen A4: In, Copy, Scan'],
  ['QL089', 'Máy in đa chức năng HP LaserJet Pro MFP M130fn', 'may-in', 'HP', 6000000, 'Còn hàng', 'Trung Quốc', 'QL089-214f89.jpg', 'Laser trắng đen đa năng A4: In, Copy, Scan, Fax'],
  ['QL090', 'Máy in đa năng HP LaserJet Pro M227fdw', 'may-in', 'HP', 9000000, 'Hết hàng', 'Trung Quốc', 'QL090-57c0f2.jpg', 'Laser trắng đen đa năng A4: In, Copy, Scan, Fax'],
  ['QL091', 'Máy in đa chức năng HP LaserJet Pro MFP M130A', 'may-in', 'HP', 5500000, 'Hết hàng', 'Trung Quốc', 'QL091-26b799.jpg', 'Laser trắng đen A4: In, Scan, Copy (G3Q57A)'],
  ['QL092', 'Máy in Canon LBP 458x - In laser A3', 'may-in', 'Canon', 36390000, 'Còn hàng', 'Nhật Bản', 'QL092-0276ec.jpg', 'Laser đen trắng khổ A3'],
  ['QL093', 'Máy in đa chức năng A3 HP MFP M440DN', 'may-in', 'HP', 0, 'Còn hàng', '', 'QL093-e124c5.jpg', 'Copy, In, Scan màu khổ A3, 24 trang/phút A4'],
  ['QL094', 'Máy in đa chức năng Canon MF113W', 'may-in', 'Canon', 7920000, 'Còn hàng', 'Việt Nam', 'QL094-cc8b29.jpg', 'Copy, In, Scan màu, Wi-Fi, 22 trang/phút A4'],
  ['QL095', 'Máy in Canon IR2006N (kèm DADF-AY1 + Duplex C1)', 'may-in', 'Canon', 0, 'Hết hàng', 'Hàn Quốc', 'QL095-eb426b.png', 'Copy/In mạng/Scan màu mạng/Wi-Fi, Touch Panel'],
  ['QL096', 'Máy in Canon IR2206N (kèm DADF-AY1 + Duplex C1)', 'may-in', 'Canon', 0, 'Hết hàng', 'Hàn Quốc', 'QL096-cc0d57.jpg', 'Copy, In mạng, Scan màu, Duplex, DADF'],
  ['QL097', 'Máy in đa chức năng Canon MF451DW', 'may-in', 'Canon', 0, 'Còn hàng', '', 'QL097-8a984a.jpg', 'Copy, In, Scan màu, Wi-Fi, ADF 50 tờ, Duplex, LCD 5"'],
  ['QL098', 'Máy in Laser đa chức năng Canon imageCLASS MF241D', 'may-in', 'Canon', 0, 'Còn hàng', 'Hàn Quốc', 'QL098-176060.jpg', 'In 2 mặt tự động, Scan, Copy, 27 trang/phút A4'],
  ['QL099', 'Máy in đa chức năng Canon MF421DW', 'may-in', 'Canon', 10500000, 'Còn hàng', '', 'QL099-596192.jpg', 'Copy, In, Scan màu, Wi-Fi, DADF, Duplex, LCD 5"'],
  ['QL100', 'Máy in Laser không dây đa chức năng Canon MF 244Dw', 'may-in', 'Canon', 9900000, 'Còn hàng', 'Hàn Quốc', 'QL100-7975c1.png', 'In, Copy, Scan màu, Wi-Fi, tối đa A4'],
  ['QL101', 'Máy in đa chức năng Canon MF416dw', 'may-in', 'Canon', 15500000, 'Hết hàng', '', 'QL101-2f1ea9.jpg', 'Laser trắng đen A4: In, Copy, Scan, Fax, Wi-Fi'],
  ['QL102', 'Máy in đa năng HP M236dw', 'may-in', 'HP', 0, 'Còn hàng', '', 'QL102-005c61.png', 'Copy, In, Scan, USB/LAN/Wi-Fi (9YF95A)'],
  ['QL103', 'Máy in laser Canon LBP 8780X', 'may-in', 'Canon', 38500000, 'Còn hàng', 'Nhật Bản', 'QL103-d9a2f1.jpg', 'Laser trắng đen khổ tối đa A3, LCD 5 dòng'],
  ['QL104', 'Máy in laser đen/trắng Canon LBP113W', 'may-in', 'Canon', 3950000, 'Còn hàng', 'Việt Nam', 'QL104-b6d0fe.png', 'Wi-Fi, 22 trang/phút A4, LCD 5 dòng'],
  ['QL105', 'Máy in Canon LBP121dn', 'may-in', 'Canon', 0, 'Còn hàng', '', 'QL105-5d249e.png', 'Laser trắng đen, mạng LAN'],
  ['QL106', 'Máy in laser Canon LBP 122dw', 'may-in', 'Canon', 0, 'Còn hàng', '', 'QL106-5983e8.png', 'Laser đơn sắc, 29 ppm A4, 600x600 dpi'],
  ['QL107', 'Máy in laser Canon LBP 246DW II', 'may-in', 'Canon', 0, 'Còn hàng', 'Việt Nam', 'QL107-810160.png', 'Laser trắng đen đơn năng cao cấp'],
  ['QL108', 'Máy in laser đa năng Canon MF 266DN', 'may-in', 'Canon', 11500000, 'Còn hàng', 'Hàn Quốc', 'QL108-3fd59c.png', 'Copy, In, Scan màu, Fax, Network, 28 ppm A4'],
  ['QL109', 'Máy in laser đa chức năng Canon MF 237W', 'may-in', 'Canon', 9500000, 'Còn hàng', 'Hàn Quốc', 'QL109-1a8cf9.png', 'Copy, In, Scan màu, Fax, 23 trang/phút A4'],
  ['QL110', 'Máy in HP LaserJet Pro M406dn (3PZ15A)', 'may-in', 'HP', 6980000, 'Còn hàng', '', 'QL110-44e51b.jpg', 'Laser đen trắng, 40 trang/phút A4, LCD 2.7"'],
  ['QL111', 'Máy in Canon i-SENSYS LBP246DW (NK)', 'may-in', 'Canon', 0, 'Còn hàng', 'Việt Nam', 'QL111-17c943.jpg', 'Laser đơn năng A4, 40 trang/phút, RAM 1GB, Duplex'],
  ['QL112', 'Máy in HP LaserJet Pro 4003dn', 'may-in', 'HP', 0, 'Còn hàng', '', 'QL112-b29d2c.png', 'Laser đen trắng 2Z609A (thay thế HP 404dn), LAN'],
  ['QL113', 'Máy in Canon LBP 246dw', 'may-in', 'Canon', 0, 'Hết hàng', 'Việt Nam', 'QL113-e60770.png', 'imageCLASS LBP246dw, LCD 5 dòng'],
  ['QL114', 'Máy in Canon LBP 243dw', 'may-in', 'Canon', 6990000, 'Hết hàng', '', 'QL114-da408a.jpg', 'Laser đen trắng đơn năng, Duplex, Wi-Fi, 36 trang/phút A4'],
  ['QL115', 'Máy in laser Canon MF 443dw', 'may-in', 'Canon', 11450000, 'Còn hàng', '', 'QL115-b8032d.png', 'In, Scan, Copy, Duplex, Wi-Fi, 38 ppm A4, LCD 5"'],
  ['QL116', 'Máy in laser màu đa chức năng Canon MF 645Cx', 'may-in', 'Canon', 15600000, 'Còn hàng', '', 'QL116-ba1705.png', 'Laser màu: Copy, In/Scan LAN, Fax, 21 ppm A4'],
  ['QL117', 'Máy in Canon LBP 674CX', 'may-in', 'Canon', 0, 'Còn hàng', '', 'QL117-476cb5.png', 'Laser màu đơn năng, A4/A5/A6/Letter/Legal'],
  ['QL119', 'Máy in HP Color LaserJet Pro M254DW (T6B60A)', 'may-in', 'HP', 13800000, 'Còn hàng', '', 'QL119-8827ca.jpg', 'Laser màu A4, 21 trang/phút, cảm ứng màu 2.7"'],
  ['QL120', 'Máy in đa năng Epson L15150 - Khổ A3', 'may-in', 'Epson', 25500000, 'Còn hàng', '', 'QL120-57f43d.jpg', 'A3 In/Copy/Scan/Fax, PrecisionCore Heat-Free, 7500/6000 trang'],
  ['QL121', 'Máy in phun màu Canon Pixma G3060', 'may-in', 'Canon', 6450000, 'Còn hàng', 'Việt Nam', 'QL121-4e7bc0.jpeg', 'Phun màu đa năng In/Scan/Copy, Wi-Fi'],
  ['QL122', 'Máy in phun màu Canon Pixma G1010', 'may-in', 'Canon', 2700000, 'Còn hàng', 'Việt Nam', 'QL122-fe6dbb.png', 'Phun màu đơn năng tiếp mực liên tục, 8.8/5.0 ipm'],
  ['QL123', 'Máy in phun màu A3 Canon Pixma iX6870', 'may-in', 'Canon', 6160000, 'Còn hàng', '', 'QL123-a6a104.png', 'Khổ A3, 5 màu mực, Wi-Fi, LAN, 10.4/14.5 ipm'],
  ['QL215', 'Máy in laser đen trắng Canon LBP 325X', 'may-in', 'Canon', 13560000, 'Còn hàng', '', 'QL215-28d88c.png', 'Laser đơn sắc, 43 trang/phút A4, FPOT 5,7s'],
  ['QL216', 'Máy in laser đen trắng đa năng Canon MF 913W', 'may-in', 'Canon', 0, 'Còn hàng', 'Việt Nam', 'QL216-ac34d9.png', 'Print/Copy/Scan/Wi-Fi, A4/A5, 22 ppm, kèm 3 cartridge mực'],
  ['QL217', 'Máy in Canon imageCLASS MF 269DW', 'may-in', 'Canon', 12550000, 'Còn hàng', 'Hàn Quốc', 'QL217-346f63.png', 'In/Copy/Scan màu/Fax/Wi-Fi, Duplex, 28 trang/phút A4'],
  ['QL218', 'Máy in laser trắng đen đa năng HP LaserJet MFP 135w (4ZB83A)', 'may-in', 'HP', 0, 'Còn hàng', '', 'QL218-80d96a.jpg', 'In, Copy, Scan màu, Wi-Fi'],
  ['QL219', 'Máy in HP 4103fdw (2Z629A)', 'may-in', 'HP', 0, 'Còn hàng', 'Trung Quốc', 'QL219-3775f5.jpg', 'Laser trắng đen đa năng A4: In, Copy, Scan, Fax, 40 trang/phút'],

  // ==================== MAY HUT AM - LOC KHI (24) ====================
  ['QL013', 'Máy hút ẩm công nghiệp Kosmen KM-90S', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL013-3c6f58.jpg', '90 lít/ngày, 220V-50Hz, 1130W'],
  ['QL014', 'Máy hút ẩm công nghiệp Kosmen KM-60S', 'hut-am', 'Kosmen', 9660000, 'Còn hàng', 'Trung Quốc', 'QL014-e5871d.jpg', '60 lít/24h, không gian 50-110 m², lọc khí ion âm'],
  ['QL015', 'Máy hút ẩm dân dụng Kosmen KM-25N', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL015-e8817f.jpg', '25 lít/24h, không gian 55-95 m², ion âm'],
  ['QL016', 'Máy hút ẩm dân dụng Kosmen KM-20N', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL016-6e4fb8.jpg', '20 lít/24h, không gian 40-80 m², ion âm'],
  ['QL017', 'Máy hút ẩm công nghiệp Kosmen KM-250S', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL017-3b5cde.jpg', '250 lít/ngày, 350-400 m²'],
  ['QL018', 'Máy lọc không khí và hút ẩm Kosmen KM-30N', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL018-34f7fc.jpg', '30 lít/ngày, 70-105 m², bình chứa 5L'],
  ['QL053', 'Máy hút ẩm Kosmen KM-12W', 'hut-am', 'Kosmen', 3850000, 'Còn hàng', 'Trung Quốc', 'QL053-3726c5.jpg', '12 lít/24h, 10-40 m²'],
  ['QL054', 'Máy hút ẩm công nghiệp Kosmen KM-180S', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL054-bfa0ef.jpg', '180 lít/ngày, 220V, 2120W'],
  ['QL055', 'Máy hút ẩm công nghiệp Kosmen KM-150S', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL055-c6725c.jpg', 'Công suất lớn 120-200 m²'],
  ['QL056', 'Máy hút ẩm công nghiệp Kosmen KM-480S', 'hut-am', 'Kosmen', 0, 'Còn hàng', 'Trung Quốc', 'QL056-3f8c2e.jpg', '480 lít/ngày, 380V 3 pha, 9000W'],
  ['QL057', 'Máy hút ẩm FujiE HM-620EB', 'hut-am', 'FujiE', 6100000, 'Còn hàng', '', 'QL057-4c0245.jpg', '20 lít/24h, bồn 6L, Compressor'],
  ['QL058', 'Máy hút ẩm Kasami KD-12B', 'hut-am', 'Kasami', 3800000, 'Còn hàng', 'Trung Quốc', 'QL058-4731ab.png', 'Ngưng tụ lạnh, tự động vận hành, AC 220V/50Hz'],
  ['QL059', 'Máy lọc không khí Coway AP-0509DH', 'hut-am', 'Coway', 5800000, 'Còn hàng', 'Hàn Quốc', 'QL059-2ed3c6.png', 'Diện tích <17 m², hệ thống 4 màng lọc'],
  ['QL060', 'Máy hút ẩm Kasami KD-20EB', 'hut-am', 'Kasami', 0, 'Còn hàng', 'Trung Quốc', 'QL060-ffe17d.png', '20 lít/24h, hẹn giờ 0-24h'],
  ['QL061', 'Máy lọc không khí Coway AP-1009CH', 'hut-am', 'Coway', 7800000, 'Còn hàng', 'Hàn Quốc', 'QL061-0f417c.png', 'Diện tích 23 m², 4 màng lọc diệt virus cúm A H1N1'],
  ['QL062', 'Máy hút ẩm FujiE HM-920EC', 'hut-am', 'FujiE', 6300000, 'Còn hàng', '', 'QL062-ec829c.jpg', '20 lít/24h, bồn 5.5L'],
  ['QL063', 'Máy hút ẩm Kasami KD-30EC', 'hut-am', 'Kasami', 6500000, 'Còn hàng', 'Trung Quốc', 'QL063-2e1a24.png', '30 lít/24h, hẹn giờ 0-24h'],
  ['QL064', 'Máy lọc không khí Coway AP-1008CH', 'hut-am', 'Coway', 9800000, 'Còn hàng', 'Hàn Quốc', 'QL064-536039.png', 'Diện tích 33 m², 4 màng lọc'],
  ['QL065', 'Máy hút ẩm FujiE HM-930EC', 'hut-am', 'FujiE', 9100000, 'Còn hàng', 'Nhật Bản', 'QL065-c9d8e0.jpg', '30 lít/ngày, Compressor'],
  ['QL066', 'Máy hút ẩm FujiE HM-650EB', 'hut-am', 'FujiE', 9650000, 'Còn hàng', '', 'QL066-35447a.jpg', '50 lít/24h, bồn 6L, độ ồn cực thấp'],
  ['QL067', 'Máy hút ẩm Kasami KD-50EC (New)', 'hut-am', 'Kasami', 9800000, 'Còn hàng', 'Trung Quốc', 'QL067-f702f0.png', 'Ngưng tụ lạnh, tự động vận hành'],
  ['QL068', 'Máy lọc không khí Coway AP-1008DH', 'hut-am', 'Coway', 13500000, 'Còn hàng', 'Hàn Quốc', 'QL068-2e8df9.png', '5-38W, diện tích 25-33 m², 4 màng lọc'],
  ['QL069', 'Máy hút ẩm công nghiệp Kasami KD-50', 'hut-am', 'Kasami', 9600000, 'Còn hàng', 'Trung Quốc', 'QL069-5285d5.jpg', 'KASAMI KD-50, 50 lít/24h, bình 6L, lưu lượng gió 550 m³/h'],
  ['QL070', 'Máy hút ẩm công nghiệp Kasami KD-150', 'hut-am', 'Kasami', 17500000, 'Còn hàng', 'Trung Quốc', 'QL070-3578c9.png', 'Ngưng tụ lạnh, xả nước liên tục'],

  // ==================== MAY SCAN TAI LIEU (14) ====================
  ['QL033', 'Máy Scan CANON P-215II', 'may-scan', 'Canon', 8600000, 'Còn hàng', 'Nhật Bản', 'QL033-5d03f9.png', 'Scan di động, CIS, A4 & thẻ nhựa, USB'],
  ['QL034', 'Máy scan Canon LiDE 300', 'may-scan', 'Canon', 2900000, 'Còn hàng', 'Việt Nam', 'QL034-2e8dbb.png', 'Mặt kính phẳng A4, CIS'],
  ['QL035', 'Máy scan Canon LiDE 400', 'may-scan', 'Canon', 2600000, 'Còn hàng', 'Việt Nam', 'QL035-070bad.jpg', 'Mặt kính phẳng A4, đặt thẳng đứng, quét PDF nhiều trang'],
  ['QL036', 'Máy scan Canon DR-F120', 'may-scan', 'Canon', 9800000, 'Còn hàng', 'Trung Quốc', 'QL036-d584e0.jpg', 'Tích hợp mặt kính phẳng & ADF, A4, USB 2.0'],
  ['QL037', 'Máy scan Canon DR-C225II', 'may-scan', 'Canon', 16500000, 'Còn hàng', 'Nhật Bản', 'QL037-208acc.jpg', 'Scan tài liệu chuyên dụng A4, CIS x 2'],
  ['QL038', 'Máy scan Canon DR-C240', 'may-scan', 'Canon', 30000000, 'Còn hàng', 'Nhật Bản', 'QL038-fc52d7.jpg', 'Tốc độ cao A4, khay nạp 60 tờ, CIS'],
  ['QL077', 'Máy in phun màu đa năng Epson L3110 (Print/Copy/Scan)', 'may-scan', 'Epson', 4100000, 'Còn hàng', '', 'QL077-88df41.jpg', 'Print / Copy / Scan phun màu'],
  ['QL083', 'Máy in phun màu Canon Pixma G3010 (In/Scan/Copy/Wi-Fi)', 'may-scan', 'Canon', 6600000, 'Còn hàng', 'Việt Nam', 'QL083-51491c.png', 'In/Scan/Copy/Wi-Fi, A4/A5'],
  ['QL118', 'Máy in đa chức năng màu HP M281FDW (Copy, In, Scan)', 'may-scan', 'HP', 19900000, 'Còn hàng', '', 'QL118-35a749.png', 'Color LaserJet Pro M281FDW, 21 trang/phút, cảm ứng 2.7"'],
  ['QL124', 'Máy in phun màu đa năng Epson L4160 (In/Copy/Scan/Wi-Fi)', 'may-scan', 'Epson', 8000000, 'Còn hàng', '', 'QL124-9772e0.jpg', 'Copy, In, Scan, Wi-Fi, 33/15 trang/phút, LCD 1.4"'],
  ['QL207', 'Máy scan Canon DR-M260', 'may-scan', 'Canon', 0, 'Còn hàng', 'Nhật Bản', 'QL207-985871.jpg', 'Chuyên dụng A4, CIS x 2, bộ nạp 80 tờ'],
  ['QL208', 'Máy scan Canon DR-M1060 (A3)', 'may-scan', 'Canon', 54990000, 'Còn hàng', 'Nhật Bản', 'QL208-bf9610.jpg', 'Scan 2 mặt khổ A3/A4 để bàn nhỏ gọn'],
  ['QL209', 'Máy Scan Canon DR-S150', 'may-scan', 'Canon', 24690000, 'Còn hàng', 'Nhật Bản', 'QL209-a8979a.jpg', '45 trang A4/phút, cảm ứng LCD 4.3", USB 2.0'],
  ['QL210', 'Máy scan Canon DR-6030C', 'may-scan', 'Canon', 0, 'Còn hàng', 'Nhật Bản', 'QL210-337b0c.jpg', 'Chuyên dụng A3, CMOS 3-line / CIS x 2'],

  // ==================== MAY HUY TAI LIEU (6) ====================
  ['QL039', 'Máy hủy tài liệu New United CT-10C', 'may-huy', 'New United', 0, 'Còn hàng', 'Trung Quốc', 'QL039-35afb6.png', 'Hủy vụn, 10-11 tờ A4'],
  ['QL040', 'Máy hủy tài liệu New United ST-12C', 'may-huy', 'New United', 0, 'Còn hàng', 'Trung Quốc', 'QL040-57d560.jpg', 'Hủy vụn 3.9x38mm, 12 tờ, chu kỳ 15 phút'],
  ['QL041', 'Máy hủy tài liệu New United ST-15C', 'may-huy', 'New United', 0, 'Còn hàng', 'Trung Quốc', 'QL041-2395a8.png', 'Hủy vụn, động cơ cảm ứng điện từ'],
  ['QL042', 'Máy hủy tài liệu New United ET-20C', 'may-huy', 'New United', 0, 'Còn hàng', 'Trung Quốc', 'QL042-a022ab.png', 'Hủy vụn 3.9x38mm, 20 tờ, chu kỳ 20 phút'],
  ['QL043', 'Máy hủy tài liệu New United ET-31S', 'may-huy', 'New United', 0, 'Còn hàng', 'Trung Quốc', 'QL043-3011f9.png', 'Hủy sợi, màu đen, cảm ứng điện từ'],
  ['QL044', 'Máy hủy tài liệu New United M3150C', 'may-huy', 'New United', 0, 'Còn hàng', 'Trung Quốc', 'QL044-24f4c1.jpg', 'Công nghiệp/cỡ lớn hủy khổ A3, hủy vụn'],

  // ==================== MAY QUET MA VACH (10) ====================
  ['QL019', 'Máy quét mã vạch cầm tay có dây Newland HR1150 Plus', 'ma-vach', 'Newland', 0, 'Còn hàng', 'Trung Quốc', 'QL019-08ab1b.png', '1D, 300 lần/s, DOF 40-480mm'],
  ['QL020', 'Máy quét mã vạch cầm tay có dây Newland HR20', 'ma-vach', 'Newland', 0, 'Còn hàng', 'Trung Quốc', 'QL020-9ae9cb.png', '1D & 2D, DOF 50-260mm'],
  ['QL021', 'Máy quét mã vạch cầm tay có dây Newland HR32', 'ma-vach', 'Newland', 0, 'Còn hàng', 'Trung Quốc', 'QL021-e56725.png', '1D & 2D, UIMG gen 6, DOF 45-510mm'],
  ['QL022', 'Máy quét mã vạch công nghiệp Newland HR42', 'ma-vach', 'Newland', 0, 'Còn hàng', 'Trung Quốc', 'QL022-9fab56.png', 'Công nghiệp 1D & 2D, IP42, chịu rơi 1.8m, DOF 25-160mm'],
  ['QL023', 'Máy quét mã vạch cầm tay không dây Newland HR15-BT', 'ma-vach', 'Newland', 0, 'Còn hàng', 'Trung Quốc', 'QL023-6289bf.png', 'Không dây Bluetooth 5.0 50m, 1D, pin 15h, IP42'],
  ['QL024', 'Máy quét mã vạch cầm tay không dây Newland HR2081-BT', 'ma-vach', 'Newland', 0, 'Còn hàng', 'Trung Quốc', 'QL024-9a81ee.png', 'Không dây Bluetooth 5.0 50m, 1D & 2D, pin 2200mAh 12h, IP42'],
  ['QL203', 'Máy quét mã vạch cầm tay không dây Newland HR32-BT', 'ma-vach', 'Newland', 0, 'Hết hàng', 'Trung Quốc', 'QL203-631791.png', 'Không dây Bluetooth 5.0 50m, 1D & 2D, LED kép trắng/đỏ, IP42'],
  ['QL204', 'Máy quét mã vạch cầm tay không dây Newland HR52-BT', 'ma-vach', 'Newland', 0, 'Còn hàng', 'Trung Quốc', 'QL204-adfabc.png', 'Không dây Bluetooth 5.0 50m, 1D & 2D, IP54, chịu rơi 1.8m'],
  ['QL205', 'Máy quét mã vạch để bàn Newland FR20', 'ma-vach', 'Newland AIDC', 0, 'Còn hàng', 'Trung Quốc', 'QL205-8843bf.png', 'Để bàn 1D & 2D, cửa sổ 82x64mm, quét màn hình LCD'],
  ['QL206', 'Máy quét mã vạch để bàn Newland FR27', 'ma-vach', 'Newland AIDC', 0, 'Còn hàng', 'Trung Quốc', 'QL206-96d40f.png', 'Để bàn 1D & 2D, tốc độ 2,7 m/s'],

  // ==================== VAT TU - LINH KIEN MAY IN (2) ====================
  ['QL025', 'Hộp mực Canon 335 Chính Hãng', 'vat-tu-may-in', 'Canon', 0, 'Còn hàng', 'Nhật Bản', 'QL025-eacc1d.png', 'Mực laser màu cho LBP 841Cdn, LBP 843Cx (Đen 13.000 / Màu 16.500 trang)'],
  ['QL026', 'Hộp mực Canon 071 Chính Hãng', 'vat-tu-may-in', 'Canon', 0, 'Còn hàng', 'Nhật Bản', 'QL026-cb7dba.png', 'Mực laser đen 1.200 trang cho LBP 121dn, 122dw, MF272dw, 273dw, 275dw'],

  // ==================== VAT TU - LINH KIEN MAY PHOTO (1) ====================
  ['QL027', 'Hộp mực Canon NPG-59BK Chính Hãng', 'vat-tu-may-photo', 'Canon', 0, 'Còn hàng', 'Nhật Bản', 'QL027-546b47.jpg', 'Mực photocopy trắng đen ~10.200 trang cho iR-2002/2202N/2006N/2206N/2224N'],

  // ==================== CHO THUE MAY PHOTOCOPY (5) ====================
  ['QL130', 'Cho thuê máy photocopy Toshiba e-Studio 550/650/810', 'cho-thue', 'Toshiba', 2000000, 'Hết hàng', '', 'QL130-48a17c.png', 'Gói công suất lớn 55/65/81 bản/phút A4, 1200x600 dpi'],
  ['QL211', 'Cho thuê máy photocopy RICOH MP 3352', 'cho-thue', 'Ricoh', 1200000, 'Còn hàng', 'USA/Canada/Japan', 'QL211-ee2b70.jpg', '33 bản/phút, A5-A3, định mức 3.000-5.000 copy/tháng, miễn phí mực & bảo trì'],
  ['QL212', 'Cho thuê máy photocopy RICOH MP 4002/5002', 'cho-thue', 'Ricoh', 1200000, 'Còn hàng', 'USA/Canada/Japan', 'QL212-d143e2.jpg', '40/50 trang/phút, Copy-In-Scan màu, định mức 5.000-10.000 copy/tháng'],
  ['QL213', 'Cho thuê máy photocopy RICOH MP 7502', 'cho-thue', 'Ricoh', 2000000, 'Còn hàng', 'USA/Canada/Japan', 'QL213-b62fab.jpg', '75 trang/phút, A6-A3, định mức 10.000-20.000 copy/tháng'],
  ['QL214', 'Gói Thuê Máy Photocopy Văn Phòng Tiêu Chuẩn', 'cho-thue', 'Ricoh', 650000, 'Còn hàng', 'USA/Japan/Canada', 'QL214-d3136a.jpg', 'Chỉ từ 650.000đ/tháng, 20-25 bản/phút A4-A3, miễn phí mực & lắp đặt Hà Nội'],

  // ==================== MAN HINH TUONG TAC WEIER (3 -> man-hinh) ====================
  ['QL028', 'Màn hình hiển thị chuyên dụng Weier TX-T65 (65 inch 4K TFT LCD)', 'man-hinh', 'Weier', 0, 'Còn hàng', '', 'QL028-b40268.jpg', 'Màn hình 65 inch TFT LCD (DLED), 3840x2160 4K, kính cường lực'],
  ['QL029', 'Màn hình hiển thị Weier YX-65G (65 inch 4K Khung Nhôm)', 'man-hinh', 'Weier', 0, 'Còn hàng', '', 'QL029-9b2173.jpg', 'Màn hình 65 inch TFT LCD (DLED), 3840x2160 4K, khung hợp kim nhôm'],
  ['QL030', 'Màn hình tương tác thông minh Weier YX-6512 (65 inch 4K Cảm ứng 20 điểm)', 'man-hinh', 'Weier', 0, 'Còn hàng', '', 'QL030-3de0fa.jpg', 'Màn hình tương tác 65 inch 4K, cảm ứng hồng ngoại 20 điểm'],
];

export const QUANGLOI_PRODUCTS: Product[] = RAW_QL_PRODUCTS.map(
  ([sku, name, categoryId, brand, price, stock, origin, imgFile, specSummary]) => {
    const isHot =
      sku === 'QL009' || sku === 'QL177' || sku === 'QL011' || sku === 'QL014' || sku === 'QL003' || sku === 'QL032';
    const bestsellerTabs: string[] = [];
    if (categoryId === 'may-in' && brand === 'Canon') bestsellerTabs.push('may-in-canon');
    if (sku === 'QL009' || sku === 'QL011' || sku === 'QL088' || sku === 'QL100') {
      bestsellerTabs.push('may-in-canon');
    }

    const isRental = categoryId === 'cho-thue';
    const promos =
      categoryId === 'may-photocopy' || categoryId === 'may-in'
        ? [
            'Giảm ngay 3–5% vật tư mực in chính hãng khi mua kèm máy',
            'Miễn phí giao hàng, lắp đặt & cài đặt in/scan mạng nội thành Hà Nội',
            'Tặng gói bảo trì định kỳ & hỗ trợ kỹ thuật tận nơi trong 12 tháng',
            'Đầy đủ chứng từ CO/CQ & hóa đơn GTGT (VAT) · Hotline: 0913 524 260',
          ]
        : isRental
          ? [
              'Miễn phí 100% mực in, vật tư thay thế & bảo trì định kỳ tận nơi',
              'Không cần đặt cọc cao · Hỗ trợ nâng cấp dòng máy linh hoạt theo nhu cầu',
              'Vận chuyển, lắp đặt & hướng dẫn sử dụng miễn phí nội thành Hà Nội',
            ]
          : [
              'Miễn phí giao hàng & lắp đặt tận nơi nội thành Hà Nội',
              'Hỗ trợ kỹ thuật cài đặt & bảo hành chính hãng 12 tháng theo tiêu chuẩn NSX',
              'Cam kết hàng chính hãng 100%, đầy đủ CO/CQ & hóa đơn GTGT (VAT)',
            ];

    return {
      id: `ql-${sku.toLowerCase()}`,
      name: `${name} (${specSummary})`,
      sku,
      categoryId,
      subCategory: brand,
      brand,
      price,
      img: `${QL_IMG_BASE}${imgFile}`,
      fallbackKind: fallbackForCategory(categoryId),
      stock,
      origin: origin || undefined,
      specSummary,
      rating: 5,
      reviews: isHot ? 12 : 3,
      promoCount: promos.length,
      promos,
      isNew: sku === 'QL032' || sku === 'QL004' || sku === 'QL139' || sku === 'QL169',
      bestsellerTabs: bestsellerTabs.length > 0 ? bestsellerTabs : undefined,
    };
  },
);
