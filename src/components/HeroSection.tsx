import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { COMPANY } from '../data/company';
import { ActiveModal } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface HeroSectionProps {
  onSelectCategory: (catId: string, subQuery?: string) => void;
  onOpenModal: (modal: ActiveModal) => void;
}

const HERO_SLIDES = [
  {
    id: 'holiday',
    badge: 'TỪ NGÀY 02/11/2026 ĐẾN HẾT NGÀY 31/12/2026',
    titleLine1: 'MÙA LỄ HỘI',
    titleLine2: 'QUÀ GẤP BỘI',
    bg: 'radial-gradient(circle at 80% 30%, rgba(253, 224, 71, 0.22), transparent 50%), linear-gradient(125deg, #0F172A 0%, #7F1D1D 48%, #DA251D 100%)',
    perks: [
      { label: 'TẶNG MÓC KHÓA & BỘ VỆ SINH', sub: 'Toàn bộ đơn hàng tại Quảng Lợi', value: 'QUÀ TẶNG' },
      { label: 'TẶNG BALO LAPTOP QUẢNG LỢI', sub: 'Đơn hàng từ 8 TRIỆU trở lên', value: 'Trị giá 450K' },
      { label: 'BÌNH GIỮ NHIỆT CAO CẤP', sub: 'Đơn hàng từ 12 TRIỆU trở lên', value: 'Trị giá 350K' },
      { label: 'TẶNG COMBO QUÀ CÔNG NGHỆ', sub: 'Đơn hàng từ 20 TRIỆU trở lên', value: 'Trị giá 800K' },
    ],
    ctaLabel: 'Khám phá ưu đãi ngay',
    actionCat: 'laptop-van-phong',
  },
  {
    id: 'ai-workstation',
    badge: 'TỔNG ĐẠI LÝ CHÍNH HÃNG TỪ 2002 · ĐẦY ĐỦ CO/CQ & VAT',
    titleLine1: 'HẠ TẦNG AI LOCAL',
    titleLine2: 'BỨT PHÁ HIỆU NĂNG',
    bg: 'radial-gradient(circle at 75% 40%, rgba(56, 189, 248, 0.25), transparent 55%), linear-gradient(125deg, #0F172A 0%, #1E293B 52%, #9F1212 100%)',
    perks: [
      { label: 'NVIDIA RTX 5090 / GB10', sub: 'Sẵn sàng chạy LLM Local & Render 3D', value: 'MỚI 2026' },
      { label: 'RAM DDR5 LÊN TỚI 128GB', sub: 'Bảo hành chính hãng tận nơi', value: '36 THÁNG' },
      { label: 'TƯ VẤN DOANH NGHIỆP B2B', sub: 'Chiết khấu dự án & hóa đơn VAT', value: '0913 524 260' },
      { label: 'MIỄN PHÍ GIAO LẮP HÀ NỘI', sub: 'Kỹ thuật viên hỗ trợ 24/7', value: 'MIỄN PHÍ' },
    ],
    ctaLabel: 'Xem PC AI & Workstation',
    actionCat: 'pc-ai',
  },
  {
    id: 'office-print',
    badge: 'CHẤT LƯỢNG DỊCH VỤ - ĐẠO ĐỨC KINH DOANH',
    titleLine1: 'THIẾT BỊ VĂN PHÒNG',
    titleLine2: 'CANON · RICOH · BROTHER',
    bg: 'radial-gradient(circle at 78% 35%, rgba(253, 224, 71, 0.2), transparent 52%), linear-gradient(125deg, #7F1D1D 0%, #DA251D 52%, #0F172A 100%)',
    perks: [
      { label: 'MÁY PHOTOCOPY ĐA NĂNG', sub: 'Ricoh · Fujifilm · Canon chính hãng', value: 'GIÁ ĐẠI LÝ' },
      { label: 'MÁY IN & MÁY SCAN TỐC ĐỘ CAO', sub: 'In đảo mặt tự động, kết nối mạng', value: 'SẴN HÀNG' },
      { label: 'DỊCH VỤ CHO THUÊ & BẢO TRÌ', sub: 'Thay mực & linh kiện tận nơi', value: 'TRỌN GÓI' },
      { label: 'BẢO HÀNH CHÍNH HÃNG', sub: 'Cam kết 100% thiết bị mới nguyên seal', value: '12–24 THÁNG' },
    ],
    ctaLabel: 'Xem Thiết Bị Văn Phòng',
    actionCat: 'thiet-bi-van-phong',
  },
  {
    id: 'gaming-pc',
    badge: 'BUILD PC GAMING QUẢNG LỢI EVO SERIES',
    titleLine1: 'PC GAMING RTX 50',
    titleLine2: 'GIẢM TỚI 30 TRIỆU',
    bg: 'radial-gradient(circle at 75% 40%, rgba(218, 37, 29, 0.45), transparent 60%), linear-gradient(125deg, #090D16 0%, #1E293B 55%, #9F1212 100%)',
    perks: [
      { label: 'RTX 5050 / 5060 / 5060 Ti', sub: 'Cấu hình tối ưu FPS Esports & AAA', value: 'CHÍNH HÃNG' },
      { label: 'TẶNG COMBO PHÍM CHUỘT', sub: 'Kèm bộ tản nhiệt RGB cao cấp', value: 'MIỄN PHÍ' },
      { label: 'LẮP RÁP CHUYÊN NGHIỆP', sub: 'Đi dây gọn đẹp, test stress 24h', value: 'CHUẨN HÃNG' },
      { label: 'TRẢ GÓP 0% LÃI SUẤT', sub: 'Thủ tục nhanh gọn trong 10 phút', value: 'TRẢ GÓP 0%' },
    ],
    ctaLabel: 'Xem ngay PC Gaming',
    actionCat: 'pc-gaming',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectCategory,
  onOpenModal,
}) => {
  const [hoveredCatId, setHoveredCatId] = useState<string | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(t);
  }, []);

  const hoveredCat = CATEGORIES.find((c) => c.id === hoveredCatId) || null;
  const slide = HERO_SLIDES[slideIdx];

  return (
    <>
      {/* Left & Right Sticky Vertical Side Banners on wide desktop */}
      <a
        href="#flash-sale"
        className="side-sticky-banner side-sticky-left"
        onClick={(e) => {
          e.preventDefault();
          onSelectCategory('phan-mem');
        }}
      >
        <div
          className="side-banner-card"
          style={{ background: 'linear-gradient(180deg, #9F1212 0%, #DA251D 55%, #0F172A 100%)' }}
        >
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#FDE047' }}>QUẢNG LỢI</div>
            <div style={{ fontSize: 12, fontWeight: 900, lineHeight: 1.2, marginTop: 6 }}>
              BẢN QUYỀN KHÔNG KHÓ
            </div>
          </div>
          <div
            style={{
              background: '#FDE047',
              color: '#9F1212',
              fontWeight: 900,
              fontSize: 13,
              padding: '6px 4px',
              borderRadius: 6,
              width: '100%',
            }}
          >
            GIẢM 30%
          </div>
          <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.95 }}>
            Office &amp; Win 11 Chính Hãng
          </div>
        </div>
      </a>

      <a
        href="#pc-ai"
        className="side-sticky-banner side-sticky-right"
        onClick={(e) => {
          e.preventDefault();
          onSelectCategory('pc-ai');
        }}
      >
        <div
          className="side-banner-card"
          style={{ background: 'linear-gradient(180deg, #0F172A 0%, #9F1212 60%, #DA251D 100%)' }}
        >
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#FDE047' }}>AI+ STORE</div>
            <div style={{ fontSize: 12, fontWeight: 900, lineHeight: 1.2, marginTop: 6 }}>
              KIẾN TẠO HẠ TẦNG AI
            </div>
          </div>
          <div
            style={{
              background: '#fff',
              color: '#DA251D',
              fontWeight: 900,
              fontSize: 12.5,
              padding: '6px 4px',
              borderRadius: 6,
              width: '100%',
            }}
          >
            GIẢM 2TR
          </div>
          <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.95 }}>
            Quà tặng tới 500K
          </div>
        </div>
      </a>

      <section
        className="hero-grid"
        onMouseLeave={() => setHoveredCatId(null)}
      >
        {/* Left 22-item Category Sidebar */}
        <aside className="category-sidebar" aria-label="Danh mục sản phẩm">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-sidebar-item ${hoveredCatId === cat.id ? 'active' : ''}`}
              onMouseEnter={() => setHoveredCatId(cat.id)}
              onMouseMove={() => {
                if (hoveredCatId !== cat.id) setHoveredCatId(cat.id);
              }}
              onClick={() => onSelectCategory(cat.id)}
            >
              <span className="cat-ico">
                <CategoryIcon iconKey={cat.iconKey} size={14} />
              </span>
              <span className="cat-name">{cat.name}</span>
            </button>
          ))}
        </aside>

        {/* Mega Menu Panel on Hover */}
        {hoveredCat && (
          <div
            className="mega-menu-panel"
            onMouseEnter={() => setHoveredCatId(hoveredCat.id)}
            onMouseLeave={() => setHoveredCatId(null)}
          >
            {hoveredCat.megaMenu.map((col) => (
              <div key={col.title}>
                <h4 className="mega-col-title">
                  {col.title}
                  {col.isNew && <span className="badge-new-pill">NEW</span>}
                </h4>
                <ul className="mega-col-list">
                  {col.links.map((lk) => (
                    <li key={lk.label}>
                      <button
                        type="button"
                        className="mega-col-link"
                        onClick={() => {
                          setHoveredCatId(null);
                          onSelectCategory(lk.catId || hoveredCat.id, lk.query);
                        }}
                      >
                        {lk.label}
                        {lk.isNew && <span className="badge-new-pill">NEW</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Right Hero Banners Container */}
        <div className="hero-banners-area">
          <div className="hero-top-row">
            {/* Center Main Carousel + Dots */}
            <div>
              <div className="hero-slider-box">
                <div className="hero-slide" style={{ background: slide.bg }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        background: 'rgba(255, 255, 255, 0.14)',
                        border: '1px solid rgba(253, 224, 71, 0.45)',
                        padding: '4px 12px',
                        borderRadius: 999,
                        fontSize: 11,
                        fontWeight: 700,
                        color: '#FDE047',
                      }}
                    >
                      <Sparkles size={13} />
                      {slide.badge}
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        background: '#fff',
                        padding: '4px 10px',
                        borderRadius: 999,
                        color: '#DA251D',
                        fontWeight: 900,
                        fontSize: 11,
                      }}
                    >
                      <img src={COMPANY.logo} alt="" style={{ width: 18, height: 18 }} />
                      QUẢNG LỢI
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', margin: '6px 0' }}>
                    <div className="hero-slide-title">
                      {slide.titleLine1}
                      <br />
                      <span style={{ color: '#FDE047' }}>{slide.titleLine2}</span>
                    </div>
                  </div>

                  <div className="hero-perks-grid">
                    {slide.perks.map((pk) => (
                      <div
                        key={pk.label}
                        className="hero-perk-card"
                      >
                        <div>
                          <div style={{ fontSize: 10.5, fontWeight: 800, color: '#9F1212' }}>
                            {pk.label}
                          </div>
                          <div style={{ fontSize: 11, color: '#475569', marginTop: 1 }}>
                            {pk.sub}
                          </div>
                        </div>
                        <span
                          style={{
                            background: '#DA251D',
                            color: '#fff',
                            fontWeight: 900,
                            fontSize: 10.5,
                            padding: '3px 7px',
                            borderRadius: 4,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {pk.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(slide.actionCat)}
                      style={{
                        background: '#FDE047',
                        color: '#9F1212',
                        border: 'none',
                        padding: '7px 20px',
                        borderRadius: 999,
                        fontWeight: 900,
                        fontSize: 12.5,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.28)',
                      }}
                    >
                      {slide.ctaLabel} →
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="hero-arrow-btn"
                  style={{ left: 10 }}
                  aria-label="Slide trước"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="hero-arrow-btn"
                  style={{ right: 10 }}
                  aria-label="Slide tiếp theo"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="hero-dots-bar">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Chuyển slide ${idx + 1}`}
                    className={`hero-dot ${slideIdx === idx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  />
                ))}
              </div>
            </div>

            {/* Right 2 Stacked Promo Cards */}
            <div className="hero-right-stack">
              <button
                type="button"
                className="hero-side-promo"
                style={{
                  background: 'linear-gradient(135deg, #9F1212 0%, #DA251D 55%, #0F172A 100%)',
                }}
                onClick={() => onSelectCategory('laptop-van-phong')}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#FDE047',
                      color: '#9F1212',
                      fontSize: 10,
                      fontWeight: 900,
                      padding: '2px 7px',
                      borderRadius: 4,
                      marginBottom: 6,
                    }}
                  >
                    CHÍNH HÃNG 100%
                  </span>
                  <div style={{ fontSize: 22, fontWeight: 900, color: '#FDE047', lineHeight: 1.05 }}>
                    LAPTOP
                  </div>
                  <div style={{ fontSize: 12, color: '#fff', marginTop: 4 }}>Giá chỉ từ</div>
                  <div
                    style={{
                      marginTop: 4,
                      background: '#fff',
                      color: '#DA251D',
                      fontWeight: 900,
                      fontSize: 16,
                      padding: '3px 10px',
                      borderRadius: 999,
                      display: 'inline-block',
                    }}
                  >
                    12.990K
                  </div>
                </div>
                <img
                  src="./images/products/gaming-laptop.jpg"
                  alt="Laptop chính hãng"
                  style={{
                    width: 112,
                    height: 112,
                    objectFit: 'contain',
                    borderRadius: 8,
                    background: '#fff',
                    padding: 4,
                  }}
                />
              </button>

              <button
                type="button"
                className="hero-side-promo"
                style={{
                  background: 'linear-gradient(135deg, #0F172A 0%, #7F1D1D 60%, #DA251D 100%)',
                }}
                onClick={() => onOpenModal({ type: 'pc-builder' })}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#FDE047',
                      color: '#0F172A',
                      fontSize: 10,
                      fontWeight: 900,
                      padding: '2px 7px',
                      borderRadius: 4,
                      marginBottom: 6,
                    }}
                  >
                    TẶNG BÀN PHÍM CHUỘT
                  </span>
                  <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', lineHeight: 1.05 }}>
                    BUILD PC
                  </div>
                  <div style={{ fontSize: 12, color: '#FDE047', marginTop: 4 }}>Giảm tới</div>
                  <div
                    style={{
                      marginTop: 4,
                      background: '#FDE047',
                      color: '#9F1212',
                      fontWeight: 900,
                      fontSize: 15,
                      padding: '3px 10px',
                      borderRadius: 999,
                      display: 'inline-block',
                    }}
                  >
                    30 TRIỆU
                  </div>
                </div>
                <img
                  src="./images/products/pc-gaming.jpg"
                  alt="Build PC Gaming"
                  style={{
                    width: 112,
                    height: 112,
                    objectFit: 'contain',
                    borderRadius: 8,
                    background: '#fff',
                    padding: 4,
                  }}
                />
              </button>
            </div>
          </div>

          {/* Bottom 3 Promo Cards */}
          <div className="hero-bottom-3">
            <button
              type="button"
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #9F1212 0%, #DA251D 70%, #F59E0B 100%)',
              }}
              onClick={() => onSelectCategory('phan-mem')}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.15 }}>
                  PHẦN MỀM
                  <br />
                  BẢN QUYỀN
                </div>
                <div
                  style={{
                    marginTop: 6,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    background: '#fff',
                    color: '#DA251D',
                    fontWeight: 900,
                    fontSize: 13,
                    padding: '3px 10px',
                    borderRadius: 6,
                  }}
                >
                  <ShieldCheck size={14} />
                  GIẢM TỚI 50%
                </div>
              </div>
              <Gift size={42} color="#FDE047" />
            </button>

            <button
              type="button"
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #0F172A 0%, #9F1212 65%, #DA251D 100%)',
              }}
              onClick={() => onSelectCategory('pc-dong-bo')}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.15, color: '#FDE047' }}>
                  PC ĐỒNG BỘ
                </div>
                <div style={{ fontSize: 11.5, color: '#fff', marginTop: 2 }}>
                  HP · Dell · Asus · Quảng Lợi
                </div>
                <div
                  style={{
                    marginTop: 6,
                    background: '#fff',
                    color: '#9F1212',
                    fontWeight: 900,
                    fontSize: 14,
                    padding: '3px 10px',
                    borderRadius: 6,
                    display: 'inline-block',
                  }}
                >
                  CHỈ TỪ 6.830K
                </div>
              </div>
              <CheckCircle2 size={40} color="#FDE047" />
            </button>

            <button
              type="button"
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #B91C1C 0%, #DA251D 55%, #0F172A 100%)',
              }}
              onClick={() => onSelectCategory('man-hinh')}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.15 }}>
                  MÀN HÌNH
                </div>
                <div style={{ fontSize: 11.5, color: '#FDE047', marginTop: 2 }}>
                  IPS · 144Hz–260Hz · 4K
                </div>
                <div
                  style={{
                    marginTop: 6,
                    background: '#FDE047',
                    color: '#9F1212',
                    fontWeight: 900,
                    fontSize: 14,
                    padding: '3px 10px',
                    borderRadius: 6,
                    display: 'inline-block',
                  }}
                >
                  CHỈ TỪ 1.979K
                </div>
              </div>
              <Truck size={40} color="#fff" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
