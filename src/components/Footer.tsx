import React from 'react';
import { Code2, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/company';
import { t } from '../data/i18n';
import { LOCATIONS } from '../data/locations';
import { SERVICE_GROUPS } from '../data/services';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  onNavigate: (route: string) => void;
  onOpenExport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate, onOpenExport }) => {
  const currentYear = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#062443] text-[#EAF6FC] border-t border-white/10 pb-20 xl:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Column 1: Company Overview */}
          <div className="lg:col-span-3 space-y-4">
            <BrandLogo variant="light" showSubtext size="sm" />
            <p className="text-xs text-[#EAF6FC]/80 leading-relaxed">
              {lang === 'vi' ? COMPANY_INFO.overviewVi : COMPANY_INFO.overviewEn}
            </p>
            <div className="text-xs text-[#06B6D4] font-semibold">
              {lang === 'vi' ? COMPANY_INFO.sloganVi : COMPANY_INFO.sloganEn}
            </div>
          </div>

          {/* Column 2: 6 Service Groups */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display font-bold text-sm text-white">
              {lang === 'vi' ? 'Danh mục dịch vụ' : 'Service Groups'}
            </h2>
            <ul className="space-y-2 text-xs text-[#EAF6FC]/80">
              {SERVICE_GROUPS.map((g) => (
                <li key={g.id}>
                  <a
                    href={`/dich-vu/${g.slug}/`}
                    onClick={(e) => handleLink(e, `/dich-vu/${g.slug}/`)}
                    className="hover:text-[#06B6D4] transition-colors"
                  >
                    {g.order}. {lang === 'vi' ? g.nameVi : g.nameEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Regions */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display font-bold text-sm text-white">
              {lang === 'vi' ? 'Khu vực định hướng' : 'Service Regions'}
            </h2>
            <ul className="space-y-2 text-xs text-[#EAF6FC]/80">
              {LOCATIONS.slice(0, 7).map((loc) => (
                <li key={loc.id}>
                  <a
                    href={`/khu-vuc/${loc.slug}/`}
                    onClick={(e) => handleLink(e, `/khu-vuc/${loc.slug}/`)}
                    className="hover:text-[#06B6D4] transition-colors"
                  >
                    {lang === 'vi' ? loc.nameVi : loc.nameEn}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/khu-vuc/"
                  onClick={(e) => handleLink(e, '/khu-vuc/')}
                  className="text-[#06B6D4] font-semibold hover:underline"
                >
                  {t(lang, 'viewAll')} →
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Useful Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display font-bold text-sm text-white">
              {lang === 'vi' ? 'Liên kết hữu ích' : 'Useful Links'}
            </h2>
            <ul className="space-y-2 text-xs text-[#EAF6FC]/80">
              <li>
                <a href="/gioi-thieu/" onClick={(e) => handleLink(e, '/gioi-thieu/')} className="hover:text-[#06B6D4]">
                  {t(lang, 'navAbout')}
                </a>
              </li>
              <li>
                <a href="/du-an/" onClick={(e) => handleLink(e, '/du-an/')} className="hover:text-[#06B6D4]">
                  {lang === 'vi' ? 'Dự án (Minh họa)' : 'Projects (Demo)'}
                </a>
              </li>
              <li>
                <a href="/tin-tuc/" onClick={(e) => handleLink(e, '/tin-tuc/')} className="hover:text-[#06B6D4]">
                  {t(lang, 'navNews')}
                </a>
              </li>
              <li>
                <a href="/tags/" onClick={(e) => handleLink(e, '/tags/')} className="hover:text-[#06B6D4]">
                  Tags SEO
                </a>
              </li>
              <li>
                <a href="/cau-hoi-thuong-gap/" onClick={(e) => handleLink(e, '/cau-hoi-thuong-gap/')} className="hover:text-[#06B6D4]">
                  {t(lang, 'navFaq')}
                </a>
              </li>
              <li>
                <a href="/chinh-sach-bao-mat/" onClick={(e) => handleLink(e, '/chinh-sach-bao-mat/')} className="hover:text-[#06B6D4]">
                  {lang === 'vi' ? 'Chính sách & Điều khoản' : 'Privacy & Terms'}
                </a>
              </li>
              <li>
                <a href="/kiem-tra-he-thong/" onClick={(e) => handleLink(e, '/kiem-tra-he-thong/')} className="hover:text-[#06B6D4]">
                  {lang === 'vi' ? 'Báo cáo kiểm tra (QA)' : 'QA Audit Report'}
                </a>
              </li>
              <li>
                <a href="/sitemap/" onClick={(e) => handleLink(e, '/sitemap/')} className="hover:text-[#06B6D4]">
                  Sitemap
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenExport}
                  className="inline-flex items-center gap-1 text-[#06B6D4] font-semibold hover:underline cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Xuất Demo HTML / ZIP' : 'Export HTML / ZIP'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Verified Legal & Contact Info */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h2 className="font-display font-bold text-sm text-white">
              {lang === 'vi' ? 'Thông tin liên hệ' : 'Corporate Contact'}
            </h2>
            <div className="font-bold text-white leading-snug">{COMPANY_INFO.legalName}</div>
            <div className="space-y-1.5 text-[#EAF6FC]/85">
              <div>
                <span className="text-[#EAF6FC]/60">{t(lang, 'taxIdLabel')}:</span>{' '}
                <span className="font-mono-data font-semibold text-white">{COMPANY_INFO.taxId}</span>
              </div>
              <div>
                <span className="text-[#EAF6FC]/60">{t(lang, 'representativeLabel')}:</span>{' '}
                <span className="font-semibold text-white">{COMPANY_INFO.representative}</span>
              </div>
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{lang === 'vi' ? COMPANY_INFO.address : COMPANY_INFO.addressEn}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.hotlineHref}
                  className="font-bold text-[#06B6D4] hover:text-white tabular-nums"
                >
                  Hotline: {COMPANY_INFO.hotline}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={COMPANY_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#008DC4] hover:bg-[#06B6D4] hover:text-[#062443] text-white font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zalo</span>
              </a>
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/10 text-white font-semibold transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#EAF6FC]/70">
          <p className="tabular-nums">
            © {currentYear} {COMPANY_INFO.legalName} ({COMPANY_INFO.brandNameEn}).{' '}
            {lang === 'vi' ? 'Bảo lưu mọi quyền.' : 'All rights reserved.'}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/chinh-sach-bao-mat/"
              onClick={(e) => handleLink(e, '/chinh-sach-bao-mat/')}
              className="hover:text-[#06B6D4]"
            >
              {lang === 'vi' ? 'Chính sách bảo mật' : 'Privacy Policy'}
            </a>
            <a
              href="/chinh-sach-bao-mat/"
              onClick={(e) => handleLink(e, '/chinh-sach-bao-mat/')}
              className="hover:text-[#06B6D4]"
            >
              {lang === 'vi' ? 'Điều khoản sử dụng' : 'Terms of Use'}
            </a>
            <a
              href="/chinh-sach-bao-mat/"
              onClick={(e) => handleLink(e, '/chinh-sach-bao-mat/')}
              className="hover:text-[#06B6D4]"
            >
              {lang === 'vi' ? 'Chính sách tiếp nhận dịch vụ' : 'Service Intake Policy'}
            </a>
            <a href="/sitemap/" onClick={(e) => handleLink(e, '/sitemap/')} className="hover:text-[#06B6D4]">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
