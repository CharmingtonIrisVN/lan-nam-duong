import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronRight,
  ExternalLink,
  ListChecks,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Search,
  Tag,
} from 'lucide-react';
import {
  CLIENT_SECTORS,
  COMPANY_INFO,
  CORE_VALUES,
  EQUIPMENT_CATEGORIES,
  Language,
  MARITIME_IMAGES,
  SERVICE_WORKFLOW,
} from '../data/company';
import {
  AUDIT_REPORT_ITEMS,
  DEMO_PROJECTS,
  FAQ_ITEMS,
  NEWS_ARTICLES,
  SEO_TAGS,
  SITE_ROUTES_REGISTRY,
  VideoItem,
} from '../data/content';
import { t } from '../data/i18n';
import {
  CURATED_SERVICE_REGION_PAGES,
  getLocationBySlug,
  LOCATIONS,
} from '../data/locations';
import {
  getGroupById,
  getServiceBySlug,
  getServicesByGroup,
  SERVICE_GROUPS,
  SERVICES,
} from '../data/services';
import { BrandLogo } from './BrandLogo';
import { ConsultationForm } from './ConsultationForm';
import { ResilientImage } from './OceanVisuals';

interface InternalPagesProps {
  route: string;
  lang: Language;
  videos: VideoItem[];
  onNavigate: (route: string) => void;
  onOpenBooking: (groupId?: string, serviceId?: string) => void;
  onOpenVideoModal: (video: VideoItem) => void;
  onOpenImageModal: (src: string, caption: string) => void;
}

export const InternalPages: React.FC<InternalPagesProps> = ({
  route,
  lang,
  videos,
  onNavigate,
  onOpenBooking,
  onOpenVideoModal,
  onOpenImageModal,
}) => {
  const [pathOnly, queryString] = route.split('?');
  const cleanPath = pathOnly.replace(/#.*$/, '');
  const segments = cleanPath.split('/').filter(Boolean);
  const query = new URLSearchParams(queryString || '');

  // Local states for interactive inner views
  const [tagSearch, setTagSearch] = useState('');
  const [tagFilter, setTagFilter] = useState('all');
  const [quickQuoteSent, setQuickQuoteSent] = useState<string | null>(null);
  const [qqName, setQqName] = useState('');
  const [qqPhone, setQqPhone] = useState('');
  const [qqNote, setQqNote] = useState('');
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [auditModeFilter, setAuditModeFilter] = useState<'all' | 'real' | 'hybrid' | 'demo'>('all');
  const [localStorageCleared, setLocalStorageCleared] = useState(false);

  const Breadcrumb = ({ items }: { items: { label: string; to?: string }[] }) => (
    <nav aria-label="Breadcrumb" className="text-xs text-[#4B6584] mb-4 flex flex-wrap items-center gap-1.5">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="hover:text-[#008DC4] font-medium"
      >
        {t(lang, 'navHome')}
      </a>
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <ChevronRight className="w-3.5 h-3.5 text-[#008DC4]" aria-hidden="true" />
          {item.to ? (
            <a
              href={item.to}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.to!);
              }}
              className="hover:text-[#008DC4] font-medium"
            >
              {item.label}
            </a>
          ) : (
            <span className="font-semibold text-[#062443]">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );

  // 1. ABOUT PAGE (/gioi-thieu/)
  if (segments[0] === 'gioi-thieu') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-12">
        <Breadcrumb items={[{ label: t(lang, 'navAbout') }]} />

        <div id="tong-quan" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#062443]">
              {COMPANY_INFO.legalName}
            </h1>
            <p className="text-base font-semibold text-[#034C81]">
              {COMPANY_INFO.brandNameEn} · {lang === 'vi' ? COMPANY_INFO.sloganVi : COMPANY_INFO.sloganEn}
            </p>
            <p className="text-sm sm:text-base text-[#1E3A5F] leading-relaxed">
              {lang === 'vi' ? COMPANY_INFO.overviewVi : COMPANY_INFO.overviewEn}
            </p>
            <p className="text-sm sm:text-base text-[#4B6584] leading-relaxed">
              {lang === 'vi' ? COMPANY_INFO.directionVi : COMPANY_INFO.directionEn}
            </p>
          </div>
          <div className="lg:col-span-5 rounded-2xl border border-[#034C81]/15 bg-[#EAF6FC]/60 p-6 space-y-3 text-sm">
            <BrandLogo variant="dark" showSubtext size="md" />
            <div className="pt-3 border-t border-[#034C81]/10 space-y-2">
              <div>
                <strong>{t(lang, 'taxIdLabel')}:</strong>{' '}
                <span className="font-mono-data">{COMPANY_INFO.taxId}</span>
              </div>
              <div>
                <strong>{t(lang, 'representativeLabel')}:</strong> {COMPANY_INFO.representative}
              </div>
              <div>
                <strong>{t(lang, 'addressLabel')}:</strong>{' '}
                {lang === 'vi' ? COMPANY_INFO.address : COMPANY_INFO.addressEn}
              </div>
              <div>
                <strong>Hotline:</strong>{' '}
                <a href={COMPANY_INFO.hotlineHref} className="text-[#008DC4] font-bold tabular-nums">
                  {COMPANY_INFO.hotline}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div id="tam-nhin" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#062443] text-white">
            <h2 className="font-display font-bold text-xl text-[#06B6D4]">
              {lang === 'vi' ? 'Tầm Nhìn' : 'Vision'}
            </h2>
            <p className="mt-2 text-sm text-[#EAF6FC]/90 leading-relaxed">
              {lang === 'vi'
                ? 'Xây dựng đơn vị cung cấp dịch vụ lặn công nghiệp, trục vớt và công trình dưới nước minh bạch về quy trình, chuẩn mực về an toàn và tin cậy đối với chủ tàu, cảng biển và nhà thầu.'
                : 'Establish a transparent, safety-disciplined industrial diving and marine salvage partner trusted by vessel owners, ports, and contractors.'}
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#EAF6FC] border border-[#034C81]/15">
            <h2 className="font-display font-bold text-xl text-[#034C81]">
              {lang === 'vi' ? 'Sứ Mệnh' : 'Mission'}
            </h2>
            <p className="mt-2 text-sm text-[#1E3A5F] leading-relaxed">
              {lang === 'vi'
                ? 'Đưa ra giải pháp kỹ thuật dưới nước sát với hiện trạng thực tế từng công trình, tối ưu chi phí vận hành và đồng hành trách nhiệm đến khi nghiệm thu.'
                : 'Deliver site-accurate underwater engineering solutions that support operational continuity through verified inspection and handover.'}
            </p>
          </div>
        </div>

        <div id="gia-tri" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_VALUES.map((v) => (
            <div key={v.id} className="p-5 rounded-2xl border border-[#034C81]/15 bg-white">
              <h3 className="font-display font-bold text-base text-[#062443]">
                {lang === 'vi' ? v.titleVi : v.titleEn}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#4B6584] leading-relaxed">
                {lang === 'vi' ? v.descVi : v.descEn}
              </p>
            </div>
          ))}
        </div>

        <div id="nhan-su" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-[#034C81]/15 bg-white space-y-3">
            <h2 className="font-display font-bold text-xl text-[#062443]">
              {lang === 'vi' ? 'Đội Ngũ Nhân Sự & Tổ Chức Hiện Trường' : 'Operations & Field Crew Structure'}
            </h2>
            <p className="text-sm text-[#4B6584] leading-relaxed">
              {lang === 'vi'
                ? 'Mỗi đội lặn công trình được bố trí theo vai trò rõ ràng: Chỉ huy lặn mặt nước (Dive Supervisor), thợ lặn chính, thợ lặn dự phòng an toàn (Standby Diver) và kỹ thuật viên vận hành khí nén – ghi hình CCTV. Quy mô nhân sự thực tế được huy động theo từng dự án.'
                : 'Each field team operates with defined roles: Dive Supervisor, working divers, standby safety diver, and topside air/CCTV tender. Exact headcount is mobilized per project scope.'}
            </p>
          </div>

          <div id="ho-so" className="p-6 rounded-2xl border border-[#034C81]/15 bg-white space-y-3">
            <h2 className="font-display font-bold text-xl text-[#062443]">
              {lang === 'vi' ? 'Hồ Sơ Năng Lực & Pháp Lý' : 'Capability Profile & Compliance'}
            </h2>
            <p className="text-sm text-[#4B6584] leading-relaxed">
              {lang === 'vi'
                ? 'Hồ sơ pháp lý chính thức của CÔNG TY TNHH DỊCH VỤ THƯƠNG MẠI LẶN NAM DƯƠNG (MST: 3502594779) và hồ sơ năng lực chi tiết theo từng hạng mục công trình được cung cấp trực tiếp khi Quý khách gửi yêu cầu hoặc liên hệ Hotline 0788424243.'
                : 'Official corporate registration documents and project-specific capability dossiers are provided directly upon client inquiry via Hotline 0788424243.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-4 py-2.5 rounded-lg bg-[#008DC4] text-white text-xs font-semibold cursor-pointer"
            >
              {lang === 'vi' ? 'Yêu cầu gửi Hồ sơ năng lực' : 'Request Capability Dossier'}
            </button>
          </div>
        </div>

        <div id="an-toan" className="p-6 rounded-2xl bg-[#EAF6FC] border border-[#034C81]/15">
          <h2 className="font-display font-bold text-xl text-[#062443]">
            {lang === 'vi' ? 'Chính Sách An Toàn & Chất Lượng' : 'Safety & Quality Policy'}
          </h2>
          <p className="mt-2 text-sm text-[#1E3A5F] leading-relaxed">
            {lang === 'vi'
              ? 'Lặn Nam Dương chỉ tiến hành triển khai lặn khi đáp ứng đầy đủ điều kiện kiểm tra thiết bị trước ca làm việc, xác nhận cô lập nguồn nguy hiểm (máy chính tàu, chân vịt mũi, van hút nước, nguồn điện) và đảm bảo đường truyền liên lạc mặt nước – thợ lặn thông suốt. Chúng tôi không tự công bố các chứng chỉ quốc tế khi chưa có tài liệu xác thực kèm theo.'
              : 'Diving operations proceed only after pre-dive gear checks, verified mechanical/electrical lockout of hazards, and continuous surface-to-diver communication. Only verified certifications held by the enterprise are published.'}
          </p>
        </div>
      </div>
    );
  }

  // 2. ALL SERVICES DIRECTORY (/dich-vu/)
  if (segments[0] === 'dich-vu' && segments.length === 1) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <Breadcrumb items={[{ label: t(lang, 'navServices') }]} />
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#062443]">
          {lang === 'vi' ? 'Hệ Thống 6 Nhóm & 24 Dịch Vụ Chi Tiết' : '6 Service Groups & 24 Detailed Scopes'}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#4B6584] max-w-3xl">
          {lang === 'vi'
            ? 'Mỗi nhóm dịch vụ và từng hạng mục kỹ thuật đều có trang chi tiết riêng, quy trình thực hiện và biểu mẫu tiếp nhận khảo sát.'
            : 'Each service group and specialized scope maintains its own detailed specification page, workflow, and survey intake form.'}
        </p>

        <div className="mt-8 space-y-10">
          {SERVICE_GROUPS.map((grp) => {
            const list = getServicesByGroup(grp.id);
            return (
              <section key={grp.id} className="rounded-2xl border border-[#034C81]/15 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#034C81]/10">
                  <div>
                    <span className="font-mono-data text-xs font-bold text-[#008DC4]">
                      {lang === 'vi' ? `NHÓM ${grp.order}` : `GROUP ${grp.order}`}
                    </span>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-[#062443]">
                      {lang === 'vi' ? grp.nameVi : grp.nameEn}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/dich-vu/${grp.slug}/`)}
                    className="px-4 py-2 rounded-lg bg-[#034C81] text-white text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'vi' ? 'Trang danh mục nhóm' : 'Group Overview'} →
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {list.map((srv) => (
                    <article
                      key={srv.id}
                      className="p-4 rounded-xl bg-[#EAF6FC]/55 border border-[#034C81]/12 flex flex-col justify-between cyan-hover-card"
                    >
                      <div>
                        <h3 className="font-display font-bold text-base text-[#062443]">
                          {lang === 'vi' ? srv.nameVi : srv.nameEn}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#4B6584] leading-relaxed">
                          {lang === 'vi' ? srv.shortDescVi : srv.shortDescEn}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/dich-vu/${srv.slug}/`)}
                        className="mt-4 text-left text-xs font-bold text-[#008DC4] hover:text-[#034C81] cursor-pointer"
                      >
                        {t(lang, 'viewDetails')} →
                      </button>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // 3 & 3B. SERVICE GROUP PAGE (/dich-vu/<group-slug>/) & GROUP + REGION (/dich-vu/<group-slug>/<region-slug>/)
  const matchedGroupOnly =
    segments[0] === 'dich-vu' && (segments.length === 2 || segments.length === 3)
      ? getGroupById(segments[1])
      : undefined;
  const matchedGroupRegion =
    matchedGroupOnly && segments.length === 3 ? getLocationBySlug(segments[2]) : undefined;

  if (matchedGroupOnly && (segments.length === 2 || matchedGroupRegion)) {
    const group = matchedGroupOnly;
    const children = getServicesByGroup(group.id);
    const curatedMeta = matchedGroupRegion
      ? CURATED_SERVICE_REGION_PAGES.find(
          (c) => c.serviceSlug === group.slug && c.locationSlug === matchedGroupRegion.slug,
        )
      : undefined;

    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10 md:py-14">
        <Breadcrumb
          items={[
            { label: t(lang, 'navServices'), to: '/dich-vu/' },
            ...(matchedGroupRegion
              ? [
                  { label: lang === 'vi' ? group.nameVi : group.nameEn, to: `/dich-vu/${group.slug}/` },
                  {
                    label: `${lang === 'vi' ? group.nameVi : group.nameEn} (${
                      lang === 'vi' ? matchedGroupRegion.nameVi : matchedGroupRegion.nameEn
                    })`,
                  },
                ]
              : [{ label: lang === 'vi' ? group.nameVi : group.nameEn }]),
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT SIDEBAR: Service Groups & Regions */}
          <aside className="lg:col-span-3 space-y-5 order-2 lg:order-1">
            <div className="rounded-2xl border border-[#034C81]/15 bg-white p-4">
              <h2 className="font-display font-bold text-sm text-[#062443] pb-2.5 border-b border-[#034C81]/10">
                {lang === 'vi' ? '6 Nhóm Dịch Vụ Chính' : '6 Core Service Groups'}
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs">
                {SERVICE_GROUPS.map((grp) => (
                  <li key={grp.id}>
                    <a
                      href={`/dich-vu/${grp.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/dich-vu/${grp.slug}/`);
                      }}
                      className={`block px-2.5 py-1.5 rounded-lg transition-colors ${
                        grp.id === group.id
                          ? 'bg-[#034C81] text-white font-semibold'
                          : 'text-[#062443] hover:bg-[#EAF6FC]'
                      }`}
                    >
                      {grp.order}. {lang === 'vi' ? grp.nameVi : grp.nameEn}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#034C81]/15 bg-[#EAF6FC]/60 p-4">
              <h2 className="font-display font-bold text-sm text-[#062443] mb-2.5">
                {lang === 'vi' ? 'Xem nhóm dịch vụ theo khu vực' : 'Filter Group by Region'}
              </h2>
              <div className="space-y-1.5 text-xs">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onNavigate(`/dich-vu/${group.slug}/${loc.slug}/`)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      matchedGroupRegion?.id === loc.id
                        ? 'bg-[#008DC4] text-white font-semibold'
                        : 'bg-white text-[#062443] hover:bg-[#008DC4]/10'
                    }`}
                  >
                    {lang === 'vi' ? loc.nameVi : loc.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#062443] text-white p-4 space-y-3">
              <div className="text-xs font-semibold text-[#06B6D4]">
                {lang === 'vi' ? 'Tư vấn kỹ thuật trực tiếp' : 'Direct Engineering Desk'}
              </div>
              <a
                href={COMPANY_INFO.hotlineHref}
                className="flex items-center gap-2 text-base font-bold text-white tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#06B6D4]" />
                <span>{COMPANY_INFO.hotline}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenBooking(group.id)}
                className="w-full py-2.5 rounded-lg bg-[#008DC4] hover:bg-[#06B6D4] text-white text-xs font-semibold cursor-pointer"
              >
                {t(lang, 'bookConsultation')}
              </button>
            </div>
          </aside>

          {/* MAIN GROUP CONTENT */}
          <div className="lg:col-span-9 order-1 lg:order-2">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center mb-8">
              <div className="lg:col-span-7">
                <div className="font-mono-data text-xs font-bold text-[#008DC4]">
                  {lang === 'vi' ? `Nhóm dịch vụ ${group.order}` : `Service Group ${group.order}`}
                  {matchedGroupRegion && ` · ${lang === 'vi' ? matchedGroupRegion.nameVi : matchedGroupRegion.nameEn}`}
                </div>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#062443] mt-1">
                  {matchedGroupRegion
                    ? lang === 'vi'
                      ? `${group.nameVi} tại ${matchedGroupRegion.nameVi}`
                      : `${group.nameEn} in ${matchedGroupRegion.nameEn}`
                    : lang === 'vi'
                    ? group.nameVi
                    : group.nameEn}
                </h1>
                <p className="mt-3 text-base text-[#1E3A5F] leading-relaxed">
                  {curatedMeta
                    ? lang === 'vi'
                      ? curatedMeta.metaDescVi
                      : curatedMeta.metaDescEn
                    : lang === 'vi'
                    ? group.shortDescVi
                    : group.shortDescEn}
                </p>
                {matchedGroupRegion && (
                  <p className="mt-3 text-xs text-[#034C81] bg-[#EAF6FC] p-3.5 rounded-xl border border-[#034C81]/10">
                    {lang === 'vi' ? matchedGroupRegion.scopeNoteVi : matchedGroupRegion.scopeNoteEn}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(group.id)}
                    className="px-5 py-2.5 rounded-lg bg-[#008DC4] text-white text-sm font-semibold cursor-pointer"
                  >
                    {t(lang, 'bookConsultation')}
                  </button>
                  <a
                    href={COMPANY_INFO.hotlineHref}
                    className="px-5 py-2.5 rounded-lg border border-[#034C81]/25 text-[#034C81] text-sm font-semibold tabular-nums"
                  >
                    Hotline: {COMPANY_INFO.hotline}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 h-64 rounded-2xl overflow-hidden border border-[#034C81]/15">
                <ResilientImage
                  src={matchedGroupRegion ? matchedGroupRegion.image : group.image}
                  alt={lang === 'vi' ? group.nameVi : group.nameEn}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <h2 className="font-display font-bold text-2xl text-[#062443] mb-5">
              {lang === 'vi' ? 'Các dịch vụ chi tiết trong nhóm' : 'Detailed Services in This Group'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {children.map((srv) => (
                <article
                  key={srv.id}
                  className="rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden flex flex-col justify-between cyan-hover-card"
                >
                  <div>
                    <div className="h-44 overflow-hidden bg-[#062443]">
                      <ResilientImage
                        src={srv.image}
                        alt={lang === 'vi' ? srv.nameVi : srv.nameEn}
                        className="w-full h-full object-cover hover-zoom-img"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-bold text-lg text-[#062443]">
                        {lang === 'vi' ? srv.nameVi : srv.nameEn}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#4B6584] leading-relaxed">
                        {lang === 'vi' ? srv.overviewVi : srv.overviewEn}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-[#034C81]/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          matchedGroupRegion
                            ? `/dich-vu/${srv.slug}/${matchedGroupRegion.slug}/`
                            : `/dich-vu/${srv.slug}/`,
                        )
                      }
                      className="text-sm font-bold text-[#008DC4] hover:text-[#034C81] cursor-pointer"
                    >
                      {t(lang, 'viewDetails')} →
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(group.id, srv.id)}
                      className="text-xs font-semibold text-[#034C81] hover:underline cursor-pointer"
                    >
                      {t(lang, 'requestQuote')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. SERVICE DETAIL PAGE (3-COLUMN ARCHITECTURE: 22% / 56% / 22%) & SERVICE + REGION PAGE
  const matchedService =
    segments[0] === 'dich-vu' && (segments.length === 2 || segments.length === 3)
      ? getServiceBySlug(segments[1] || '')
      : undefined;
  const matchedRegionForService =
    segments[0] === 'dich-vu' && segments.length === 3
      ? getLocationBySlug(segments[2])
      : query.get('khu-vuc')
      ? getLocationBySlug(query.get('khu-vuc')!)
      : undefined;

  if (matchedService && (segments.length === 2 || matchedRegionForService)) {
    const parentGroup = getGroupById(matchedService.groupId)!;
    const siblingServices = getServicesByGroup(matchedService.groupId).filter(
      (s) => s.id !== matchedService.id,
    );
    const relatedArticles = NEWS_ARTICLES.slice(0, 3);
    const relatedProjects = DEMO_PROJECTS.slice(0, 2);
    const relatedFaqs = FAQ_ITEMS.filter((f) => f.groupId === matchedService.groupId).slice(0, 4);

    const handleQuickQuoteSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!qqName.trim() || !/^\+?\d{9,14}$/.test(qqPhone.replace(/[\s.-]/g, ''))) {
        return;
      }
      const refCode = `ND-QQ-${Math.floor(1000 + Math.random() * 9000)}`;
      try {
        const prev = JSON.parse(localStorage.getItem('nd_demo_quick_quotes') || '[]');
        prev.unshift({
          refCode,
          service: matchedService.nameVi,
          name: qqName,
          phone: qqPhone,
          note: qqNote,
          at: new Date().toISOString(),
        });
        localStorage.setItem('nd_demo_quick_quotes', JSON.stringify(prev.slice(0, 15)));
      } catch {
        // Ignore storage error
      }
      setQuickQuoteSent(refCode);
    };

    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 md:py-12">
        <Breadcrumb
          items={[
            { label: t(lang, 'navServices'), to: '/dich-vu/' },
            { label: lang === 'vi' ? parentGroup.nameVi : parentGroup.nameEn, to: `/dich-vu/${parentGroup.slug}/` },
            {
              label: matchedRegionForService
                ? `${lang === 'vi' ? matchedService.nameVi : matchedService.nameEn} (${
                    lang === 'vi' ? matchedRegionForService.nameVi : matchedRegionForService.nameEn
                  })`
                : lang === 'vi'
                ? matchedService.nameVi
                : matchedService.nameEn,
            },
          ]}
        />

        {/* Mobile Left Sidebar Accordion Toggle */}
        <div className="lg:hidden mb-4">
          <button
            type="button"
            onClick={() => setMobileLeftOpen((v) => !v)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#EAF6FC] border border-[#034C81]/20 text-xs font-bold text-[#034C81] flex items-center justify-between cursor-pointer"
          >
            <span>{lang === 'vi' ? 'Danh mục 6 nhóm & 24 dịch vụ' : 'Browse 6 Groups & 24 Services'}</span>
            <span>{mobileLeftOpen ? '−' : '+'}</span>
          </button>
        </div>

        {/* 3-COLUMN DESKTOP GRID: 22% / 56% / 22% */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR (~22% -> 3 cols on 12-col grid, styled cleanly) */}
          <aside className={`lg:col-span-3 space-y-5 ${mobileLeftOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="rounded-2xl border border-[#034C81]/15 bg-white p-4">
              <h2 className="font-display font-bold text-sm text-[#062443] pb-2.5 border-b border-[#034C81]/10">
                {lang === 'vi' ? 'Danh mục dịch vụ 3 cấp' : '3-Level Service Directory'}
              </h2>
              <div className="mt-3 space-y-3 text-xs">
                {SERVICE_GROUPS.map((grp) => {
                  const list = getServicesByGroup(grp.id);
                  const isCurrentGrp = grp.id === matchedService.groupId;
                  return (
                    <div key={grp.id}>
                      <a
                        href={`/dich-vu/${grp.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/dich-vu/${grp.slug}/`);
                        }}
                        className={`font-bold block py-1 ${
                          isCurrentGrp ? 'text-[#008DC4]' : 'text-[#062443] hover:text-[#008DC4]'
                        }`}
                      >
                        {grp.order}. {lang === 'vi' ? grp.nameVi : grp.nameEn}
                      </a>
                      {isCurrentGrp && (
                        <ul className="pl-3 mt-1 space-y-1 border-l border-[#008DC4]/30">
                          {list.map((s) => (
                            <li key={s.id}>
                              <a
                                href={`/dich-vu/${s.slug}/`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(`/dich-vu/${s.slug}/`);
                                }}
                                className={`block py-1 ${
                                  s.id === matchedService.id
                                    ? 'font-bold text-[#034C81]'
                                    : 'text-[#4B6584] hover:text-[#008DC4]'
                                }`}
                              >
                                {lang === 'vi' ? s.nameVi : s.nameEn}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#034C81]/15 bg-[#EAF6FC]/60 p-4">
              <h2 className="font-display font-bold text-sm text-[#062443] mb-2.5">
                {lang === 'vi' ? 'Xem dịch vụ theo khu vực SEO' : 'View Service by Region'}
              </h2>
              <div className="space-y-1.5 text-xs">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onNavigate(`/dich-vu/${matchedService.slug}/${loc.slug}/`)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      matchedRegionForService?.id === loc.id
                        ? 'bg-[#034C81] text-white font-semibold'
                        : 'bg-white text-[#062443] hover:bg-[#008DC4]/10'
                    }`}
                  >
                    {lang === 'vi' ? loc.nameVi : loc.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#062443] text-white p-4 space-y-3">
              <div className="text-xs font-semibold text-[#06B6D4]">
                {lang === 'vi' ? 'Trao đổi trực tiếp' : 'Direct Engineering Desk'}
              </div>
              <a
                href={COMPANY_INFO.hotlineHref}
                className="flex items-center gap-2 text-base font-bold text-white tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#06B6D4]" />
                <span>{COMPANY_INFO.hotline}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenBooking(matchedService.groupId, matchedService.id)}
                className="w-full py-2.5 rounded-lg bg-[#008DC4] hover:bg-[#06B6D4] text-white text-xs font-semibold cursor-pointer"
              >
                {t(lang, 'bookConsultation')}
              </button>
            </div>
          </aside>

          {/* CENTER MAIN CONTENT (~56% -> 6 cols) */}
          <article className="lg:col-span-6 space-y-7 bg-white rounded-2xl border border-[#034C81]/15 p-5 sm:p-7">
            <header>
              <div className="text-xs font-semibold text-[#008DC4]">
                {lang === 'vi' ? parentGroup.nameVi : parentGroup.nameEn}
                {matchedRegionForService && (
                  <span>
                    {' · '}
                    {lang === 'vi' ? matchedRegionForService.nameVi : matchedRegionForService.nameEn}
                  </span>
                )}
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443] mt-1">
                {matchedRegionForService
                  ? lang === 'vi'
                    ? `${matchedService.nameVi} tại ${matchedRegionForService.nameVi}`
                    : `${matchedService.nameEn} in ${matchedRegionForService.nameEn}`
                  : lang === 'vi'
                  ? matchedService.nameVi
                  : matchedService.nameEn}
              </h1>
              {matchedRegionForService && (
                <p className="mt-2 text-xs text-[#034C81] bg-[#EAF6FC] p-3 rounded-lg">
                  {lang === 'vi' ? matchedRegionForService.scopeNoteVi : matchedRegionForService.scopeNoteEn}
                </p>
              )}
            </header>

            <div className="h-64 sm:h-72 rounded-xl overflow-hidden border border-[#034C81]/10">
              <ResilientImage
                src={matchedService.image}
                alt={lang === 'vi' ? matchedService.nameVi : matchedService.nameEn}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm sm:text-base text-[#1E3A5F] leading-relaxed">
              {lang === 'vi' ? matchedService.overviewVi : matchedService.overviewEn}
            </p>

            {/* Automatic Table of Contents */}
            <div className="p-4 rounded-xl bg-[#EAF6FC]/70 border border-[#034C81]/12">
              <div className="flex items-center gap-2 text-xs font-bold text-[#034C81] mb-2">
                <ListChecks className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Mục lục nội dung' : 'Table of Contents'}</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#062443]">
                <li><a href="#truong-hop" className="hover:text-[#008DC4]">1. {lang === 'vi' ? 'Các trường hợp cần sử dụng' : 'When Required'}</a></li>
                <li><a href="#pham-vi" className="hover:text-[#008DC4]">2. {lang === 'vi' ? 'Phạm vi công việc' : 'Scope of Work'}</a></li>
                <li><a href="#quy-trinh" className="hover:text-[#008DC4]">3. {lang === 'vi' ? 'Quy trình thực hiện' : 'Execution Workflow'}</a></li>
                <li><a href="#bao-gia" className="hover:text-[#008DC4]">4. {lang === 'vi' ? 'Yếu tố ảnh hưởng báo giá' : 'Quotation Factors'}</a></li>
                <li><a href="#khao-sat" className="hover:text-[#008DC4]">5. {lang === 'vi' ? 'Thông tin cần trước khảo sát' : 'Pre-Survey Prep'}</a></li>
                <li><a href="#faq-srv" className="hover:text-[#008DC4]">6. {lang === 'vi' ? 'Câu hỏi liên quan' : 'Related FAQ'}</a></li>
              </ul>
            </div>

            <section id="truong-hop" className="space-y-2.5">
              <h2 className="font-display font-bold text-xl text-[#062443]">
                {lang === 'vi' ? '1. Các trường hợp cần sử dụng dịch vụ' : '1. When This Service Is Required'}
              </h2>
              <ul className="space-y-2 text-sm text-[#1E3A5F]">
                {(lang === 'vi' ? matchedService.casesVi : matchedService.casesEn).map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#008DC4] shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="pham-vi" className="space-y-2.5">
              <h2 className="font-display font-bold text-xl text-[#062443]">
                {lang === 'vi' ? '2. Phạm vi công việc thực hiện' : '2. Scope of Work'}
              </h2>
              <ul className="space-y-2 text-sm text-[#1E3A5F]">
                {(lang === 'vi' ? matchedService.scopeVi : matchedService.scopeEn).map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#008DC4] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="quy-trinh" className="space-y-2.5">
              <h2 className="font-display font-bold text-xl text-[#062443]">
                {lang === 'vi' ? '3. Quy trình thực hiện đề xuất' : '3. Proposed Execution Steps'}
              </h2>
              <ol className="space-y-2 text-sm text-[#1E3A5F]">
                {(lang === 'vi' ? matchedService.processVi : matchedService.processEn).map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-mono-data font-bold text-[#008DC4] shrink-0">0{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section id="bao-gia" className="space-y-2.5">
              <h2 className="font-display font-bold text-xl text-[#062443]">
                {lang === 'vi' ? '4. Các yếu tố ảnh hưởng đến báo giá' : '4. Factors Affecting Quotation'}
              </h2>
              <ul className="space-y-2 text-sm text-[#1E3A5F]">
                {(lang === 'vi' ? matchedService.pricingFactorsVi : matchedService.pricingFactorsEn).map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#034C81] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#4B6584] pt-1">
                {lang === 'vi'
                  ? 'Lưu ý: Báo giá và tiến độ chính thức được xác định sau khi tiếp nhận thông tin công trình và/hoặc khảo sát hiện trạng thực tế.'
                  : 'Note: Firm pricing and duration are issued only after technical review and/or on-site survey.'}
              </p>
            </section>

            <section id="khao-sat" className="space-y-2.5">
              <h2 className="font-display font-bold text-xl text-[#062443]">
                {lang === 'vi' ? '5. Yêu cầu chuẩn bị trước khi khảo sát' : '5. Pre-Survey Information Requirements'}
              </h2>
              <ul className="space-y-2 text-sm text-[#1E3A5F]">
                {(lang === 'vi' ? matchedService.surveyReqVi : matchedService.surveyReqEn).map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#008DC4] shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Video Slot */}
            <section className="p-4 rounded-xl bg-[#062443] text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#06B6D4]">
                  {lang === 'vi' ? 'Video minh họa hạng mục' : 'Related Operations Video'}
                </div>
                <div className="text-sm font-bold mt-0.5">
                  {lang === 'vi' ? videos[0].titleVi : videos[0].titleEn}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenVideoModal(videos[0])}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#008DC4] text-white text-xs font-semibold cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Mở Video' : 'Open Video'}</span>
              </button>
            </section>

            {/* Related FAQ */}
            <section id="faq-srv" className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#062443]">
                {lang === 'vi' ? '6. Câu hỏi thường gặp liên quan' : '6. Related Questions'}
              </h2>
              <div className="space-y-2">
                {relatedFaqs.map((f) => (
                  <div key={f.id} className="p-3.5 rounded-xl bg-[#EAF6FC]/55 border border-[#034C81]/10">
                    <div className="text-sm font-bold text-[#062443]">
                      {lang === 'vi' ? f.questionVi : f.questionEn}
                    </div>
                    <p className="mt-1 text-xs text-[#1E3A5F] leading-relaxed">
                      {lang === 'vi' ? f.answerVi : f.answerEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SEO Tags */}
            <div className="pt-4 border-t border-[#034C81]/10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#4B6584]">Tags:</span>
              {(lang === 'vi' ? matchedService.tagsVi : matchedService.tagsEn).map((tg) => {
                const matchedTagRec = SEO_TAGS.find(
                  (tRec) =>
                    tRec.name.toLowerCase() === tg.toLowerCase() ||
                    tRec.primaryKeyword.toLowerCase() === tg.toLowerCase() ||
                    tRec.slug === matchedService.slug,
                );
                return (
                  <button
                    key={tg}
                    type="button"
                    onClick={() =>
                      onNavigate(
                        matchedTagRec
                          ? `/tags/${matchedTagRec.slug}/`
                          : `/tim-kiem/?q=${encodeURIComponent(tg)}`,
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EAF6FC] text-xs font-medium text-[#034C81] hover:bg-[#008DC4] hover:text-white transition-colors cursor-pointer"
                  >
                    <Tag className="w-3 h-3" />
                    <span>{tg}</span>
                  </button>
                );
              })}
            </div>

            {/* Sibling Related Services */}
            <section className="pt-4 border-t border-[#034C81]/10">
              <h3 className="font-display font-bold text-base text-[#062443] mb-3">
                {lang === 'vi' ? 'Dịch vụ liên quan cùng nhóm' : 'Related Services in Group'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {siblingServices.map((sib) => (
                  <button
                    key={sib.id}
                    type="button"
                    onClick={() => onNavigate(`/dich-vu/${sib.slug}/`)}
                    className="p-3 rounded-xl border border-[#034C81]/15 text-left hover:border-[#008DC4] transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-bold text-[#062443]">
                      {lang === 'vi' ? sib.nameVi : sib.nameEn}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </article>

          {/* RIGHT SIDEBAR (~22% -> 3 cols) */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="rounded-2xl border border-[#008DC4]/30 bg-white p-4 shadow-sm">
              <h2 className="font-display font-bold text-sm text-[#062443] mb-1">
                {lang === 'vi' ? 'Yêu cầu báo giá nhanh' : 'Quick Quote Request'}
              </h2>
              <p className="text-[11px] text-[#4B6584] mb-3">
                {lang === 'vi' ? 'Chế độ demo lưu cục bộ trình duyệt.' : 'Browser-local demo mode.'}
              </p>
              {quickQuoteSent ? (
                <div className="p-3 rounded-lg bg-[#EAF6FC] text-xs text-[#034C81] space-y-1.5">
                  <div className="font-bold">Mã: {quickQuoteSent}</div>
                  <div>{lang === 'vi' ? 'Đã lưu trên trình duyệt (Demo).' : 'Saved locally (Demo).'}</div>
                  <button
                    type="button"
                    onClick={() => setQuickQuoteSent(null)}
                    className="text-[#008DC4] font-semibold underline cursor-pointer"
                  >
                    {lang === 'vi' ? 'Gửi lại' : 'Reset'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickQuoteSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    required
                    value={qqName}
                    onChange={(e) => setQqName(e.target.value)}
                    placeholder={lang === 'vi' ? 'Họ và tên *' : 'Your Name *'}
                    className="w-full h-9 px-3 rounded-lg border border-[#034C81]/20 text-xs"
                  />
                  <input
                    type="tel"
                    required
                    value={qqPhone}
                    onChange={(e) => setQqPhone(e.target.value)}
                    placeholder={lang === 'vi' ? 'Số điện thoại *' : 'Phone *'}
                    className="w-full h-9 px-3 rounded-lg border border-[#034C81]/20 text-xs tabular-nums"
                  />
                  <textarea
                    rows={2}
                    value={qqNote}
                    onChange={(e) => setQqNote(e.target.value)}
                    placeholder={lang === 'vi' ? 'Địa điểm / nhu cầu...' : 'Site / scope...'}
                    className="w-full p-2.5 rounded-lg border border-[#034C81]/20 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-[#008DC4] hover:bg-[#034C81] text-white text-xs font-bold cursor-pointer"
                  >
                    {t(lang, 'requestQuote')}
                  </button>
                </form>
              )}

              <div className="mt-4 pt-3 border-t border-[#034C81]/10 space-y-2">
                <a
                  href={COMPANY_INFO.hotlineHref}
                  className="w-full py-2 px-3 rounded-lg bg-[#062443] text-white text-xs font-semibold flex items-center justify-center gap-1.5 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#06B6D4]" />
                  <span>{COMPANY_INFO.hotline}</span>
                </a>
                <a
                  href={COMPANY_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-lg border border-[#034C81]/20 text-[#034C81] text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#008DC4]" />
                  <span>Zalo Nam Dương</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#034C81]/15 bg-white p-4">
              <h3 className="font-display font-bold text-sm text-[#062443] mb-2.5">
                {lang === 'vi' ? 'Bài viết liên quan' : 'Related Articles'}
              </h3>
              <ul className="space-y-2.5 text-xs">
                {relatedArticles.map((a) => (
                  <li key={a.id}>
                    <a
                      href={`/tin-tuc/${a.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/tin-tuc/${a.slug}/`);
                      }}
                      className="font-medium text-[#1E3A5F] hover:text-[#008DC4] block leading-snug"
                    >
                      {lang === 'vi' ? a.titleVi : a.titleEn}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#034C81]/15 bg-white p-4">
              <h3 className="font-display font-bold text-sm text-[#062443] mb-2.5">
                {lang === 'vi' ? 'Hồ sơ mẫu liên quan' : 'Sample Profiles'}
              </h3>
              <ul className="space-y-2 text-xs">
                {relatedProjects.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`/du-an/${p.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/du-an/${p.slug}/`);
                      }}
                      className="text-[#034C81] hover:underline block font-medium"
                    >
                      {lang === 'vi' ? p.titleVi : p.titleEn}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // 5. LOCATIONS LIST (/khu-vuc/)
  if (segments[0] === 'khu-vuc' && segments.length === 1) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <Breadcrumb items={[{ label: t(lang, 'navLocations') }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Khu Vực Định Hướng Phục Vụ (Local SEO)' : 'Target Regions (Local SEO)'}
        </h1>
        <p className="mt-2 text-sm text-[#4B6584] max-w-3xl">
          {lang === 'vi'
            ? 'Danh sách khu vực định hướng mở rộng SEO. Trụ sở chính tại TP. Hồ Chí Minh; phạm vi huy động thực tế theo từng dự án sẽ được xác nhận trực tiếp khi tư vấn.'
            : 'Target SEO region profiles. Headquarters in HCMC; live field mobilization is confirmed per project.'}
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOCATIONS.map((loc) => (
            <article key={loc.id} className="rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden flex flex-col justify-between cyan-hover-card">
              <div>
                <div className="h-40 overflow-hidden">
                  <ResilientImage src={loc.image} alt={loc.nameVi} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <h2 className="font-display font-bold text-lg text-[#062443] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#008DC4]" />
                    <span>{lang === 'vi' ? loc.nameVi : loc.nameEn}</span>
                  </h2>
                  <p className="mt-2 text-xs text-[#4B6584] leading-relaxed">
                    {lang === 'vi' ? loc.demandVi : loc.demandEn}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onNavigate(`/khu-vuc/${loc.slug}/`)}
                  className="w-full py-2 rounded-lg bg-[#034C81] text-white text-xs font-semibold cursor-pointer"
                >
                  {t(lang, 'viewDetails')} →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-[#EAF6FC] border border-[#034C81]/15">
          <h2 className="font-display font-bold text-lg text-[#062443] mb-3">
            {lang === 'vi' ? 'Trang dịch vụ theo khu vực trọng điểm' : 'Curated Service-by-Region Pages'}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {CURATED_SERVICE_REGION_PAGES.map((item) => (
              <button
                key={`${item.serviceSlug}-${item.locationSlug}`}
                type="button"
                onClick={() => onNavigate(`/dich-vu/${item.serviceSlug}/${item.locationSlug}/`)}
                className="px-3.5 py-2 rounded-lg bg-white border border-[#034C81]/15 text-xs font-semibold text-[#034C81] hover:border-[#008DC4] cursor-pointer"
              >
                {lang === 'vi' ? item.seoTitleVi.split('|')[0] : item.seoTitleEn.split('|')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 6. LOCATION DETAIL (/khu-vuc/<slug>/) with Service & Region Sidebar
  if (segments[0] === 'khu-vuc' && segments.length === 2 && getLocationBySlug(segments[1])) {
    const loc = getLocationBySlug(segments[1])!;
    const relServices = loc.relatedServiceIds
      .map((id) => SERVICES.find((s) => s.id === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10 md:py-14">
        <Breadcrumb
          items={[
            { label: t(lang, 'navLocations'), to: '/khu-vuc/' },
            { label: lang === 'vi' ? loc.nameVi : loc.nameEn },
          ]}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT SIDEBAR: 9 Regions & 6 Service Groups */}
          <aside className="lg:col-span-3 space-y-5 order-2 lg:order-1">
            <div className="rounded-2xl border border-[#034C81]/15 bg-white p-4">
              <h2 className="font-display font-bold text-sm text-[#062443] pb-2.5 border-b border-[#034C81]/10">
                {lang === 'vi' ? '9 Khu Vực Định Hướng SEO' : '9 Target Regions'}
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs">
                {LOCATIONS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`/khu-vuc/${item.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/khu-vuc/${item.slug}/`);
                      }}
                      className={`block px-2.5 py-1.5 rounded-lg transition-colors ${
                        item.id === loc.id
                          ? 'bg-[#034C81] text-white font-semibold'
                          : 'text-[#062443] hover:bg-[#EAF6FC]'
                      }`}
                    >
                      {lang === 'vi' ? item.nameVi : item.nameEn}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#034C81]/15 bg-[#EAF6FC]/60 p-4">
              <h2 className="font-display font-bold text-sm text-[#062443] mb-2.5">
                {lang === 'vi' ? 'Nhóm dịch vụ tại khu vực' : 'Groups in This Region'}
              </h2>
              <ul className="space-y-1.5 text-xs">
                {SERVICE_GROUPS.map((g) => (
                  <li key={g.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/dich-vu/${g.slug}/${loc.slug}/`)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg bg-white text-[#062443] hover:bg-[#008DC4] hover:text-white transition-colors cursor-pointer"
                    >
                      {g.order}. {lang === 'vi' ? g.nameVi : g.nameEn}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* MAIN REGION CONTENT */}
          <div className="lg:col-span-9 space-y-8 order-1 lg:order-2">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="text-xs font-semibold text-[#008DC4]">
                  {lang === 'vi' ? 'Định hướng mở rộng SEO khu vực' : 'Regional SEO Orientation'}
                </div>
                <h1 className="font-display font-extrabold text-3xl text-[#062443]">
                  {lang === 'vi' ? `Dịch vụ Lặn Nam Dương tại ${loc.nameVi}` : `Diving Services in ${loc.nameEn}`}
                </h1>
                <p className="text-sm sm:text-base text-[#1E3A5F] leading-relaxed">
                  {lang === 'vi' ? loc.demandVi : loc.demandEn}
                </p>
                <p className="text-xs text-[#4B6584] bg-[#EAF6FC] p-3.5 rounded-xl border border-[#034C81]/10">
                  {lang === 'vi' ? loc.scopeNoteVi : loc.scopeNoteEn}
                </p>
                <ul className="pt-2 space-y-1.5 text-sm text-[#062443]">
                  {(lang === 'vi' ? loc.featuredPortsOrZonesVi : loc.featuredPortsOrZonesEn).map((z) => (
                    <li key={z} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#008DC4]" />
                      <span>{z}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 h-64 rounded-2xl overflow-hidden border border-[#034C81]/15">
                <ResilientImage src={loc.image} alt={loc.nameVi} className="w-full h-full object-cover" />
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold text-xl text-[#062443] mb-4">
                {lang === 'vi' ? 'Dịch vụ liên quan tại khu vực' : 'Relevant Services'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relServices.map((srv) => (
                  <div key={srv.id} className="p-4 rounded-xl border border-[#034C81]/15 bg-white flex flex-col justify-between cyan-hover-card">
                    <div>
                      <h3 className="font-bold text-sm text-[#062443]">
                        {lang === 'vi' ? srv.nameVi : srv.nameEn}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#4B6584]">{lang === 'vi' ? srv.shortDescVi : srv.shortDescEn}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/dich-vu/${srv.slug}/${loc.slug}/`)}
                      className="mt-4 text-left text-xs font-bold text-[#008DC4] cursor-pointer"
                    >
                      {t(lang, 'viewDetails')} →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 7. CLIENT SECTORS (/linh-vuc/)
  if (segments[0] === 'linh-vuc') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-8">
        <Breadcrumb items={[{ label: t(lang, 'navSectors') }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? '8 Lĩnh Vực Khách Hàng Phục Vụ B2B' : '8 B2B Client Sectors'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLIENT_SECTORS.map((sec) => (
            <article id={sec.slug} key={sec.id} className="p-6 rounded-2xl border border-[#034C81]/15 bg-white space-y-3">
              <h2 className="font-display font-bold text-xl text-[#062443]">
                {lang === 'vi' ? sec.nameVi : sec.nameEn}
              </h2>
              <p className="text-sm text-[#4B6584]">{lang === 'vi' ? sec.summaryVi : sec.summaryEn}</p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#1E3A5F]">
                {(lang === 'vi' ? sec.needsVi : sec.needsEn).map((n) => (
                  <li key={n} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#008DC4] shrink-0 mt-0.5" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-2">
                {sec.recommendedGroupIds.map((gid) => {
                  const g = getGroupById(gid);
                  if (!g) return null;
                  return (
                    <button
                      key={gid}
                      type="button"
                      onClick={() => onNavigate(`/dich-vu/${g.slug}/`)}
                      className="px-3 py-1.5 rounded-lg bg-[#EAF6FC] text-xs font-semibold text-[#034C81] hover:bg-[#008DC4] hover:text-white transition-colors cursor-pointer"
                    >
                      {lang === 'vi' ? g.nameVi : g.nameEn}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // 8 & 9. PROJECTS LIST & DETAIL (/du-an/)
  if (segments[0] === 'du-an') {
    const detailProj = segments[1] ? DEMO_PROJECTS.find((p) => p.slug === segments[1]) : undefined;
    if (detailProj) {
      return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
          <Breadcrumb
            items={[
              { label: t(lang, 'navProjects'), to: '/du-an/' },
              { label: lang === 'vi' ? detailProj.titleVi : detailProj.titleEn },
            ]}
          />
          <div className="p-3.5 rounded-xl bg-[#EAF6FC] border border-[#008DC4]/30 text-xs font-semibold text-[#034C81]">
            {lang === 'vi'
              ? 'Nhãn: Minh họa giao diện — Hồ sơ mẫu trình bày cấu trúc dữ liệu dự án, không đại diện cho hợp đồng khách hàng chưa công bố.'
              : 'Label: UI Demo Sample — Structural portfolio template; not an unverified client claim.'}
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
            {lang === 'vi' ? detailProj.titleVi : detailProj.titleEn}
          </h1>
          <div className="h-72 rounded-2xl overflow-hidden border border-[#034C81]/15">
            <ResilientImage src={detailProj.image} alt={detailProj.titleVi} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#EAF6FC]/60 text-xs">
            <div><strong>{lang === 'vi' ? 'Địa điểm:' : 'Location:'}</strong> {lang === 'vi' ? detailProj.locationNameVi : detailProj.locationNameEn}</div>
            <div><strong>{lang === 'vi' ? 'Loại công trình:' : 'Structure:'}</strong> {lang === 'vi' ? detailProj.structureTypeVi : detailProj.structureTypeEn}</div>
            <div><strong>{lang === 'vi' ? 'Năm:' : 'Year:'}</strong> <span className="font-mono-data">{detailProj.year}</span></div>
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-[#062443] mb-2">
              {lang === 'vi' ? 'Hạng mục công việc minh họa' : 'Sample Scope Items'}
            </h2>
            <ul className="space-y-2 text-sm text-[#1E3A5F]">
              {(lang === 'vi' ? detailProj.workItemsVi : detailProj.workItemsEn).map((w) => (
                <li key={w} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#008DC4] shrink-0 mt-0.5" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-[#4B6584]">{lang === 'vi' ? detailProj.handoverNoteVi : detailProj.handoverNoteEn}</p>
        </div>
      );
    }

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: t(lang, 'navProjects') }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Thư Viện Dự Án (Minh Họa Giao Diện)' : 'Project Library (UI Demo Samples)'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEMO_PROJECTS.map((proj) => (
            <article key={proj.id} className="rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden flex flex-col justify-between cyan-hover-card">
              <div>
                <div className="h-44 overflow-hidden">
                  <ResilientImage src={proj.image} alt={proj.titleVi} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="text-xs font-bold text-[#008DC4]">{lang === 'vi' ? 'Minh họa giao diện' : 'UI Demo'} · {proj.year}</div>
                  <h2 className="font-display font-bold text-base text-[#062443] mt-1">{lang === 'vi' ? proj.titleVi : proj.titleEn}</h2>
                  <p className="mt-2 text-xs text-[#4B6584]">{lang === 'vi' ? proj.scopeVi : proj.scopeEn}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button type="button" onClick={() => onNavigate(`/du-an/${proj.slug}/`)} className="text-xs font-bold text-[#034C81] cursor-pointer">
                  {t(lang, 'viewDetails')} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // 10. EQUIPMENT (/may-moc-thiet-bi/)
  if (segments[0] === 'may-moc-thiet-bi') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-8">
        <Breadcrumb items={[{ label: lang === 'vi' ? 'Máy móc & Thiết bị' : 'Equipment & Gear' }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? '6 Nhóm Máy Móc & Trang Thiết Bị' : '6 Specialized Equipment Categories'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EQUIPMENT_CATEGORIES.map((eq) => (
            <article key={eq.id} className="rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden">
              <div className="h-48 overflow-hidden">
                <ResilientImage src={eq.image} alt={eq.nameVi} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-2.5">
                <h2 className="font-display font-bold text-lg text-[#062443]">{lang === 'vi' ? eq.nameVi : eq.nameEn}</h2>
                <p className="text-xs text-[#4B6584]">{lang === 'vi' ? eq.descVi : eq.descEn}</p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#1E3A5F]">
                  {(lang === 'vi' ? eq.itemsVi : eq.itemsEn).map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#008DC4] shrink-0 mt-0.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // 11. PHOTO GALLERY (/thu-vien-hinh-anh/) — All 12 specialized marine visuals
  if (segments[0] === 'thu-vien-hinh-anh') {
    const photos = [
      { src: MARITIME_IMAGES.industrialDiving, title: lang === 'vi' ? 'Lặn khảo sát kết cấu công trình ngầm' : 'Underwater structural survey diving' },
      { src: MARITIME_IMAGES.underwaterCctv, title: lang === 'vi' ? 'Ghi hình CCTV & liên lạc mặt nước – thợ lặn' : 'Underwater CCTV video & topside dive comms' },
      { src: MARITIME_IMAGES.underwaterWelding, title: lang === 'vi' ? 'Hàn cắt kim loại dưới nước' : 'Underwater welding and oxy-arc cutting' },
      { src: MARITIME_IMAGES.subseaPipeline, title: lang === 'vi' ? 'Thi công & kiểm tra tuyến ống ngầm dưới nước' : 'Subsea pipeline laying & inspection' },
      { src: MARITIME_IMAGES.shipHullPropeller, title: lang === 'vi' ? 'Kiểm tra thân vỏ tàu & hệ thống thông biển' : 'Ship hull & sea chest underwater inspection' },
      { src: MARITIME_IMAGES.propellerPolishing, title: lang === 'vi' ? 'Đánh bóng cánh chân vịt đồng dưới nước' : 'Bronze propeller underwater polishing' },
      { src: MARITIME_IMAGES.marineSalvage, title: lang === 'vi' ? 'Hoạt động trục vớt tàu thuyền & cẩu nổi' : 'Marine salvage crane barge operation' },
      { src: MARITIME_IMAGES.salvageLiftbags, title: lang === 'vi' ? 'Hệ thống túi khí nâng & luồn cáp trục vớt' : 'Subsea salvage lift bags & rigging' },
      { src: MARITIME_IMAGES.portHarbor, title: lang === 'vi' ? 'Khảo sát cầu cảng & hệ thống cọc bến' : 'Port jetty and piling survey' },
      { src: MARITIME_IMAGES.anodeCorrosion, title: lang === 'vi' ? 'Lắp đặt anode hy sinh chống ăn mòn cọc thép' : 'Sacrificial anode cathodic protection install' },
      { src: MARITIME_IMAGES.buoyMooring, title: lang === 'vi' ? 'Bảo dưỡng phao tiêu & xích neo cảng biển' : 'Port buoy and mooring chain upkeep' },
      { src: MARITIME_IMAGES.offshoreEnergy, title: lang === 'vi' ? 'Hỗ trợ công trình dầu khí & điện gió ngoài khơi' : 'Offshore oil, gas & wind energy support' },
    ];
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: lang === 'vi' ? 'Thư viện hình ảnh' : 'Photo Gallery' }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Thư Viện Hình Ảnh Lĩnh Vực Hoạt Động' : 'Maritime Operations Visual Gallery'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((ph) => (
            <button
              key={ph.title}
              type="button"
              onClick={() => onOpenImageModal(ph.src, ph.title)}
              className="group rounded-2xl border border-[#034C81]/15 overflow-hidden bg-white text-left cyan-hover-card cursor-pointer"
            >
              <div className="h-52 overflow-hidden">
                <ResilientImage src={ph.src} alt={ph.title} className="w-full h-full object-cover hover-zoom-img" />
              </div>
              <div className="p-4 text-sm font-bold text-[#062443]">{ph.title}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 12 & 13. VIDEO LIST & DETAIL (/video/)
  if (segments[0] === 'video') {
    const detailVid = segments[1] ? videos.find((v) => v.slug === segments[1]) : undefined;
    if (detailVid) {
      return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
          <Breadcrumb items={[{ label: 'Video', to: '/video/' }, { label: lang === 'vi' ? detailVid.titleVi : detailVid.titleEn }]} />
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
            {lang === 'vi' ? detailVid.titleVi : detailVid.titleEn}
          </h1>
          <div className="aspect-video rounded-2xl overflow-hidden bg-[#062443] border border-[#034C81]/20 flex items-center justify-center">
            {detailVid.youtubeUrl ? (
              <iframe src={detailVid.youtubeUrl} title={detailVid.titleVi} className="w-full h-full" allowFullScreen />
            ) : detailVid.mp4Url ? (
              <video src={detailVid.mp4Url} controls className="w-full h-full" />
            ) : (
              <div className="p-8 text-center text-white space-y-2">
                <div className="text-base font-bold text-[#06B6D4]">
                  {lang === 'vi' ? 'Chưa cập nhật video thực tế' : 'Video Not Yet Uploaded'}
                </div>
                <p className="text-xs text-[#EAF6FC]/80 max-w-md">{lang === 'vi' ? detailVid.descVi : detailVid.descEn}</p>
              </div>
            )}
          </div>
        </div>
      );
    }
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: 'Video' }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Danh Sách Video Nghiệp Vụ' : 'Operations Video Library'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v) => (
            <article key={v.id} className="rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden flex flex-col justify-between cyan-hover-card">
              <div>
                <div className="h-44 overflow-hidden relative cursor-pointer" onClick={() => onOpenVideoModal(v)}>
                  <ResilientImage src={v.thumbnail} alt={v.titleVi} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#062443]/40 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-[#008DC4] text-white flex items-center justify-center">
                      <Play className="w-5 h-5" />
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-[#008DC4]">{lang === 'vi' ? v.categoryLabelVi : v.categoryLabelEn}</div>
                  <h2 className="font-display font-bold text-base text-[#062443] mt-1">{lang === 'vi' ? v.titleVi : v.titleEn}</h2>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button type="button" onClick={() => onNavigate(`/video/${v.slug}/`)} className="text-xs font-bold text-[#034C81] cursor-pointer">
                  {t(lang, 'viewDetails')} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // 14 & 15. NEWS LIST & DETAIL (/tin-tuc/)
  if (segments[0] === 'tin-tuc') {
    const art = segments[1] ? NEWS_ARTICLES.find((a) => a.slug === segments[1]) : undefined;
    if (art) {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
          <Breadcrumb
            items={[
              { label: t(lang, 'navNews'), to: '/tin-tuc/' },
              { label: lang === 'vi' ? art.titleVi : art.titleEn },
            ]}
          />
          <div className="text-xs font-semibold text-[#008DC4]">
            {lang === 'vi' ? art.categoryVi : art.categoryEn} · <time>{art.publishedDate}</time>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#062443] leading-tight">
            {lang === 'vi' ? art.titleVi : art.titleEn}
          </h1>
          <div className="h-72 rounded-2xl overflow-hidden border border-[#034C81]/15">
            <ResilientImage src={art.image} alt={art.titleVi} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-4 text-sm sm:text-base text-[#1E3A5F] leading-relaxed">
            {(lang === 'vi' ? art.contentVi : art.contentEn).map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="pt-4 border-t border-[#034C81]/10 flex flex-wrap gap-2">
            {art.tags.map((tg) => {
              const matchedTagRec = SEO_TAGS.find((tRec) => tRec.slug === tg);
              return (
                <button
                  key={tg}
                  type="button"
                  onClick={() =>
                    onNavigate(matchedTagRec ? `/tags/${matchedTagRec.slug}/` : `/tim-kiem/?q=${encodeURIComponent(tg.replace(/-/g, ' '))}`)
                  }
                  className="px-3 py-1 rounded bg-[#EAF6FC] text-xs font-semibold text-[#034C81] hover:bg-[#008DC4] hover:text-white transition-colors cursor-pointer"
                >
                  #{tg}
                </button>
              );
            })}
          </div>
        </article>
      );
    }

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: t(lang, 'navNews') }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Tin Tức & Kiến Thức Hàng Hải' : 'News & Marine Engineering Knowledge'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEWS_ARTICLES.map((a) => (
            <article key={a.id} className="rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden flex flex-col justify-between cyan-hover-card">
              <div>
                <div className="h-44 overflow-hidden">
                  <ResilientImage src={a.image} alt={a.titleVi} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="text-xs text-[#008DC4] font-semibold">
                    {lang === 'vi' ? a.categoryVi : a.categoryEn} · {a.publishedDate}
                  </div>
                  <h2 className="font-display font-bold text-base text-[#062443] mt-1.5">
                    {lang === 'vi' ? a.titleVi : a.titleEn}
                  </h2>
                  <p className="mt-2 text-xs text-[#4B6584] leading-relaxed">{lang === 'vi' ? a.excerptVi : a.excerptEn}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button type="button" onClick={() => onNavigate(`/tin-tuc/${a.slug}/`)} className="text-xs font-bold text-[#034C81] cursor-pointer">
                  {t(lang, 'readMore')} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // 16 & 16B. SEO TAG LANDING PAGE (/tags/<slug>/) & TAGS REGISTRY (/tags/)
  if (segments[0] === 'tags') {
    const matchedTag = segments[1] ? SEO_TAGS.find((item) => item.slug === segments[1]) : undefined;
    if (matchedTag) {
      const groupServices = getServicesByGroup(matchedTag.serviceGroupId);
      const regionObj = getLocationBySlug(matchedTag.regionSlug);
      const matchingArticles = NEWS_ARTICLES.filter(
        (a) =>
          a.tags.some((tSlug) => tSlug === matchedTag.slug) ||
          `${a.titleVi} ${a.excerptVi}`.toLowerCase().includes(matchedTag.primaryKeyword.toLowerCase().split(' ')[0]),
      ).slice(0, 3);

      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-8">
          <Breadcrumb
            items={[
              { label: 'Tags SEO', to: '/tags/' },
              { label: matchedTag.name },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <aside className="lg:col-span-3 space-y-5 order-2 lg:order-1">
              <div className="rounded-2xl border border-[#034C81]/15 bg-white p-4">
                <h2 className="font-display font-bold text-sm text-[#062443] pb-2 border-b border-[#034C81]/10">
                  {lang === 'vi' ? 'Danh sách Tags SEO' : 'SEO Tags Directory'}
                </h2>
                <ul className="mt-3 space-y-1.5 text-xs">
                  {SEO_TAGS.map((tg) => (
                    <li key={tg.id}>
                      <a
                        href={`/tags/${tg.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/tags/${tg.slug}/`);
                        }}
                        className={`block px-2.5 py-1.5 rounded-lg transition-colors ${
                          tg.id === matchedTag.id
                            ? 'bg-[#034C81] text-white font-semibold'
                            : 'text-[#062443] hover:bg-[#EAF6FC]'
                        }`}
                      >
                        {tg.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="lg:col-span-9 space-y-6 order-1 lg:order-2">
              <div className="p-6 rounded-2xl bg-[#EAF6FC]/70 border border-[#034C81]/15 space-y-3">
                <div className="text-xs font-semibold text-[#008DC4]">
                  {matchedTag.industryGroup} · {matchedTag.searchIntent}
                </div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                  {matchedTag.name}
                </h1>
                <p className="text-sm text-[#1E3A5F]">{matchedTag.metaDescription}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="p-3 rounded-xl bg-white border border-[#034C81]/10">
                    <div className="text-[#4B6584]">{lang === 'vi' ? 'Từ khóa chính:' : 'Primary Keyword:'}</div>
                    <div className="font-bold text-[#034C81] mt-0.5">{matchedTag.primaryKeyword}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-[#034C81]/10">
                    <div className="text-[#4B6584]">{lang === 'vi' ? 'Lượt tìm kiếm:' : 'Search Volume:'}</div>
                    <div className="font-semibold text-[#062443] mt-0.5">{matchedTag.searchVolume}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-[#034C81]/10">
                    <div className="text-[#4B6584]">{lang === 'vi' ? 'Trang đích ưu tiên (Canonical):' : 'Canonical Target:'}</div>
                    <button
                      type="button"
                      onClick={() => onNavigate(matchedTag.targetUrl)}
                      className="font-mono-data font-bold text-[#008DC4] hover:underline mt-0.5 text-left cursor-pointer"
                    >
                      {matchedTag.targetUrl} →
                    </button>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#4B6584]">{lang === 'vi' ? 'Từ khóa phụ:' : 'Related:'}</span>
                  {matchedTag.relatedKeywords.map((rk) => (
                    <span key={rk} className="px-2.5 py-1 rounded bg-white border border-[#034C81]/12 text-[#062443]">
                      {rk}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate(matchedTag.targetUrl)}
                    className="px-5 py-2.5 rounded-lg bg-[#008DC4] text-white text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'vi' ? 'Mở trang đích dịch vụ chính' : 'Open Primary Landing Page'} →
                  </button>
                  {regionObj && (
                    <button
                      type="button"
                      onClick={() => onNavigate(`/khu-vuc/${regionObj.slug}/`)}
                      className="px-4 py-2.5 rounded-lg border border-[#034C81]/25 text-[#034C81] text-xs font-semibold cursor-pointer"
                    >
                      {lang === 'vi' ? `Khu vực: ${regionObj.nameVi}` : `Region: ${regionObj.nameEn}`}
                    </button>
                  )}
                </div>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl text-[#062443] mb-4">
                  {lang === 'vi' ? 'Dịch vụ thuộc nhóm liên quan' : 'Related Group Services'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {groupServices.map((srv) => (
                    <article key={srv.id} className="p-4 rounded-xl border border-[#034C81]/15 bg-white flex flex-col justify-between cyan-hover-card">
                      <div>
                        <h3 className="font-bold text-base text-[#062443]">{lang === 'vi' ? srv.nameVi : srv.nameEn}</h3>
                        <p className="mt-1.5 text-xs text-[#4B6584]">{lang === 'vi' ? srv.shortDescVi : srv.shortDescEn}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/dich-vu/${srv.slug}/`)}
                        className="mt-3 text-left text-xs font-bold text-[#008DC4] cursor-pointer"
                      >
                        {t(lang, 'viewDetails')} →
                      </button>
                    </article>
                  ))}
                </div>
              </div>

              {matchingArticles.length > 0 && (
                <div>
                  <h2 className="font-display font-bold text-xl text-[#062443] mb-4">
                    {lang === 'vi' ? 'Bài viết chuyên ngành liên quan' : 'Related Knowledge Articles'}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {matchingArticles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => onNavigate(`/tin-tuc/${art.slug}/`)}
                        className="p-4 rounded-xl border border-[#034C81]/15 bg-white text-left hover:border-[#008DC4] cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-[#008DC4]">{art.publishedDate}</div>
                        <div className="text-sm font-bold text-[#062443] mt-1">{lang === 'vi' ? art.titleVi : art.titleEn}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    const filtered = SEO_TAGS.filter((item) => {
      if (tagFilter !== 'all' && item.categoryType !== tagFilter) return false;
      if (!tagSearch.trim()) return true;
      const q = tagSearch.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.primaryKeyword.toLowerCase().includes(q) ||
        item.relatedKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: 'Tags SEO' }]} />
        <div>
          <div className="text-xs font-bold text-[#008DC4] mb-1">
            {lang === 'vi' ? 'Bản quản trị mô phỏng (Dữ liệu cấu trúc CMS)' : 'Simulated CMS Taxonomy View'}
          </div>
          <h1 className="font-display font-extrabold text-3xl text-[#062443]">
            {lang === 'vi' ? 'Hệ Thống Quản Lý Tags SEO & Trang Đích Ưu Tiên' : 'SEO Tags & Canonical Target Registry'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#4B6584]">
            {lang === 'vi'
              ? 'Mỗi từ khóa chính có cả trang Tag (/tags/<slug>/) và ánh xạ về trang đích ưu tiên duy nhất để tránh ăn thịt từ khóa. Dữ liệu lượt tìm kiếm hiển thị "Chưa có dữ liệu kiểm chứng" cho đến khi kết nối Google Keyword Planner / Search Console.'
              : 'Each primary keyword provides a /tags/<slug>/ view and maps to one canonical URL to prevent keyword cannibalization. Search volume remains unverified until GSC/GKP connection.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-[#4B6584] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={tagSearch}
              onChange={(e) => setTagSearch(e.target.value)}
              placeholder={lang === 'vi' ? 'Lọc Tag hoặc từ khóa chính...' : 'Filter tags or primary keyword...'}
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#034C81]/20 text-sm"
            />
          </div>
          <div className="md:col-span-5">
            <select
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#034C81]/20 bg-white text-sm font-medium"
            >
              <option value="all">{lang === 'vi' ? 'Tất cả nhóm Tag' : 'All Tag Categories'}</option>
              <option value="service">{lang === 'vi' ? 'Từ khóa dịch vụ' : 'Service'}</option>
              <option value="location">{lang === 'vi' ? 'Từ khóa khu vực' : 'Location'}</option>
              <option value="problem">{lang === 'vi' ? 'Từ khóa vấn đề' : 'Problem'}</option>
              <option value="english">{lang === 'vi' ? 'Từ khóa tiếng Anh' : 'English'}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#034C81]/15 bg-white">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#EAF6FC] text-[#034C81] font-bold">
              <tr>
                <th className="p-3.5">Tag / Trang Tag</th>
                <th className="p-3.5">{lang === 'vi' ? 'Từ khóa chính' : 'Primary Keyword'}</th>
                <th className="p-3.5">{lang === 'vi' ? 'Ý định' : 'Intent'}</th>
                <th className="p-3.5">{lang === 'vi' ? 'Trang đích ưu tiên' : 'Canonical URL'}</th>
                <th className="p-3.5">{lang === 'vi' ? 'Lượt tìm kiếm' : 'Search Vol.'}</th>
                <th className="p-3.5">{lang === 'vi' ? 'Trạng thái' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#034C81]/10">
              {filtered.map((tg) => (
                <tr key={tg.id} className="hover:bg-[#EAF6FC]/35">
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/tags/${tg.slug}/`)}
                      className="font-bold text-[#062443] hover:text-[#008DC4] text-left cursor-pointer"
                    >
                      {tg.name}
                    </button>
                    <div className="font-mono-data text-[11px] text-[#4B6584]">/tags/{tg.slug}/</div>
                  </td>
                  <td className="p-3.5">
                    <div className="font-semibold text-[#034C81]">{tg.primaryKeyword}</div>
                    <div className="text-[11px] text-[#4B6584] mt-0.5">{tg.relatedKeywords.join(' · ')}</div>
                  </td>
                  <td className="p-3.5 font-medium">{tg.searchIntent}</td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => onNavigate(tg.targetUrl)}
                      className="font-mono-data text-[#008DC4] hover:underline cursor-pointer"
                    >
                      {tg.targetUrl}
                    </button>
                  </td>
                  <td className="p-3.5 text-[#4B6584]">{tg.searchVolume}</td>
                  <td className="p-3.5">
                    <span className="font-semibold text-[#062443]">{tg.publishStatus}</span>
                    <span className="mx-1 text-[#4B6584]">·</span>
                    <span className="text-[#008DC4]">{tg.indexStatus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // 17. FAQ FULL PAGE (/cau-hoi-thuong-gap/)
  if (segments[0] === 'cau-hoi-thuong-gap') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: t(lang, 'navFaq') }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Câu Hỏi Thường Gặp (15 Q&A)' : 'Frequently Asked Questions'}
        </h1>
        <div className="space-y-3">
          {FAQ_ITEMS.map((faq) => (
            <article key={faq.id} className="p-5 rounded-2xl border border-[#034C81]/15 bg-white">
              <h2 className="font-display font-bold text-base text-[#062443]">
                <span className="font-mono-data text-[#008DC4] mr-2">{String(faq.id).padStart(2, '0')}.</span>
                {lang === 'vi' ? faq.questionVi : faq.questionEn}
              </h2>
              <p className="mt-2 text-sm text-[#1E3A5F] leading-relaxed">
                {lang === 'vi' ? faq.answerVi : faq.answerEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // 18. CONSULTATION BOOKING PAGE (/dat-lich-tu-van/)
  if (segments[0] === 'dat-lich-tu-van') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: t(lang, 'bookConsultation') }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Đặt Lịch Tư Vấn & Khảo Sát Công Trình' : 'Book Technical Consultation'}
        </h1>
        <ConsultationForm lang={lang} onNavigate={onNavigate} />
      </div>
    );
  }

  // 19. CONTACT PAGE (/lien-he/)
  if (segments[0] === 'lien-he') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-8">
        <Breadcrumb items={[{ label: t(lang, 'navContact') }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Liên Hệ Lặn Nam Dương' : 'Contact Nam Duong Diving Services'}
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-[#062443] text-white space-y-3 text-sm">
              <div className="font-display font-bold text-lg text-[#06B6D4]">{COMPANY_INFO.legalName}</div>
              <div><strong>{t(lang, 'taxIdLabel')}:</strong> <span className="font-mono-data">{COMPANY_INFO.taxId}</span></div>
              <div><strong>{t(lang, 'representativeLabel')}:</strong> {COMPANY_INFO.representative}</div>
              <div><strong>{t(lang, 'addressLabel')}:</strong> {lang === 'vi' ? COMPANY_INFO.address : COMPANY_INFO.addressEn}</div>
              <div>
                <strong>Hotline:</strong>{' '}
                <a href={COMPANY_INFO.hotlineHref} className="text-[#06B6D4] font-bold tabular-nums">{COMPANY_INFO.hotline}</a>
              </div>
              <div className="pt-2 flex flex-wrap gap-2.5">
                <a href={COMPANY_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-[#008DC4] text-white text-xs font-semibold">
                  Zalo: {COMPANY_INFO.hotline}
                </a>
                <a href={COMPANY_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-white/25 text-white text-xs font-semibold">
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ConsultationForm lang={lang} onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    );
  }

  // 20. SEARCH RESULTS (/tim-kiem/)
  if (segments[0] === 'tim-kiem') {
    const q = (query.get('q') || '').trim().toLowerCase();
    const grpFilter = query.get('group') || '';
    const regFilter = query.get('region') || '';

    const matchedServices = SERVICES.filter((s) => {
      if (grpFilter && s.groupId !== grpFilter) return false;
      if (!q) return true;
      return `${s.nameVi} ${s.nameEn} ${s.shortDescVi} ${s.tagsVi.join(' ')}`.toLowerCase().includes(q);
    });

    const matchedArticles = NEWS_ARTICLES.filter((a) =>
      !q ? true : `${a.titleVi} ${a.titleEn} ${a.excerptVi}`.toLowerCase().includes(q),
    );

    const matchedRegionObj = regFilter ? getLocationBySlug(regFilter) : undefined;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: lang === 'vi' ? 'Kết quả tìm kiếm' : 'Search Results' }]} />
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
          {lang === 'vi' ? 'Kết Quả Tìm Kiếm Dịch Vụ & Nội Dung' : 'Search Results'}
        </h1>
        {(q || matchedRegionObj) && (
          <p className="text-sm text-[#4B6584]">
            {q && <span>{lang === 'vi' ? 'Từ khóa:' : 'Keyword:'} <strong>“{query.get('q')}”</strong></span>}
            {matchedRegionObj && (
              <span className="ml-3">
                {lang === 'vi' ? 'Khu vực:' : 'Region:'}{' '}
                <button
                  type="button"
                  onClick={() => onNavigate(`/khu-vuc/${matchedRegionObj.slug}/`)}
                  className="font-bold text-[#008DC4] underline cursor-pointer"
                >
                  {lang === 'vi' ? matchedRegionObj.nameVi : matchedRegionObj.nameEn}
                </button>
              </span>
            )}
          </p>
        )}

        <div>
          <h2 className="font-display font-bold text-lg text-[#062443] mb-3">
            {lang === 'vi' ? `Dịch vụ phù hợp (${matchedServices.length})` : `Matching Services (${matchedServices.length})`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {matchedServices.map((s) => (
              <article key={s.id} className="p-4 rounded-xl border border-[#034C81]/15 bg-white flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-[#062443]">{lang === 'vi' ? s.nameVi : s.nameEn}</h3>
                  <p className="mt-1.5 text-xs text-[#4B6584]">{lang === 'vi' ? s.shortDescVi : s.shortDescEn}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/dich-vu/${s.slug}/${matchedRegionObj ? `?khu-vuc=${matchedRegionObj.slug}` : ''}`)}
                  className="mt-3 text-left text-xs font-bold text-[#008DC4] cursor-pointer"
                >
                  {t(lang, 'viewDetails')} →
                </button>
              </article>
            ))}
          </div>
        </div>

        {matchedArticles.length > 0 && (
          <div>
            <h2 className="font-display font-bold text-lg text-[#062443] mb-3">
              {lang === 'vi' ? `Bài viết liên quan (${matchedArticles.length})` : `Related Articles (${matchedArticles.length})`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {matchedArticles.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onNavigate(`/tin-tuc/${a.slug}/`)}
                  className="p-4 rounded-xl border border-[#034C81]/15 bg-white text-left hover:border-[#008DC4] cursor-pointer"
                >
                  <div className="text-sm font-bold text-[#062443]">{lang === 'vi' ? a.titleVi : a.titleEn}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 21. PRIVACY / TERMS / SERVICE INTAKE POLICY (/chinh-sach-bao-mat/)
  if (segments[0] === 'chinh-sach-bao-mat') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: lang === 'vi' ? 'Chính sách bảo mật & Điều khoản' : 'Privacy & Terms' }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Chính Sách Bảo Mật, Điều Khoản & Tiếp Nhận Dịch Vụ' : 'Privacy Policy, Terms & Service Intake'}
        </h1>
        <div className="space-y-4 text-sm text-[#1E3A5F] leading-relaxed bg-white p-6 rounded-2xl border border-[#034C81]/15">
          <h2 className="font-bold text-lg text-[#034C81]">1. {lang === 'vi' ? 'Bảo mật thông tin khách hàng' : 'Client Data Protection'}</h2>
          <p>
            {lang === 'vi'
              ? `${COMPANY_INFO.legalName} chỉ thu thập họ tên, số điện thoại, email và thông tin kỹ thuật công trình nhằm mục đích trao đổi tư vấn, khảo sát hiện trường và lập phương án báo giá theo yêu cầu của Quý khách.`
              : `${COMPANY_INFO.legalNameEn} collects contact and project details solely for consultation, site survey coordination, and quotation preparation.`}
          </p>
          <h2 className="font-bold text-lg text-[#034C81]">2. {lang === 'vi' ? 'Chính sách tiếp nhận yêu cầu dịch vụ' : 'Service Intake Policy'}</h2>
          <p>
            {lang === 'vi'
              ? 'Mọi yêu cầu đặt lịch qua biểu mẫu trực tuyến sẽ được xác nhận trực tiếp qua điện thoại hoặc Zalo trước khi bố trí nhân sự khảo sát. Trong bản HTML Demo này, dữ liệu chỉ được lưu cục bộ trên trình duyệt (LocalStorage) để minh họa.'
              : 'Online consultation requests require direct staff verification via phone or Zalo before mobilizing a survey crew. In this HTML Demo, submissions are stored strictly in browser LocalStorage.'}
          </p>
          <h2 className="font-bold text-lg text-[#034C81]">3. {lang === 'vi' ? 'Lưu trữ, xóa dữ liệu & bảo mật truyền tải' : 'Retention, Deletion & HTTPS'}</h2>
          <p>
            {lang === 'vi'
              ? 'Khi triển khai chính thức trên Hosting, website bắt buộc sử dụng HTTPS/SSL, xác thực dữ liệu hai lớp Frontend – Backend và hỗ trợ yêu cầu chỉnh sửa hoặc xóa thông tin liên hệ.'
              : 'Production deployment enforces HTTPS/SSL, frontend and backend input validation, anti-spam protection, and client data deletion rights.'}
          </p>
        </div>
      </div>
    );
  }

  // QA AUDIT REPORT & REAL VS DEMO MATRIX (/kiem-tra-he-thong/)
  if (segments[0] === 'kiem-tra-he-thong') {
    const filteredAudit = AUDIT_REPORT_ITEMS.filter((item) =>
      auditModeFilter === 'all' ? true : item.mode === auditModeFilter,
    );
    const realCount = AUDIT_REPORT_ITEMS.filter((i) => i.mode === 'real').length;
    const hybridCount = AUDIT_REPORT_ITEMS.filter((i) => i.mode === 'hybrid').length;
    const demoCount = AUDIT_REPORT_ITEMS.filter((i) => i.mode === 'demo').length;

    const handleClearDemoStorage = () => {
      try {
        localStorage.removeItem('nd_demo_consultations_v1');
        localStorage.removeItem('nd_demo_quick_quotes');
        localStorage.removeItem('nd_demo_video_urls_v1');
        setLocalStorageCleared(true);
      } catch {
        // Ignore storage error
      }
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb
          items={[
            { label: lang === 'vi' ? 'Báo cáo kiểm tra & Demo/Backend' : 'QA Audit & System Matrix' },
          ]}
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-[#008DC4] mb-1">
              {lang === 'vi' ? 'Hồ sơ kiểm tra kỹ thuật toàn diện (27 hạng mục)' : 'Comprehensive Technical QA Audit'}
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
              {lang === 'vi'
                ? 'Bảng Báo Cáo Kiểm Tra Hệ Thống & Phân Biệt Thực Tế / Mô Phỏng'
                : 'QA Audit Report & Live vs. Simulated Feature Matrix'}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#4B6584] max-w-3xl">
              {lang === 'vi'
                ? 'Minh bạch hoàn toàn giữa các tính năng Frontend đang chạy thực tế, các tính năng kết hợp chờ dữ liệu/API và các mô phỏng Demo lưu tạm trên trình duyệt (LocalStorage).'
                : 'Transparent breakdown separating live client features, hybrid features awaiting real media/APIs, and LocalStorage browser-only simulations.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClearDemoStorage}
            className="px-3.5 py-2 rounded-lg border border-[#034C81]/25 text-xs font-semibold text-[#034C81] hover:bg-[#EAF6FC] cursor-pointer"
          >
            {localStorageCleared
              ? lang === 'vi'
                ? 'Đã xóa dữ liệu Demo LocalStorage'
                : 'Cleared LocalStorage Demo Data'
              : lang === 'vi'
              ? 'Xóa dữ liệu thử nghiệm LocalStorage'
              : 'Reset LocalStorage Demo Data'}
          </button>
        </div>

        {/* Summary KPI Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#EAF6FC] border border-[#008DC4]/25">
            <div className="font-mono-data text-2xl font-extrabold text-[#034C81] tabular-nums">{realCount}</div>
            <div className="text-xs font-bold text-[#062443] mt-0.5">
              {lang === 'vi' ? 'Hoạt động thực tế (Client-side Live)' : 'Live Working Features'}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#034C81]/15">
            <div className="font-mono-data text-2xl font-extrabold text-[#008DC4] tabular-nums">{hybridCount}</div>
            <div className="text-xs font-bold text-[#062443] mt-0.5">
              {lang === 'vi' ? 'Kết hợp (Chờ CMS / SSR / API ngoài)' : 'Hybrid (Awaiting CMS / SSR / API)'}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#034C81]/15">
            <div className="font-mono-data text-2xl font-extrabold text-[#062443] tabular-nums">{demoCount}</div>
            <div className="text-xs font-bold text-[#062443] mt-0.5">
              {lang === 'vi' ? 'Mô phỏng Demo (LocalStorage / Mẫu UI)' : 'Demo Simulation (LocalStorage / UI)'}
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', vi: `Tất cả (${AUDIT_REPORT_ITEMS.length})`, en: `All (${AUDIT_REPORT_ITEMS.length})` },
              { id: 'real', vi: `Hoạt động thực tế (${realCount})`, en: `Live (${realCount})` },
              { id: 'hybrid', vi: `Chờ cấu hình CMS/API (${hybridCount})`, en: `Hybrid (${hybridCount})` },
              { id: 'demo', vi: `Mô phỏng Demo (${demoCount})`, en: `Demo Only (${demoCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAuditModeFilter(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                auditModeFilter === tab.id
                  ? 'bg-[#034C81] text-white'
                  : 'bg-[#EAF6FC] text-[#062443] hover:bg-[#008DC4]/15'
              }`}
            >
              {lang === 'vi' ? tab.vi : tab.en}
            </button>
          ))}
        </div>

        {/* Audit Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#034C81]/15 bg-white">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#062443] text-white font-bold">
              <tr>
                <th className="p-3.5 w-10">#</th>
                <th className="p-3.5 min-w-[200px]">{lang === 'vi' ? 'Tên chức năng' : 'Feature Name'}</th>
                <th className="p-3.5 min-w-[130px]">{lang === 'vi' ? 'Trạng thái' : 'Status'}</th>
                <th className="p-3.5 min-w-[210px]">{lang === 'vi' ? 'Lỗi phát hiện / Lưu ý' : 'Issues Found / Notes'}</th>
                <th className="p-3.5 min-w-[230px]">{lang === 'vi' ? 'Nội dung đã sửa' : 'Fixes Applied'}</th>
                <th className="p-3.5 min-w-[210px]">{lang === 'vi' ? 'Hạng mục cần kết nối Backend' : 'Backend Required'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#034C81]/10">
              {filteredAudit.map((row) => (
                <tr key={row.id} className="hover:bg-[#EAF6FC]/35 align-top">
                  <td className="p-3.5 font-mono-data font-bold text-[#008DC4]">
                    {String(row.id).padStart(2, '0')}
                  </td>
                  <td className="p-3.5">
                    <div className="font-bold text-[#062443]">
                      {lang === 'vi' ? row.featureVi : row.featureEn}
                    </div>
                    <div className="mt-1 text-[11px] font-semibold text-[#034C81]">
                      {row.mode === 'real'
                        ? lang === 'vi'
                          ? '● Hoạt động thực tế (Frontend)'
                          : '● Live Frontend'
                        : row.mode === 'hybrid'
                        ? lang === 'vi'
                          ? '◐ Kết hợp chờ CMS/API'
                          : '◐ Hybrid (Needs CMS/API)'
                        : lang === 'vi'
                        ? '○ Chỉ mô phỏng Demo'
                        : '○ Demo Simulation Only'}
                    </div>
                  </td>
                  <td className="p-3.5 font-semibold text-[#034C81]">
                    {lang === 'vi' ? row.statusVi : row.statusEn}
                  </td>
                  <td className="p-3.5 text-[#4B6584] leading-relaxed">
                    {lang === 'vi' ? row.issueFoundVi : row.issueFoundEn}
                  </td>
                  <td className="p-3.5 text-[#062443] leading-relaxed">
                    {lang === 'vi' ? row.fixAppliedVi : row.fixAppliedEn}
                  </td>
                  <td className="p-3.5 text-[#1E3A5F] leading-relaxed">
                    {lang === 'vi' ? row.backendNeededVi : row.backendNeededEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // SITEMAP PAGE (/sitemap/)
  if (segments[0] === 'sitemap') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 space-y-6">
        <Breadcrumb items={[{ label: 'Sitemap' }]} />
        <h1 className="font-display font-extrabold text-3xl text-[#062443]">
          {lang === 'vi' ? 'Sơ Đồ Website (22+ Mẫu Giao Diện & 24 Dịch Vụ)' : 'HTML Sitemap & Page Architecture'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SITE_ROUTES_REGISTRY.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="p-4 rounded-xl border border-[#034C81]/15 bg-white text-left hover:border-[#008DC4] transition-colors cursor-pointer"
            >
              <div className="text-[11px] font-bold text-[#008DC4]">{item.type}</div>
              <div className="text-sm font-bold text-[#062443] mt-0.5">{lang === 'vi' ? item.labelVi : item.labelEn}</div>
              <div className="font-mono-data text-[11px] text-[#4B6584] mt-1">{item.route}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 22. 404 PAGE (Fallback or /404/)
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#EAF6FC] text-[#034C81]">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <div className="font-mono-data text-sm font-bold text-[#008DC4]">HTTP 404</div>
      <h1 className="font-display font-extrabold text-3xl text-[#062443]">
        {lang === 'vi' ? 'Không Tìm Thấy Nội Dung Yêu Cầu' : 'Page Not Found'}
      </h1>
      <p className="text-sm text-[#4B6584]">
        {lang === 'vi'
          ? 'Đường dẫn bạn truy cập không tồn tại hoặc chưa được xuất bản. Vui lòng quay lại Trang chủ hoặc xem Danh mục 6 nhóm dịch vụ.'
          : 'The requested URL could not be found. Return to the Home page or browse our 6 service groups.'}
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#008DC4] text-white text-sm font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t(lang, 'navHome')}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/dich-vu/')}
          className="px-5 py-2.5 rounded-lg border border-[#034C81]/25 text-[#034C81] text-sm font-semibold cursor-pointer"
        >
          {t(lang, 'navServices')}
        </button>
      </div>
    </div>
  );
};
