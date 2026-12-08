import { COMPANY } from '../data/company';
import { Product } from '../types';

export interface ProductTooltipMeta {
  warranty: string;
  description: string;
  specChips: string[];
  promos: string[];
}

export function getProductTooltipMeta(product: Product): ProductTooltipMeta {
  // Extract bracketed spec text like "(AMD Ryzen 7 155 | RTX 3050 4GB | ...)"
  const parenMatch = product.name.match(/\(([^)]{6,})\)/);
  const rawTokens = parenMatch
    ? parenMatch[1]
        .split(/\s*\|\s*|\s*\/\s*|\s+-\s+/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 2 && s.length <= 42)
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
  } else if (product.categoryId === 'thiet-bi-van-phong') {
    warranty = `12 Tháng chính hãng ${brand} · Miễn phí giao & lắp đặt Hà Nội`;
  } else if (product.categoryId === 'linh-kien' || product.categoryId === 'man-hinh') {
    warranty = `36 Tháng chính hãng ${brand} · Bảo hành 1 đổi 1 theo quy định hãng`;
  }

  const cleanTitle = product.name.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const detailSummary =
    specChips.length > 0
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
