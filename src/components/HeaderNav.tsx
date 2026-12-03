import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Globe,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/company';
import { t } from '../data/i18n';
import { LOCATIONS } from '../data/locations';
import { getServicesByGroup, SERVICE_GROUPS } from '../data/services';
import { BrandLogo } from './BrandLogo';

interface HeaderNavProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenBooking: (defaultServiceId?: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  lang,
  onToggleLang,
  currentRoute,
  onNavigate,
  onOpenBooking,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMegaGroupId, setActiveMegaGroupId] = useState(SERVICE_GROUPS[0].id);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    setMegaOpen(false);
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const activeGroup = SERVICE_GROUPS.find((g) => g.id === activeMegaGroupId) || SERVICE_GROUPS[0];
  const activeServices = getServicesByGroup(activeGroup.id);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Scroll Progress Bar */}
      <div className="h-[3px] w-full bg-[#062443]" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#008DC4] to-[#06B6D4] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* SECTION 01: TOP BAR (Hidden on mobile scroll to preserve <=15% sticky height cap) */}
      <div
        className={`bg-[#062443] text-white border-b border-white/10 transition-all duration-200 ${
          scrolled ? 'hidden lg:block py-1.5' : 'py-2'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={COMPANY_INFO.hotlineHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#06B6D4] hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hotline: {COMPANY_INFO.hotline}</span>
            </a>
            <span className="hidden md:inline text-white/30" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline text-[#EAF6FC]/85 truncate max-w-[460px]">
              {lang === 'vi' ? COMPANY_INFO.address : COMPANY_INFO.addressEn}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/lien-he/"
              onClick={(e) => handleLinkClick(e, '/lien-he/')}
              className="hidden sm:inline text-[#EAF6FC]/90 hover:text-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              {t(lang, 'quickContact')}
            </a>
            <a
              href={COMPANY_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#008DC4]/30 hover:bg-[#008DC4]/60 text-white transition-colors whitespace-nowrap shrink-0"
              aria-label="Zalo Lặn Nam Dương"
            >
              <MessageCircle className="w-3 h-3 text-[#06B6D4]" aria-hidden="true" />
              <span>Zalo</span>
            </a>
            <div
              className="inline-flex items-center border border-white/20 rounded overflow-hidden shrink-0"
              role="group"
              aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Language selector'}
            >
              <Globe className="w-3 h-3 mx-1.5 text-[#06B6D4] hidden sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onToggleLang('vi')}
                className={`px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  lang === 'vi' ? 'bg-[#008DC4] text-white' : 'text-[#EAF6FC]/80 hover:text-white'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  lang === 'en' ? 'bg-[#008DC4] text-white' : 'text-[#EAF6FC]/80 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 02: MAIN HEADER */}
      <div
        className={`w-full transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-[#034C81]/15 py-2.5'
            : 'bg-white border-[#034C81]/10 py-3.5'
        }`}
        onMouseLeave={() => {
          setMegaOpen(false);
          setOpenDropdown(null);
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008DC4] rounded"
          >
            <BrandLogo variant="dark" size={scrolled ? 'sm' : 'md'} />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-5 text-[13.5px] font-semibold text-[#062443]"
            aria-label={lang === 'vi' ? 'Menu chính' : 'Primary Navigation'}
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                currentRoute === '/' ? 'text-[#008DC4]' : ''
              }`}
            >
              {t(lang, 'navHome')}
            </a>

            {/* Giới thiệu Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setOpenDropdown('about');
                setMegaOpen(false);
              }}
            >
              <a
                href="/gioi-thieu/"
                onClick={(e) => handleLinkClick(e, '/gioi-thieu/')}
                className={`inline-flex items-center gap-1 hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                  currentRoute.startsWith('/gioi-thieu') || currentRoute.startsWith('/may-moc')
                    ? 'text-[#008DC4]'
                    : ''
                }`}
              >
                <span>{t(lang, 'navAbout')}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-[#034C81]/15 py-2 text-sm font-medium">
                    {[
                      { r: '/gioi-thieu/#tong-quan', vi: 'Tổng quan doanh nghiệp', en: 'Company Overview' },
                      { r: '/gioi-thieu/#tam-nhin', vi: 'Tầm nhìn – Sứ mệnh', en: 'Vision & Mission' },
                      { r: '/gioi-thieu/#gia-tri', vi: 'Giá trị cốt lõi', en: 'Core Values' },
                      { r: '/gioi-thieu/#nhan-su', vi: 'Đội ngũ nhân sự', en: 'Operations Team' },
                      { r: '/may-moc-thiet-bi/', vi: 'Máy móc và thiết bị', en: 'Equipment & Gear' },
                      { r: '/gioi-thieu/#ho-so', vi: 'Hồ sơ năng lực', en: 'Capability Profile' },
                      { r: '/gioi-thieu/#an-toan', vi: 'Chính sách an toàn & chất lượng', en: 'Safety & Quality Policy' },
                    ].map((item) => (
                      <a
                        key={item.r}
                        href={item.r}
                        onClick={(e) => handleLinkClick(e, item.r)}
                        className="block px-4 py-2 text-[#062443] hover:bg-[#EAF6FC] hover:text-[#034C81] transition-colors"
                      >
                        {lang === 'vi' ? item.vi : item.en}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dịch vụ 3-Level Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => {
                setMegaOpen(true);
                setOpenDropdown(null);
              }}
            >
              <a
                href="/dich-vu/"
                onClick={(e) => handleLinkClick(e, '/dich-vu/')}
                className={`inline-flex items-center gap-1 hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                  currentRoute.startsWith('/dich-vu') ? 'text-[#008DC4]' : ''
                }`}
              >
                <span>{t(lang, 'navServices')}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>

            {/* Khu vực Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setOpenDropdown('locations');
                setMegaOpen(false);
              }}
            >
              <a
                href="/khu-vuc/"
                onClick={(e) => handleLinkClick(e, '/khu-vuc/')}
                className={`inline-flex items-center gap-1 hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                  currentRoute.startsWith('/khu-vuc') ? 'text-[#008DC4]' : ''
                }`}
              >
                <span>{t(lang, 'navLocations')}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              {openDropdown === 'locations' && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-[#034C81]/15 py-2 text-sm font-medium max-h-[380px] overflow-y-auto">
                    <div className="px-4 py-1.5 text-[11px] font-semibold text-[#4B6584] border-b border-[#034C81]/10">
                      {lang === 'vi' ? 'Khu vực định hướng SEO' : 'SEO Service Zones'}
                    </div>
                    {LOCATIONS.map((loc) => (
                      <a
                        key={loc.id}
                        href={`/khu-vuc/${loc.slug}/`}
                        onClick={(e) => handleLinkClick(e, `/khu-vuc/${loc.slug}/`)}
                        className="block px-4 py-2 text-[#062443] hover:bg-[#EAF6FC] hover:text-[#034C81] transition-colors"
                      >
                        {lang === 'vi' ? loc.nameVi : loc.nameEn}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="/linh-vuc/"
              onClick={(e) => handleLinkClick(e, '/linh-vuc/')}
              className={`hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                currentRoute.startsWith('/linh-vuc') ? 'text-[#008DC4]' : ''
              }`}
            >
              {t(lang, 'navSectors')}
            </a>

            <a
              href="/du-an/"
              onClick={(e) => handleLinkClick(e, '/du-an/')}
              className={`hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                currentRoute.startsWith('/du-an') ? 'text-[#008DC4]' : ''
              }`}
            >
              {t(lang, 'navProjects')}
            </a>

            {/* Hình ảnh - Video Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setOpenDropdown('media');
                setMegaOpen(false);
              }}
            >
              <a
                href="/video/"
                onClick={(e) => handleLinkClick(e, '/video/')}
                className={`inline-flex items-center gap-1 hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                  currentRoute.startsWith('/video') || currentRoute.startsWith('/thu-vien-hinh-anh')
                    ? 'text-[#008DC4]'
                    : ''
                }`}
              >
                <span>{t(lang, 'navMedia')}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              {openDropdown === 'media' && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-[#034C81]/15 py-2 text-sm font-medium">
                    <a
                      href="/thu-vien-hinh-anh/"
                      onClick={(e) => handleLinkClick(e, '/thu-vien-hinh-anh/')}
                      className="block px-4 py-2 text-[#062443] hover:bg-[#EAF6FC]"
                    >
                      {lang === 'vi' ? 'Thư viện hình ảnh' : 'Photo Gallery'}
                    </a>
                    <a
                      href="/video/"
                      onClick={(e) => handleLinkClick(e, '/video/')}
                      className="block px-4 py-2 text-[#062443] hover:bg-[#EAF6FC]"
                    >
                      {lang === 'vi' ? 'Thư viện Video' : 'Video Library'}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/tin-tuc/"
              onClick={(e) => handleLinkClick(e, '/tin-tuc/')}
              className={`hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                currentRoute.startsWith('/tin-tuc') || currentRoute.startsWith('/tags')
                  ? 'text-[#008DC4]'
                  : ''
              }`}
            >
              {t(lang, 'navNews')}
            </a>

            <a
              href="/cau-hoi-thuong-gap/"
              onClick={(e) => handleLinkClick(e, '/cau-hoi-thuong-gap/')}
              className={`hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                currentRoute.startsWith('/cau-hoi-thuong-gap') ? 'text-[#008DC4]' : ''
              }`}
            >
              {t(lang, 'navFaq')}
            </a>

            <a
              href="/lien-he/"
              onClick={(e) => handleLinkClick(e, '/lien-he/')}
              className={`hover:text-[#008DC4] transition-colors whitespace-nowrap shrink-0 py-1 ${
                currentRoute.startsWith('/lien-he') ? 'text-[#008DC4]' : ''
              }`}
            >
              {t(lang, 'navContact')}
            </a>
          </nav>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#008DC4] hover:bg-[#034C81] text-white text-xs md:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(lang, 'bookConsultation')}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#034C81]/20 text-[#062443] hover:bg-[#EAF6FC] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* 3-Level Desktop Mega Menu Panel */}
        {megaOpen && (
          <div className="hidden xl:block absolute left-0 right-0 top-full bg-white border-b border-[#034C81]/15 shadow-2xl z-50 reveal-enter">
            <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-12 gap-6">
              {/* Level 2: 6 Service Groups */}
              <div className="col-span-4 border-r border-[#034C81]/10 pr-4 space-y-1">
                <div className="px-3 pb-2 text-xs font-semibold text-[#4B6584]">
                  {lang === 'vi' ? '6 Nhóm dịch vụ chính' : '6 Core Service Groups'}
                </div>
                {SERVICE_GROUPS.map((group) => {
                  const isActive = group.id === activeMegaGroupId;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onMouseEnter={() => setActiveMegaGroupId(group.id)}
                      onClick={(e) => handleLinkClick(e, `/dich-vu/${group.slug}/`)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EAF6FC] text-[#034C81]'
                          : 'text-[#062443] hover:bg-[#EAF6FC]/50'
                      }`}
                    >
                      <span>
                        <span className="font-mono-data text-[#008DC4] mr-2">{group.order}.</span>
                        {lang === 'vi' ? group.nameVi : group.nameEn}
                      </span>
                      <ChevronRight className="w-4 h-4 shrink-0 text-[#008DC4]" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              {/* Level 3: Detailed Services of Active Group */}
              <div className="col-span-5 space-y-3">
                <div className="flex items-center justify-between pb-1 border-b border-[#034C81]/10">
                  <span className="text-xs font-semibold text-[#034C81]">
                    {lang === 'vi' ? activeGroup.nameVi : activeGroup.nameEn}
                  </span>
                  <a
                    href={`/dich-vu/${activeGroup.slug}/`}
                    onClick={(e) => handleLinkClick(e, `/dich-vu/${activeGroup.slug}/`)}
                    className="text-xs font-semibold text-[#008DC4] hover:underline whitespace-nowrap"
                  >
                    {t(lang, 'viewDetails')} →
                  </a>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {activeServices.map((srv) => (
                    <a
                      key={srv.id}
                      href={`/dich-vu/${srv.slug}/`}
                      onClick={(e) => handleLinkClick(e, `/dich-vu/${srv.slug}/`)}
                      className="p-2.5 rounded-lg border border-transparent hover:border-[#06B6D4]/40 hover:bg-[#EAF6FC]/60 transition-colors block"
                    >
                      <div className="text-sm font-semibold text-[#062443]">
                        {lang === 'vi' ? srv.nameVi : srv.nameEn}
                      </div>
                      <div className="text-xs text-[#4B6584] line-clamp-1 mt-0.5">
                        {lang === 'vi' ? srv.shortDescVi : srv.shortDescEn}
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Conversion Box inside Mega Menu */}
              <div className="col-span-3 bg-[#062443] text-white rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#06B6D4]">
                    {lang === 'vi' ? 'Trao đổi kỹ thuật & Khảo sát' : 'Technical Survey Desk'}
                  </div>
                  <p className="text-sm font-semibold mt-2 leading-snug">
                    {lang === 'vi'
                      ? 'Cần khảo sát công trình ngầm, tàu biển hoặc trục vớt?'
                      : 'Need an underwater survey, hull check, or salvage plan?'}
                  </p>
                  <p className="text-xs text-[#EAF6FC]/80 mt-2 leading-relaxed">
                    {lang === 'vi'
                      ? 'Liên hệ trực tiếp để gửi bản vẽ, tọa độ và nhận tư vấn phương án.'
                      : 'Share drawings or site coordinates directly for technical review.'}
                  </p>
                </div>
                <div className="space-y-2 mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      onOpenBooking(activeServices[0]?.id);
                    }}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#008DC4] hover:bg-[#06B6D4] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {t(lang, 'bookConsultation')}
                  </button>
                  <a
                    href={COMPANY_INFO.hotlineHref}
                    className="w-full py-2 px-4 rounded-lg border border-white/20 hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
                    <span>{COMPANY_INFO.hotline}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[96px] bottom-0 bg-white z-50 overflow-y-auto border-t border-[#034C81]/15 pb-24">
          <div className="p-4 space-y-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="block px-3 py-2.5 rounded-lg font-semibold text-[#062443] hover:bg-[#EAF6FC]"
            >
              {t(lang, 'navHome')}
            </a>
            <a
              href="/gioi-thieu/"
              onClick={(e) => handleLinkClick(e, '/gioi-thieu/')}
              className="block px-3 py-2.5 rounded-lg font-semibold text-[#062443] hover:bg-[#EAF6FC]"
            >
              {t(lang, 'navAbout')}
            </a>

            {/* Mobile 3-Level Service Accordion */}
            <div className="border border-[#034C81]/15 rounded-xl overflow-hidden">
              <a
                href="/dich-vu/"
                onClick={(e) => handleLinkClick(e, '/dich-vu/')}
                className="flex items-center justify-between px-3 py-2.5 bg-[#EAF6FC] font-bold text-[#034C81]"
              >
                <span>{t(lang, 'navServices')} (6 · 24)</span>
                <span className="text-xs">{t(lang, 'viewAll')}</span>
              </a>
              <div className="divide-y divide-[#034C81]/10">
                {SERVICE_GROUPS.map((group) => {
                  const isOpen = mobileExpandedGroup === group.id;
                  const children = getServicesByGroup(group.id);
                  return (
                    <div key={group.id}>
                      <button
                        type="button"
                        onClick={() => setMobileExpandedGroup(isOpen ? null : group.id)}
                        className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-[#062443]"
                      >
                        <span>
                          {group.order}. {lang === 'vi' ? group.nameVi : group.nameEn}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="bg-[#EAF6FC]/40 px-3 pb-2.5 space-y-1">
                          <a
                            href={`/dich-vu/${group.slug}/`}
                            onClick={(e) => handleLinkClick(e, `/dich-vu/${group.slug}/`)}
                            className="block py-1.5 text-xs font-semibold text-[#008DC4]"
                          >
                            {lang === 'vi' ? '→ Xem trang nhóm dịch vụ' : '→ View group page'}
                          </a>
                          {children.map((srv) => (
                            <a
                              key={srv.id}
                              href={`/dich-vu/${srv.slug}/`}
                              onClick={(e) => handleLinkClick(e, `/dich-vu/${srv.slug}/`)}
                              className="block py-1.5 text-xs text-[#1E3A5F] hover:text-[#008DC4]"
                            >
                              • {lang === 'vi' ? srv.nameVi : srv.nameEn}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {[
              { r: '/khu-vuc/', label: t(lang, 'navLocations') },
              { r: '/linh-vuc/', label: t(lang, 'navSectors') },
              { r: '/du-an/', label: t(lang, 'navProjects') },
              { r: '/may-moc-thiet-bi/', label: lang === 'vi' ? 'Máy móc & Thiết bị' : 'Equipment' },
              { r: '/thu-vien-hinh-anh/', label: lang === 'vi' ? 'Thư viện hình ảnh' : 'Photo Gallery' },
              { r: '/video/', label: 'Video' },
              { r: '/tin-tuc/', label: t(lang, 'navNews') },
              { r: '/tags/', label: 'Tags SEO' },
              { r: '/cau-hoi-thuong-gap/', label: t(lang, 'navFaq') },
              { r: '/lien-he/', label: t(lang, 'navContact') },
            ].map((item) => (
              <a
                key={item.r}
                href={item.r}
                onClick={(e) => handleLinkClick(e, item.r)}
                className="block px-3 py-2.5 rounded-lg font-semibold text-[#062443] hover:bg-[#EAF6FC]"
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full mt-2 py-3 rounded-lg bg-[#008DC4] text-white font-semibold text-sm"
            >
              {t(lang, 'bookConsultation')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
