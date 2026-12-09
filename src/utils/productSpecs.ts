import { COMPANY } from '../data/company';
import { Product } from '../types';

export interface ProductTooltipMeta {
  warranty: string;
  description: string;
  specChips: string[];
  promos: string[];
}

export interface ProductDetailContent {
  cleanTitle: string;
  warranty: string;
  warrantyMonths: string;
  highlights: string[];
  rights: string[];
  promos: string[];
  introParagraphs: string[];
  specRows: { label: string; value: string }[];
  viewsCount: number;
}

export function getProductTooltipMeta(product: Product): ProductTooltipMeta {
  const parenMatch = product.name.match(/\(([^)]{6,})\)/);
  const rawTokens = product.specSummary
    ? product.specSummary
        .split(/\s*,\s*|\s*\|\s*/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 2 && s.length <= 44)
    : parenMatch
      ? parenMatch[1]
          .split(/\s*\|\s*|\s+\/\s+|\s+-\s+/)
          .map((s) => s.trim())
          .filter((s) => s.length >= 2 && s.length <= 44)
      : [];

  const flashChips = product.flashSpecs
    ? product.flashSpecs.map((s) => `${s.label}: ${s.value}`)
    : [];

  const specChips =
    flashChips.length > 0 ? flashChips.slice(0, 6) : rawTokens.slice(0, 6);

  const brand = product.brand;
  let warranty = `12–24 Tháng chính hãng ${brand} · Hỗ trợ tận nơi`;
  if (product.categoryId === 'pc-gaming' || product.categoryId === 'pc-ai') {
    warranty = '36 Tháng theo từng linh kiện chính hãng · Hỗ trợ kỹ thuật 24/7';
  } else if (product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong') {
    warranty = `24 Tháng chính hãng ${brand} Việt Nam · Đổi mới 15 ngày đầu`;
  } else if (
    product.categoryId === 'thiet-bi-van-phong' ||
    product.categoryId === 'may-photocopy' ||
    product.categoryId === 'may-in' ||
    product.categoryId === 'may-scan' ||
    product.categoryId === 'may-huy' ||
    product.categoryId === 'hut-am' ||
    product.categoryId === 'ma-vach' ||
    product.categoryId === 'vat-tu-may-in' ||
    product.categoryId === 'vat-tu-may-photo'
  ) {
    warranty = `12 Tháng chính hãng ${brand || 'NSX'} · Miễn phí giao & lắp đặt Hà Nội`;
  } else if (product.categoryId === 'cho-thue') {
    warranty = 'Bảo trì tận nơi suốt thời gian thuê · Miễn phí mực in & vật tư';
  } else if (product.categoryId === 'linh-kien' || product.categoryId === 'man-hinh') {
    warranty = `36 Tháng chính hãng ${brand} · Bảo hành 1 đổi 1 theo quy định hãng`;
  }

  const cleanTitle = product.name.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const detailSummary = product.specSummary
    ? `${cleanTitle}: ${product.specSummary}. Sản phẩm phân phối chính hãng tại ${COMPANY.shortName} với đầy đủ chứng từ CO/CQ và hóa đơn VAT.`
    : specChips.length > 0
      ? `${cleanTitle} trang bị ${specChips.slice(0, 4).join(', ')}, vận hành bền bỉ, đáp ứng tối ưu nhu cầu công việc và giải trí.`
      : `${cleanTitle} phân phối chính hãng tại ${COMPANY.shortName} với hiệu năng ổn định, độ bền cao và đầy đủ chứng từ xuất xứ.`;

  const defaultPromos: string[] = [];
  if (product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong' || product.categoryId === 'apple') {
    defaultPromos.push('Tặng Balo Laptop Quảng Lợi + Chuột không dây & Lót chuột');
  } else if (product.categoryId === 'pc-gaming' || product.categoryId === 'pc-ai' || product.categoryId === 'pc-van-phong') {
    defaultPromos.push('Tặng Bộ Bàn phím + Chuột & Miễn phí cài đặt, test máy 24h');
  } else if (product.categoryId === 'thiet-bi-van-phong') {
    defaultPromos.push('Miễn phí giao hàng, lắp đặt & hướng dẫn sử dụng nội thành Hà Nội');
  } else {
    defaultPromos.push('Ưu đãi giá đại lý tốt nhất · Hỗ trợ lắp đặt & tư vấn kỹ thuật');
  }

  defaultPromos.push('Hỗ trợ trả góp 0% · Đổi mới trong 15 ngày đầu nếu có lỗi NSX');
  defaultPromos.push(`Đầy đủ CO/CQ, xuất hóa đơn VAT · Hotline/Zalo: ${COMPANY.primaryHotline}`);

  const promos =
    product.promos && product.promos.length > 0
      ? [...product.promos.slice(0, 2), `Đầy đủ CO/CQ, hóa đơn VAT · Hotline/Zalo: ${COMPANY.primaryHotline}`]
      : defaultPromos;

  return {
    warranty,
    description: detailSummary,
    specChips,
    promos,
  };
}

export function getDetailedProductContent(product: Product): ProductDetailContent {
  const meta = getProductTooltipMeta(product);
  const cleanTitle = product.name.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const summaryText = product.specSummary || meta.specChips.join(' · ') || cleanTitle;

  const isPhotocopy = product.categoryId === 'may-photocopy' || product.categoryId === 'cho-thue';
  const isPrinter = product.categoryId === 'may-in';
  const isScanner = product.categoryId === 'may-scan';
  const isShredder = product.categoryId === 'may-huy';
  const isDehumidifier = product.categoryId === 'hut-am';
  const isBarcode = product.categoryId === 'ma-vach';
  const isOffice =
    isPhotocopy ||
    isPrinter ||
    isScanner ||
    isShredder ||
    isDehumidifier ||
    isBarcode ||
    product.categoryId === 'vat-tu-may-in' ||
    product.categoryId === 'vat-tu-may-photo' ||
    product.categoryId === 'thiet-bi-van-phong';

  const warrantyMonths =
    product.categoryId === 'pc-gaming' ||
    product.categoryId === 'pc-ai' ||
    product.categoryId === 'linh-kien' ||
    product.categoryId === 'man-hinh'
      ? '36 tháng'
      : product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong'
        ? '24 tháng'
        : '12 tháng';

  const highlights: string[] = [];
  if (product.specSummary) {
    highlights.push(`Chức năng / Thông số chuẩn: ${product.specSummary}`);
  } else if (meta.specChips.length > 0) {
    highlights.push(`Cấu hình nổi bật: ${meta.specChips.slice(0, 4).join(' | ')}`);
  }
  if (isPhotocopy || isPrinter) {
    highlights.push('Khả năng vận hành bền bỉ, hỗ trợ in mạng LAN / đảo mặt tối ưu');
  } else if (product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong') {
    highlights.push('Bảo hành chính hãng · Hỗ trợ đổi mới trong 15 ngày đầu');
  } else {
    highlights.push('Sản phẩm chính hãng 100%, đầy đủ CO/CQ & hóa đơn GTGT (VAT)');
  }

  const rights = [
    'Hàng chính hãng 100%, đầy đủ chứng nhận xuất xứ & chất lượng (CO/CQ)',
    `Bảo hành ${warrantyMonths} theo tiêu chuẩn nhà sản xuất, bảo trì dài hạn`,
    'Miễn phí vận chuyển, lắp đặt và hướng dẫn vận hành nội thành Hà Nội',
  ];

  const promos =
    product.promos && product.promos.length > 0
      ? product.promos
      : isPhotocopy || isPrinter
        ? [
            'Giảm ngay 3-5% vật tư mực in chính hãng khi mua kèm máy',
            'Miễn phí giao hàng, lắp đặt & cài đặt in/scan mạng nội thành Hà Nội',
            'Tặng gói bảo trì định kỳ & hỗ trợ kỹ thuật tận nơi trong 12 tháng',
            'Đầy đủ CO/CQ chứng nhận xuất xứ, chất lượng & hóa đơn GTGT (VAT)',
          ]
        : meta.promos;

  const introParagraphs = isOffice
    ? [
        `${cleanTitle} là giải pháp thiết bị văn phòng chuyên nghiệp được phân phối chính hãng bởi Tổng đại lý Quảng Lợi. Sản phẩm nổi bật với ${summaryText}, giúp tối ưu hóa quy trình xử lý công việc hàng ngày nhanh chóng và tiết kiệm chi phí vận hành.`,
        `Với thiết kế hiện đại, độ ổn định cao cùng khả năng kết nối linh hoạt trong môi trường mạng doanh nghiệp, ${cleanTitle} đáp ứng xuất sắc nhu cầu của văn phòng công ty, cơ quan Nhà nước, trường học và hộ kinh doanh.`,
        `Khi mua hàng tại Công ty TNHH Thương mại và Dịch vụ Quảng Lợi (thành lập từ 2002), quý khách được cam kết sản phẩm chính hãng 100%, đầy đủ chứng từ CO/CQ, hóa đơn VAT và chế độ hỗ trợ kỹ thuật tận nơi nhanh chóng.`,
      ]
    : [
        `${cleanTitle} mang đến hiệu năng mạnh mẽ và thiết kế tinh tế, tích hợp các thông số nổi bật: ${summaryText}. Đây là lựa chọn lý tưởng cho nhu cầu học tập, làm việc chuyên nghiệp, thiết kế đồ họa và giải trí mượt mà.`,
        `Toàn bộ linh kiện và cấu hình được kiểm định nghiêm ngặt theo tiêu chuẩn nhà sản xuất ${product.brand}, đảm bảo độ bền vượt trội, tản nhiệt tối ưu và khả năng nâng cấp linh hoạt lâu dài.`,
        `Sản phẩm được phân phối chính thức tại Tổng đại lý Quảng Lợi với chế độ bảo hành ${warrantyMonths}, đổi mới 15 ngày đầu, hỗ trợ trả góp 0% và giao lắp miễn phí nội thành Hà Nội.`,
      ];

  // Build detailed spec table rows tailored to the product
  const specRows: { label: string; value: string }[] = [
    {
      label: 'Loại sản phẩm',
      value: isPhotocopy
        ? 'Máy photocopy đa chức năng'
        : isPrinter
          ? 'Máy in văn phòng chính hãng'
          : isScanner
            ? 'Máy scan tài liệu chuyên dụng'
            : isShredder
              ? 'Máy hủy tài liệu bảo mật'
              : isDehumidifier
                ? 'Máy hút ẩm / Lọc không khí'
                : isBarcode
                  ? 'Đầu đọc / Máy quét mã vạch'
                  : product.categoryId === 'pc-gaming' || product.categoryId === 'pc-ai'
                    ? 'Máy tính để bàn hiệu năng cao'
                    : product.categoryId === 'man-hinh'
                      ? 'Màn hình hiển thị chuyên dụng'
                      : product.categoryId.startsWith('laptop') || product.categoryId === 'apple'
                        ? 'Máy tính xách tay chính hãng'
                        : 'Thiết bị công nghệ chính hãng',
    },
    { label: 'Thương hiệu', value: product.brand },
    { label: 'Mã sản phẩm (SKU)', value: product.sku },
    { label: 'Chức năng / Cấu hình chuẩn', value: summaryText },
  ];

  // Parse additional specs from parentheses or flashSpecs
  if (product.flashSpecs && product.flashSpecs.length > 0) {
    product.flashSpecs.forEach((sp) => {
      specRows.push({ label: sp.label, value: sp.value });
    });
  } else {
    const parenMatch = product.name.match(/\(([^)]{6,})\)/);
    if (parenMatch) {
      const parts = parenMatch[1]
        .split(/\s*\|\s*|\s*,\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
      const labels = isPhotocopy || isPrinter
        ? ['Chuẩn kết nối / Khổ giấy', 'Tốc độ & Hiệu năng', 'Tính năng mở rộng', 'Thông số bổ sung']
        : ['Bộ vi xử lý / Chuẩn', 'Đồ họa / Bộ nhớ', 'Lưu trữ / Màn hình', 'Hệ điều hành / Màu sắc'];
      parts.slice(0, 4).forEach((val, idx) => {
        specRows.push({
          label: labels[idx] || `Thông số ${idx + 1}`,
          value: val,
        });
      });
    }
  }

  specRows.push(
    { label: 'Xuất xứ', value: product.origin || 'Chính hãng theo tiêu chuẩn NSX' },
    { label: 'Tình trạng kho', value: product.stock },
    { label: 'Chế độ bảo hành', value: meta.warranty },
    { label: 'Chứng từ đi kèm', value: 'Đầy đủ CO, CQ & Hóa đơn GTGT (VAT)' },
  );

  // Deterministic realistic view count per SKU
  let hash = 0;
  for (let i = 0; i < product.sku.length; i++) {
    hash = (hash * 31 + product.sku.charCodeAt(i)) % 1900;
  }
  const viewsCount = 450 + hash;

  return {
    cleanTitle,
    warranty: meta.warranty,
    warrantyMonths,
    highlights,
    rights,
    promos,
    introParagraphs,
    specRows,
    viewsCount,
  };
}
