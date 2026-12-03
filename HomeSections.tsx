import React, { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  HardHat,
  Layers,
  MapPin,
  Phone,
  Play,
  Search,
  Settings,
  Shield,
  Ship,
  Tag,
  Video,
  Wrench,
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
  DEMO_PROJECTS,
  DemoProject,
  FAQ_ITEMS,
  NEWS_ARTICLES,
  SEO_TAGS,
  VideoItem,
} from '../data/content';
import { t } from '../data/i18n';
import { LOCATIONS } from '../data/locations';
import { getServicesByGroup, SERVICE_GROUPS, SERVICES } from '../data/services';
import { BrandLogo } from './BrandLogo';
import { ConsultationForm } from './ConsultationForm';
import { OceanWaveDivider, ResilientImage } from './OceanVisuals';

interface HomeSectionsProps {
  lang: Language;
  videos: VideoItem[];
  onUpdateVideoUrl: (videoId: string, youtubeUrl: string, mp4Url: string) => void;
  onNavigate: (route: string) => void;
  onOpenBooking: (defaultGroupId?: string, defaultServiceId?: string) => void;
  onOpenQuickQuote: (serviceName?: string) => void;
  onOpenVideoModal: (video: VideoItem) => void;
  onOpenImageModal: (src: string, caption: string) => void;
}

const GROUP_ICONS: Record<string, React.ReactNode> = {
  'lan-cong-nghiep': <Compass className="w-5 h-5" />,
  'thi-cong-cong-trinh-duoi-nuoc': <Wrench className="w-5 h-5" />,
  'dich-vu-tau-bien': <Ship className="w-5 h-5" />,
  'dich-vu-truc-vot': <Anchor className="w-5 h-5" />,
  'dich-vu-cang-bien': <Building2 className="w-5 h-5" />,
  'dich-vu-dau-khi-va-nang-luong': <Layers className="w-5 h-5" />,
};

export const HomeSections: React.FC<HomeSectionsProps> = ({
  lang,
  videos,
  onUpdateVideoUrl,
  onNavigate,
  onOpenBooking,
  onOpenQuickQuote,
  onOpenVideoModal,
  onOpenImageModal,
}) => {
  // Section 07: Featured Services Tab
  const [featuredTab, setFeaturedTab] = useState<string>('all');
  const [carouselOffset, setCarouselOffset] = useState(0);

  // Section 08: Locations Filter
  const [locRegionFilter, setLocRegionFilter] = useState<'all' | 'south' | 'central-north' | 'maritime'>('all');

  // Section 11: Projects Filters
  const [projServiceFilter, setProjServiceFilter] = useState('all');
  const [projLocationFilter, setProjLocationFilter] = useState('all');
  const [projYearFilter, setProjYearFilter] = useState('all');

  // Section 12: Video Carousel Active Item & Inline URL Configurator
  const [activeVideoId, setActiveVideoId] = useState(videos[0]?.id || 'video-1');
  const [editingVideoUrl, setEditingVideoUrl] = useState(false);
  const [tempYoutubeUrl, setTempYoutubeUrl] = useState('');
  const [tempMp4Url, setTempMp4Url] = useState('');

  // Section 13: Equipment Category Tab
  const [activeEquipId, setActiveEquipId] = useState(EQUIPMENT_CATEGORIES[0].id);

  // Section 16: SEO Tags Filter
  const [tagCategoryFilter, setTagCategoryFilter] = useState<'all' | 'service' | 'location' | 'problem' | 'english'>('all');

  // Section 18: FAQ Search & Filter
  const [faqSearch, setFaqSearch] = useState('');
  const [faqGroupFilter, setFaqGroupFilter] = useState('all');
  const [openFaqIds, setOpenFaqIds] = useState<number[]>([1]);

  const featuredServicesList = useMemo(() => {
    const list =
      featuredTab === 'all' ? SERVICES : SERVICES.filter((s) => s.groupId === featuredTab);
    return list;
  }, [featuredTab]);

  const visibleCarouselServices = useMemo(() => {
    const maxOffset = Math.max(0, featuredServicesList.length - 3);
    const safeOffset = Math.min(carouselOffset, maxOffset);
    return featuredServicesList.slice(safeOffset, safeOffset + 3);
  }, [featuredServicesList, carouselOffset]);

  const filteredLocations = useMemo(() => {
    if (locRegionFilter === 'all') return LOCATIONS;
    if (locRegionFilter === 'south') {
      return LOCATIONS.filter((l) =>
        ['tp-ho-chi-minh', 'vung-tau', 'dong-nai', 'tay-ninh', 'dong-bang-song-cuu-long'].includes(l.id),
      );
    }
    if (locRegionFilter === 'central-north') {
      return LOCATIONS.filter((l) => ['duyen-hai-mien-trung', 'mien-bac'].includes(l.id));
    }
    return LOCATIONS.filter((l) => ['cac-khu-vuc-cang-bien', 'cac-khu-vuc-ngoai-khoi'].includes(l.id));
  }, [locRegionFilter]);

  const filteredProjects = useMemo(() => {
    return DEMO_PROJECTS.filter((p) => {
      if (projServiceFilter !== 'all' && p.serviceType !== projServiceFilter) return false;
      if (projLocationFilter !== 'all' && p.locationId !== projLocationFilter) return false;
      if (projYearFilter !== 'all' && p.year !== projYearFilter) return false;
      return true;
    });
  }, [projServiceFilter, projLocationFilter, projYearFilter]);

  const activeVideo = videos.find((v) => v.id === activeVideoId) || videos[0];
  const activeEquip = EQUIPMENT_CATEGORIES.find((e) => e.id === activeEquipId) || EQUIPMENT_CATEGORIES[0];

  const filteredTags = useMemo(() => {
    if (tagCategoryFilter === 'all') return SEO_TAGS;
    return SEO_TAGS.filter((tag) => tag.categoryType === tagCategoryFilter);
  }, [tagCategoryFilter]);

  const filteredFaqs = useMemo(() => {
    const q = faqSearch.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (faqGroupFilter !== 'all' && item.groupId !== faqGroupFilter) return false;
      if (!q) return true;
      const text = `${item.questionVi} ${item.questionEn} ${item.answerVi} ${item.answerEn}`.toLowerCase();
      return text.includes(q);
    });
  }, [faqSearch, faqGroupFilter]);

  const toggleFaq = (id: number) => {
    setOpenFaqIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div>
      {/* SECTION 05: TỔNG QUAN DOANH NGHIỆP */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-2">
              {lang === 'vi' ? 'Tổng quan doanh nghiệp' : 'Company Overview'}
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#062443] leading-tight">
              {COMPANY_INFO.legalName}
            </h2>
            <p className="mt-3 text-base font-semibold text-[#034C81]">
              {lang === 'vi' ? COMPANY_INFO.sloganVi : COMPANY_INFO.sloganEn}
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#1E3A5F] leading-relaxed">
              {lang === 'vi' ? COMPANY_INFO.overviewVi : COMPANY_INFO.overviewEn}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#4B6584] leading-relaxed">
              {lang === 'vi' ? COMPANY_INFO.directionVi : COMPANY_INFO.directionEn}
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#034C81]/10">
              {(lang === 'vi' ? COMPANY_INFO.fieldsVi : COMPANY_INFO.fieldsEn).map((field) => (
                <div key={field} className="text-xs font-semibold text-[#062443] flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#008DC4] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{field}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/gioi-thieu/')}
                className="px-5 py-3 rounded-lg bg-[#062443] hover:bg-[#034C81] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t(lang, 'viewProfile')}
              </button>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-5 py-3 rounded-lg border border-[#008DC4] text-[#034C81] hover:bg-[#EAF6FC] text-sm font-semibold transition-colors cursor-pointer"
              >
                {t(lang, 'bookConsultation')}
              </button>
            </div>
          </div>

          {/* Right Column: Diver Image + Corporate Legal Card */}
          <div className="lg:col-span-5 flex flex-col rounded-2xl overflow-hidden border border-[#034C81]/15 bg-[#EAF6FC]/55">
            <div className="relative h-60 sm:h-64 overflow-hidden">
              <ResilientImage
                src={MARITIME_IMAGES.industrialDiving}
                alt="Thợ lặn công nghiệp Lặn Nam Dương"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#062443]/80 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <BrandLogo variant="light" showSubtext size="sm" />
              </div>
            </div>
            <div className="p-5 sm:p-6 space-y-2.5 text-xs sm:text-sm text-[#062443] flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="font-bold text-[#034C81]">{COMPANY_INFO.legalName}</div>
                <div className="flex items-baseline justify-between gap-2 border-b border-[#034C81]/10 pb-1.5">
                  <span className="text-[#4B6584]">{t(lang, 'taxIdLabel')}:</span>
                  <span className="font-mono-data font-bold text-[#062443]">{COMPANY_INFO.taxId}</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-[#034C81]/10 pb-1.5">
                  <span className="text-[#4B6584]">{t(lang, 'representativeLabel')}:</span>
                  <span className="font-semibold text-[#062443]">{COMPANY_INFO.representative}</span>
                </div>
                <div className="border-b border-[#034C81]/10 pb-1.5">
                  <span className="text-[#4B6584] block mb-0.5">{t(lang, 'addressLabel')}:</span>
                  <span className="font-medium text-[#062443]">
                    {lang === 'vi' ? COMPANY_INFO.address : COMPANY_INFO.addressEn}
                  </span>
                </div>
              </div>
              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href={COMPANY_INFO.hotlineHref}
                  className="inline-flex items-center gap-1.5 font-bold text-[#008DC4] hover:text-[#034C81] tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Hotline: {COMPANY_INFO.hotline}</span>
                </a>
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#034C81] hover:underline"
                >
                  Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OceanWaveDivider topColor="#FFFFFF" bottomColor="#EAF6FC" />

      {/* SECTION 06: SÁU NHÓM DỊCH VỤ CHÍNH (3x2 Grid) */}
      <section className="py-16 md:py-20 bg-[#EAF6FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1.5">
                {lang === 'vi' ? 'Hệ thống 6 nhóm dịch vụ · 24 hạng mục chi tiết' : '6 Core Groups · 24 Specialized Services'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                {lang === 'vi' ? 'Danh Mục Dịch Vụ Chính' : 'Core Marine & Underwater Services'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/dich-vu/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#034C81] hover:text-[#008DC4] transition-colors cursor-pointer"
            >
              <span>{t(lang, 'viewAll')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_GROUPS.map((group) => {
              const subServices = getServicesByGroup(group.id);
              return (
                <article
                  key={group.id}
                  className="group bg-white rounded-2xl border border-[#034C81]/12 overflow-hidden flex flex-col cyan-hover-card"
                >
                  <div className="relative h-48 overflow-hidden bg-[#062443]">
                    <ResilientImage
                      src={group.image}
                      alt={lang === 'vi' ? group.nameVi : group.nameEn}
                      className="w-full h-full object-cover hover-zoom-img"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#062443]/80 via-[#062443]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="font-mono-data text-xs font-bold text-[#06B6D4]">
                        {lang === 'vi' ? `Nhóm ${group.order}` : `Group ${group.order}`}
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-[#062443]/80 border border-[#06B6D4]/40 flex items-center justify-center text-[#06B6D4]">
                        {GROUP_ICONS[group.id]}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#062443]">
                        <a
                          href={`/dich-vu/${group.slug}/`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/dich-vu/${group.slug}/`);
                          }}
                          className="hover:text-[#008DC4] transition-colors"
                        >
                          {lang === 'vi' ? group.nameVi : group.nameEn}
                        </a>
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#4B6584] leading-relaxed">
                        {lang === 'vi' ? group.shortDescVi : group.shortDescEn}
                      </p>

                      <ul className="mt-4 pt-3 border-t border-[#034C81]/10 space-y-1.5">
                        {subServices.map((sub) => (
                          <li key={sub.id}>
                            <a
                              href={`/dich-vu/${sub.slug}/`}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(`/dich-vu/${sub.slug}/`);
                              }}
                              className="text-xs font-medium text-[#1E3A5F] hover:text-[#008DC4] flex items-center justify-between gap-2 py-0.5 transition-colors"
                            >
                              <span>• {lang === 'vi' ? sub.nameVi : sub.nameEn}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#008DC4] shrink-0" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#034C81]/10 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/dich-vu/${group.slug}/`)}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-[#062443] hover:bg-[#034C81] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {t(lang, 'viewDetails')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuickQuote(lang === 'vi' ? group.nameVi : group.nameEn)}
                        className="flex-1 py-2.5 px-3 rounded-lg border border-[#008DC4] text-[#034C81] hover:bg-[#EAF6FC] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {t(lang, 'requestQuote')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <OceanWaveDivider topColor="#EAF6FC" bottomColor="#FFFFFF" />

      {/* SECTION 07: DỊCH VỤ NỔI BẬT (TAB + CAROUSEL) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Danh mục kỹ thuật chuyên sâu' : 'Featured Technical Scopes'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                {lang === 'vi' ? 'Dịch Vụ Nổi Bật Theo Nhóm' : 'Featured Services by Discipline'}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCarouselOffset((o) => Math.max(0, o - 1))}
                disabled={carouselOffset === 0}
                className="w-9 h-9 rounded-lg border border-[#034C81]/20 flex items-center justify-center text-[#062443] disabled:opacity-35 hover:bg-[#EAF6FC] cursor-pointer"
                aria-label={lang === 'vi' ? 'Dịch vụ trước' : 'Previous services'}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCarouselOffset((o) =>
                    Math.min(Math.max(0, featuredServicesList.length - 3), o + 1),
                  )
                }
                disabled={carouselOffset >= Math.max(0, featuredServicesList.length - 3)}
                className="w-9 h-9 rounded-lg border border-[#034C81]/20 flex items-center justify-center text-[#062443] disabled:opacity-35 hover:bg-[#EAF6FC] cursor-pointer"
                aria-label={lang === 'vi' ? 'Dịch vụ tiếp' : 'Next services'}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAF6FC] rounded-xl mb-7">
            {[
              { id: 'all', vi: 'Tất cả', en: 'All' },
              { id: 'lan-cong-nghiep', vi: 'Lặn công nghiệp', en: 'Industrial Diving' },
              { id: 'dich-vu-truc-vot', vi: 'Trục vớt', en: 'Salvage' },
              { id: 'dich-vu-tau-bien', vi: 'Sửa chữa tàu', en: 'Ship Repair' },
              { id: 'thi-cong-cong-trinh-duoi-nuoc', vi: 'Thi công dưới nước', en: 'Construction' },
              { id: 'dich-vu-cang-bien', vi: 'Cảng biển', en: 'Port & Harbor' },
              { id: 'dich-vu-dau-khi-va-nang-luong', vi: 'Ngoài khơi', en: 'Offshore' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFeaturedTab(tab.id);
                  setCarouselOffset(0);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  featuredTab === tab.id
                    ? 'bg-[#034C81] text-white shadow-sm'
                    : 'text-[#062443] hover:bg-white/80'
                }`}
              >
                {lang === 'vi' ? tab.vi : tab.en}
              </button>
            ))}
          </div>

          {/* 3-Card Carousel View */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleCarouselServices.map((srv) => {
              const grp = SERVICE_GROUPS.find((g) => g.id === srv.groupId);
              return (
                <article
                  key={srv.id}
                  className="group rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden flex flex-col cyan-hover-card"
                >
                  <div className="h-44 overflow-hidden bg-[#062443]">
                    <ResilientImage
                      src={srv.image}
                      alt={lang === 'vi' ? srv.nameVi : srv.nameEn}
                      className="w-full h-full object-cover hover-zoom-img"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-medium text-[#008DC4]">
                        {grp ? (lang === 'vi' ? grp.nameVi : grp.nameEn) : ''}
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#062443] mt-1">
                        {lang === 'vi' ? srv.nameVi : srv.nameEn}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#4B6584] leading-relaxed">
                        {lang === 'vi' ? srv.shortDescVi : srv.shortDescEn}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#034C81]/10 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/dich-vu/${srv.slug}/`)}
                        className="text-xs font-bold text-[#034C81] hover:text-[#008DC4] cursor-pointer"
                      >
                        {t(lang, 'viewDetails')} →
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenBooking(srv.groupId, srv.id)}
                        className="text-xs font-semibold text-[#008DC4] hover:underline cursor-pointer"
                      >
                        {t(lang, 'bookConsultation')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 08: KHU VỰC PHỤC VỤ (LOCAL SEO) */}
      <section className="py-16 ocean-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#06B6D4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Định hướng mở rộng Local SEO' : 'Regional Service Orientation'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {lang === 'vi' ? 'Khu Vực Định Hướng Phục Vụ' : 'Target Service Regions'}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#EAF6FC]/80 max-w-2xl">
                {lang === 'vi'
                  ? 'Danh sách khu vực định hướng mở rộng tư vấn kỹ thuật và SEO địa phương. Phạm vi triển khai thực tế được xác nhận theo từng công trình.'
                  : 'Target local SEO and technical inquiry zones. Actual mobilization scope is confirmed per project.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/khu-vuc/')}
              className="px-4 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {t(lang, 'viewAll')} ({LOCATIONS.length})
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'all', vi: 'Tất cả khu vực', en: 'All Regions' },
              { id: 'south', vi: 'Miền Nam & ĐBSCL', en: 'South & Mekong' },
              { id: 'central-north', vi: 'Miền Trung & Miền Bắc', en: 'Central & North' },
              { id: 'maritime', vi: 'Cảng biển & Ngoài khơi', en: 'Ports & Offshore' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLocRegionFilter(f.id as typeof locRegionFilter)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  locRegionFilter === f.id
                    ? 'bg-[#06B6D4] text-[#062443]'
                    : 'bg-white/10 text-[#EAF6FC] hover:bg-white/20'
                }`}
              >
                {lang === 'vi' ? f.vi : f.en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLocations.map((loc) => (
              <article
                key={loc.id}
                className="ocean-glass rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 overflow-hidden relative">
                    <ResilientImage
                      src={loc.image}
                      alt={lang === 'vi' ? loc.nameVi : loc.nameEn}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#062443]/85 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-2.5 left-4 flex items-center gap-1.5 text-sm font-bold text-white">
                      <MapPin className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
                      <span>{lang === 'vi' ? loc.nameVi : loc.nameEn}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#EAF6FC]/85 leading-relaxed">
                      {lang === 'vi' ? loc.demandVi : loc.demandEn}
                    </p>
                    <div className="mt-3 text-[11px] text-[#06B6D4]">
                      {loc.relatedServiceIds
                        .slice(0, 2)
                        .map((sid) => {
                          const s = SERVICES.find((x) => x.id === sid);
                          return s ? (lang === 'vi' ? s.nameVi : s.nameEn) : '';
                        })
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/khu-vuc/${loc.slug}/`)}
                    className="w-full py-2 px-3 rounded-lg bg-[#008DC4] hover:bg-[#06B6D4] hover:text-[#062443] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'vi' ? 'Xem dịch vụ tại khu vực' : 'View regional services'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09: LĨNH VỰC KHÁCH HÀNG B2B */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Đối tượng phục vụ B2B' : 'B2B Industry Sectors'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                {lang === 'vi' ? 'Lĩnh Vực Khách Hàng Phục Vụ' : 'Industries & Clients Served'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/linh-vuc/')}
              className="text-sm font-semibold text-[#034C81] hover:text-[#008DC4] cursor-pointer"
            >
              {t(lang, 'viewAll')} ({CLIENT_SECTORS.length}) →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLIENT_SECTORS.slice(0, 6).map((sector, idx) => (
              <article
                key={sector.id}
                className="p-5 rounded-2xl border border-[#034C81]/14 bg-[#EAF6FC]/35 flex flex-col justify-between cyan-hover-card"
              >
                <div>
                  <div className="font-mono-data text-xs font-bold text-[#008DC4]">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#062443] mt-1">
                    {lang === 'vi' ? sector.nameVi : sector.nameEn}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#4B6584] leading-relaxed">
                    {lang === 'vi' ? sector.summaryVi : sector.summaryEn}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#034C81]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/linh-vuc/#${sector.slug}`)}
                    className="text-xs font-semibold text-[#034C81] hover:text-[#008DC4] cursor-pointer"
                  >
                    {lang === 'vi' ? 'Xem giải pháp theo lĩnh vực →' : 'View sector solutions →'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: QUY TRÌNH TIẾP NHẬN VÀ TRIỂN KHAI (TIMELINE 6 BƯỚC) */}
      <section className="py-16 bg-[#EAF6FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
              {lang === 'vi' ? 'Quy trình đề xuất minh bạch' : 'Proposed Execution Workflow'}
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
              {lang === 'vi'
                ? 'Quy Trình Tiếp Nhận Và Triển Khai Dịch Vụ'
                : '6-Step Service Intake & Delivery Process'}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#4B6584]">
              {lang === 'vi'
                ? 'Quy trình đề xuất tiêu chuẩn cho công trình dưới nước (áp dụng linh hoạt theo xác nhận thực tế với từng khách hàng).'
                : 'Proposed standard marine workflow (tailored and confirmed with each client per site scope).'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_WORKFLOW.map((wf) => (
              <div
                key={wf.step}
                className="bg-white rounded-2xl p-5 border border-[#034C81]/12 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 font-mono-data text-xs font-bold text-[#008DC4]">
                    <span>{lang === 'vi' ? `Bước 0${wf.step}` : `Step 0${wf.step}`}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#062443] mt-1.5">
                    {lang === 'vi' ? wf.titleVi : wf.titleEn}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#4B6584] leading-relaxed">
                    {lang === 'vi' ? wf.descVi : wf.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: DỰ ÁN VÀ CÔNG TRÌNH (MINH HỌA GIAO DIỆN) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Thư viện dự án · Nhãn minh họa giao diện' : 'Project Library · Interface Demo Entries'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                {lang === 'vi' ? 'Hồ Sơ Dự Án & Công Trình (Minh Họa)' : 'Project Showcase (UI Demo Samples)'}
              </h2>
              <p className="mt-1.5 text-xs text-[#4B6584]">
                {lang === 'vi'
                  ? 'Các mục dưới đây là mẫu minh họa cấu trúc trình bày hồ sơ dự án. Dự án thực tế chỉ công bố khi có xác nhận của doanh nghiệp và chủ đầu tư.'
                  : 'Entries below illustrate the project portfolio structure. Verified client case studies are published only upon authorization.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/du-an/')}
              className="text-sm font-semibold text-[#034C81] hover:text-[#008DC4] cursor-pointer"
            >
              {t(lang, 'viewAll')} →
            </button>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7 p-4 rounded-xl bg-[#EAF6FC]/70 border border-[#034C81]/10">
            <select
              value={projServiceFilter}
              onChange={(e) => setProjServiceFilter(e.target.value)}
              aria-label={lang === 'vi' ? 'Lọc theo loại dịch vụ' : 'Filter by service type'}
              className="h-10 px-3 rounded-lg border border-[#034C81]/20 bg-white text-xs font-semibold text-[#062443]"
            >
              <option value="all">{lang === 'vi' ? 'Tất cả loại dịch vụ' : 'All Service Types'}</option>
              <option value="lan-khao-sat">{lang === 'vi' ? 'Lặn khảo sát' : 'Survey Diving'}</option>
              <option value="truc-vot">{lang === 'vi' ? 'Trục vớt' : 'Salvage'}</option>
              <option value="sua-chua-tau">{lang === 'vi' ? 'Sửa chữa tàu' : 'Ship Repair'}</option>
              <option value="thi-cong-duoi-nuoc">{lang === 'vi' ? 'Thi công dưới nước' : 'Underwater Construction'}</option>
              <option value="cang-bien">{lang === 'vi' ? 'Cảng biển' : 'Port & Harbor'}</option>
              <option value="ngoai-khoi">{lang === 'vi' ? 'Ngoài khơi' : 'Offshore'}</option>
            </select>

            <select
              value={projLocationFilter}
              onChange={(e) => setProjLocationFilter(e.target.value)}
              aria-label={lang === 'vi' ? 'Lọc theo khu vực' : 'Filter by region'}
              className="h-10 px-3 rounded-lg border border-[#034C81]/20 bg-white text-xs font-semibold text-[#062443]"
            >
              <option value="all">{lang === 'vi' ? 'Tất cả khu vực' : 'All Regions'}</option>
              {LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {lang === 'vi' ? loc.nameVi : loc.nameEn}
                </option>
              ))}
            </select>

            <select
              value={projYearFilter}
              onChange={(e) => setProjYearFilter(e.target.value)}
              aria-label={lang === 'vi' ? 'Lọc theo năm' : 'Filter by year'}
              className="h-10 px-3 rounded-lg border border-[#034C81]/20 bg-white text-xs font-semibold text-[#062443]"
            >
              <option value="all">{lang === 'vi' ? 'Tất cả năm' : 'All Years'}</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="p-8 rounded-2xl border border-[#034C81]/15 text-center text-sm text-[#4B6584]">
              {lang === 'vi'
                ? 'Không có hồ sơ mẫu phù hợp bộ lọc hiện tại.'
                : 'No sample project entries match the current filter.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((proj: DemoProject) => (
                <article
                  key={proj.id}
                  className="group rounded-2xl border border-[#034C81]/15 bg-white overflow-hidden flex flex-col cyan-hover-card"
                >
                  <div
                    className="relative h-44 overflow-hidden bg-[#062443] cursor-pointer"
                    onClick={() =>
                      onOpenImageModal(proj.image, lang === 'vi' ? proj.titleVi : proj.titleEn)
                    }
                  >
                    <ResilientImage
                      src={proj.image}
                      alt={lang === 'vi' ? proj.titleVi : proj.titleEn}
                      className="w-full h-full object-cover hover-zoom-img"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#062443]/80 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between text-[11px] text-white font-semibold">
                      <span>{lang === 'vi' ? 'Minh họa giao diện' : 'UI Demo Sample'}</span>
                      <span className="font-mono-data">{proj.year}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#008DC4] font-medium">
                        <span>{lang === 'vi' ? proj.serviceTypeLabelVi : proj.serviceTypeLabelEn}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lang === 'vi' ? proj.locationNameVi : proj.locationNameEn}</span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#062443] mt-1.5 leading-snug">
                        {lang === 'vi' ? proj.titleVi : proj.titleEn}
                      </h3>
                      <p className="mt-2 text-xs text-[#4B6584] leading-relaxed">
                        {lang === 'vi' ? proj.scopeVi : proj.scopeEn}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#034C81]/10 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/du-an/${proj.slug}/`)}
                        className="text-xs font-bold text-[#034C81] hover:text-[#008DC4] cursor-pointer"
                      >
                        {t(lang, 'viewDetails')} →
                      </button>
                      {proj.videoId && (
                        <button
                          type="button"
                          onClick={() => {
                            const vid = videos.find((v) => v.id === proj.videoId);
                            if (vid) onOpenVideoModal(vid);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#008DC4] hover:underline cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Video</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 12: SLIDE VIDEO CAROUSEL */}
      <section className="py-16 bg-[#062443] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#06B6D4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Kênh tư liệu thi công thực tế' : 'Field Documentation Video Carousel'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {lang === 'vi' ? 'Video Hoạt Động & Khảo Sát Dưới Nước' : 'Underwater Operations & Survey Video'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/video/')}
              className="text-xs font-semibold text-[#06B6D4] hover:underline cursor-pointer"
            >
              {lang === 'vi' ? 'Mở thư viện Video' : 'Open Video Library'} →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Main Video Slot */}
            <div className="lg:col-span-8 bg-[#034C81]/35 rounded-2xl border border-[#06B6D4]/25 overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-video bg-[#041a31]">
                {activeVideo.youtubeUrl ? (
                  <iframe
                    src={activeVideo.youtubeUrl}
                    title={lang === 'vi' ? activeVideo.titleVi : activeVideo.titleEn}
                    className="w-full h-full"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : activeVideo.mp4Url ? (
                  <video
                    src={activeVideo.mp4Url}
                    controls
                    preload="metadata"
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <ResilientImage
                      src={activeVideo.thumbnail}
                      alt={lang === 'vi' ? activeVideo.titleVi : activeVideo.titleEn}
                      className="w-full h-full object-cover opacity-45"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#062443]/60">
                      <Video className="w-10 h-10 text-[#06B6D4] mb-3" aria-hidden="true" />
                      <div className="text-sm sm:text-base font-bold text-white">
                        {lang === 'vi' ? 'Chưa cập nhật video thực tế' : 'Video Not Yet Uploaded'}
                      </div>
                      <p className="mt-1.5 text-xs text-[#EAF6FC]/80 max-w-md">
                        {lang === 'vi'
                          ? 'Hệ thống sẵn sàng phát YouTube Embed hoặc file MP4 (không tự phát âm thanh). Quản trị viên có thể cấu hình URL video ngay bên dưới để xem thử.'
                          : 'Ready for YouTube Embed or MP4 playback (muted by default). Administrators can configure a URL below to preview.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setTempYoutubeUrl(activeVideo.youtubeUrl);
                          setTempMp4Url(activeVideo.mp4Url);
                          setEditingVideoUrl((v) => !v);
                        }}
                        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#008DC4] hover:bg-[#06B6D4] hover:text-[#062443] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Cấu hình URL Video' : 'Configure Video URL'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {editingVideoUrl && (
                <div className="p-4 bg-[#062443] border-t border-white/10 space-y-2.5 text-xs">
                  <div className="font-semibold text-[#06B6D4]">
                    {lang === 'vi' ? 'Cấu hình nguồn video (Demo Local)' : 'Video Source Configuration (Local Demo)'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="url"
                      value={tempYoutubeUrl}
                      onChange={(e) => setTempYoutubeUrl(e.target.value)}
                      placeholder="https://www.youtube.com/embed/..."
                      className="h-9 px-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50"
                    />
                    <input
                      type="url"
                      value={tempMp4Url}
                      onChange={(e) => setTempMp4Url(e.target.value)}
                      placeholder="https://.../video.mp4"
                      className="h-9 px-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateVideoUrl(activeVideo.id, tempYoutubeUrl.trim(), tempMp4Url.trim());
                        setEditingVideoUrl(false);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#008DC4] text-white font-semibold cursor-pointer"
                    >
                      {lang === 'vi' ? 'Lưu URL' : 'Save URL'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingVideoUrl(false)}
                      className="px-3 py-1.5 text-[#EAF6FC]/70 hover:text-white cursor-pointer"
                    >
                      {lang === 'vi' ? 'Đóng' : 'Close'}
                    </button>
                  </div>
                </div>
              )}

              <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#06B6D4]">
                    {lang === 'vi' ? activeVideo.categoryLabelVi : activeVideo.categoryLabelEn}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-0.5">
                    {lang === 'vi' ? activeVideo.titleVi : activeVideo.titleEn}
                  </h3>
                  <p className="text-xs text-[#EAF6FC]/80 mt-1">
                    {lang === 'vi' ? activeVideo.descVi : activeVideo.descEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenVideoModal(activeVideo)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Mở Popup Lightbox' : 'Open Lightbox'}</span>
                </button>
              </div>
            </div>

            {/* Right Playlist */}
            <div className="lg:col-span-4 space-y-2.5 flex flex-col justify-between">
              {videos.map((v, idx) => {
                const isSelected = v.id === activeVideo.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setActiveVideoId(v.id);
                      setEditingVideoUrl(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#034C81] border-[#06B6D4]'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="w-20 h-14 rounded-lg overflow-hidden shrink-0 bg-[#041a31]">
                      <ResilientImage
                        src={v.thumbnail}
                        alt={lang === 'vi' ? v.titleVi : v.titleEn}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono-data text-[#06B6D4]">
                        0{idx + 1} · {lang === 'vi' ? v.categoryLabelVi : v.categoryLabelEn}
                      </div>
                      <div className="text-xs font-semibold text-white line-clamp-2 mt-0.5">
                        {lang === 'vi' ? v.titleVi : v.titleEn}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: MÁY MÓC VÀ TRANG THIẾT BỊ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Huy động theo hạng mục thực tế' : 'Project-Matched Equipment'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                {lang === 'vi' ? 'Máy Móc & Trang Thiết Bị Chuyên Ngành' : 'Commercial Diving & Marine Equipment'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/may-moc-thiet-bi/')}
              className="text-sm font-semibold text-[#034C81] hover:text-[#008DC4] cursor-pointer"
            >
              {t(lang, 'viewDetails')} →
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {EQUIPMENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveEquipId(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeEquipId === cat.id
                    ? 'bg-[#034C81] text-white'
                    : 'bg-[#EAF6FC] text-[#062443] hover:bg-[#008DC4]/15'
                }`}
              >
                {lang === 'vi' ? cat.nameVi : cat.nameEn}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-2xl border border-[#034C81]/15 bg-[#EAF6FC]/40 overflow-hidden">
            <div className="lg:col-span-5 min-h-[260px]">
              <ResilientImage
                src={activeEquip.image}
                alt={lang === 'vi' ? activeEquip.nameVi : activeEquip.nameEn}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#008DC4] mb-2">
                <HardHat className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'vi'
                    ? 'Danh mục thiết bị định hướng nghiệp vụ'
                    : 'Operational Equipment Category'}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#062443]">
                {lang === 'vi' ? activeEquip.nameVi : activeEquip.nameEn}
              </h3>
              <p className="mt-2 text-sm text-[#4B6584] leading-relaxed">
                {lang === 'vi' ? activeEquip.descVi : activeEquip.descEn}
              </p>
              <ul className="mt-4 space-y-2">
                {(lang === 'vi' ? activeEquip.itemsVi : activeEquip.itemsEn).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#062443]">
                    <Check className="w-4 h-4 text-[#008DC4] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-[#4B6584] pt-3 border-t border-[#034C81]/10">
                {lang === 'vi'
                  ? 'Lưu ý: Danh mục thiết bị triển khai cụ thể sẽ được xác nhận theo độ sâu, điều kiện thủy văn và hồ sơ kỹ thuật của từng công trình.'
                  : 'Note: Exact deployed equipment spread is confirmed according to working depth and project technical specs.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: GIÁ TRỊ VÀ ĐỊNH HƯỚNG DỊCH VỤ */}
      <section className="py-16 bg-[#EAF6FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-9">
            <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
              {lang === 'vi' ? 'Nguyên tắc vận hành' : 'Operating Principles'}
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
              {lang === 'vi' ? 'Giá Trị Và Định Hướng Dịch Vụ' : 'Service Values & Commitments'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.id}
                className="bg-white rounded-2xl p-5 border border-[#034C81]/12 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-data text-xs font-bold text-[#008DC4]">0{idx + 1}</span>
                    <Shield className="w-5 h-5 text-[#034C81]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#062443]">
                    {lang === 'vi' ? val.titleVi : val.titleEn}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#4B6584] leading-relaxed">
                    {lang === 'vi' ? val.descVi : val.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: TIN TỨC VÀ KIẾN THỨC */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Kiến thức kỹ thuật & Tin doanh nghiệp' : 'Technical Articles & Company News'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                {lang === 'vi' ? 'Tin Tức & Kiến Thức Hàng Hải' : 'News & Marine Engineering Insights'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/tin-tuc/')}
              className="text-sm font-semibold text-[#034C81] hover:text-[#008DC4] cursor-pointer"
            >
              {t(lang, 'viewAll')} →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEWS_ARTICLES.slice(0, 3).map((art) => (
              <article
                key={art.id}
                className="group rounded-2xl border border-[#034C81]/14 bg-white overflow-hidden flex flex-col cyan-hover-card"
              >
                <div className="h-44 overflow-hidden bg-[#062443]">
                  <ResilientImage
                    src={art.image}
                    alt={lang === 'vi' ? art.titleVi : art.titleEn}
                    className="w-full h-full object-cover hover-zoom-img"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#4B6584]">
                      <span className="font-semibold text-[#008DC4]">
                        {lang === 'vi' ? art.categoryVi : art.categoryEn}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={art.publishedDate} className="tabular-nums">
                        {art.publishedDate}
                      </time>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#062443] mt-2 leading-snug">
                      <a
                        href={`/tin-tuc/${art.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/tin-tuc/${art.slug}/`);
                        }}
                        className="hover:text-[#008DC4] transition-colors"
                      >
                        {lang === 'vi' ? art.titleVi : art.titleEn}
                      </a>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#4B6584] line-clamp-3 leading-relaxed">
                      {lang === 'vi' ? art.excerptVi : art.excerptEn}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#034C81]/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#4B6584] truncate">
                      {art.tags.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/tin-tuc/${art.slug}/`)}
                      className="text-xs font-bold text-[#034C81] hover:text-[#008DC4] whitespace-nowrap cursor-pointer"
                    >
                      {t(lang, 'readMore')} →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: TAGS SEO – DỊCH VỤ ĐƯỢC QUAN TÂM */}
      <section className="py-14 bg-[#EAF6FC]/65 border-y border-[#034C81]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Phân loại chủ đề & liên kết nội bộ' : 'Topic Taxonomy & Internal Links'}
              </div>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#062443]">
                {lang === 'vi' ? 'Chủ Đề & Dịch Vụ Được Quan Tâm (Tags SEO)' : 'Explore Topics & Services (SEO Tags)'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/tags/')}
              className="text-xs font-semibold text-[#034C81] hover:underline cursor-pointer"
            >
              {lang === 'vi' ? 'Xem bảng quản lý Tags SEO' : 'Open SEO Tags Explorer'} →
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            {(
              [
                { id: 'all', vi: 'Tất cả nhóm từ khóa', en: 'All Topics' },
                { id: 'service', vi: 'Từ khóa dịch vụ', en: 'Service Keywords' },
                { id: 'location', vi: 'Từ khóa khu vực', en: 'Region Keywords' },
                { id: 'problem', vi: 'Từ khóa vấn đề', en: 'Problem / Need' },
                { id: 'english', vi: 'Từ khóa tiếng Anh', en: 'English Keywords' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTagCategoryFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  tagCategoryFilter === tab.id
                    ? 'bg-[#034C81] text-white'
                    : 'bg-white border border-[#034C81]/15 text-[#062443] hover:bg-[#EAF6FC]'
                }`}
              >
                {lang === 'vi' ? tab.vi : tab.en}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {filteredTags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => onNavigate(tag.targetUrl)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#034C81]/15 hover:border-[#008DC4] hover:text-[#008DC4] text-xs font-semibold text-[#062443] transition-colors cursor-pointer"
              >
                <Tag className="w-3.5 h-3.5 text-[#008DC4]" aria-hidden="true" />
                <span>{tag.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 17: FORM ĐẶT LỊCH TƯ VẤN */}
      <section id="dat-lich-tu-van" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
              {lang === 'vi' ? 'Tiếp nhận thông tin công trình' : 'Project Intake & Survey Request'}
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
              {lang === 'vi' ? 'Đặt Lịch Tư Vấn & Khảo Sát Công Trình' : 'Book Technical Consultation & Survey'}
            </h2>
            <p className="mt-2 text-sm text-[#4B6584]">
              {lang === 'vi'
                ? 'Điền thông tin nhu cầu bên dưới hoặc gọi trực tiếp Hotline 0788424243 để trao đổi phương án kỹ thuật.'
                : 'Complete the brief below or call Hotline 0788424243 directly to discuss your marine project.'}
            </p>
          </div>
          <ConsultationForm lang={lang} onNavigate={onNavigate} />
        </div>
      </section>

      {/* SECTION 18: CÂU HỎI THƯỜNG GẶP – Q&A */}
      <section className="py-16 bg-[#EAF6FC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-semibold text-[#008DC4] tracking-wide uppercase mb-1">
                {lang === 'vi' ? 'Giải đáp kỹ thuật & Quy trình' : 'Technical & Process Q&A'}
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#062443]">
                {lang === 'vi' ? 'Câu Hỏi Thường Gặp (15 Q&A)' : 'Frequently Asked Questions (15 Q&A)'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/cau-hoi-thuong-gap/')}
              className="text-xs font-semibold text-[#034C81] hover:underline cursor-pointer"
            >
              {lang === 'vi' ? 'Mở trang Q&A đầy đủ' : 'Open Full FAQ Page'} →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6">
            <div className="md:col-span-7 relative">
              <Search
                className="w-4 h-4 text-[#4B6584] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder={lang === 'vi' ? 'Tìm kiếm câu hỏi (ví dụ: trục vớt, chân vịt, khảo sát)...' : 'Search questions...'}
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#034C81]/20 bg-white text-sm focus:outline-none focus:border-[#008DC4]"
              />
            </div>
            <div className="md:col-span-5">
              <select
                value={faqGroupFilter}
                onChange={(e) => setFaqGroupFilter(e.target.value)}
                aria-label={lang === 'vi' ? 'Lọc câu hỏi theo nhóm dịch vụ' : 'Filter FAQ by service group'}
                className="w-full h-11 px-3.5 rounded-xl border border-[#034C81]/20 bg-white text-sm font-medium text-[#062443]"
              >
                <option value="all">{t(lang, 'allGroups')}</option>
                {SERVICE_GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.order}. {lang === 'vi' ? g.nameVi : g.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-[#034C81]/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#EAF6FC]/40 transition-colors cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#062443]">
                      <span className="font-mono-data text-[#008DC4] mr-2">
                        {String(faq.id).padStart(2, '0')}.
                      </span>
                      {lang === 'vi' ? faq.questionVi : faq.questionEn}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#034C81] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#1E3A5F] leading-relaxed border-t border-[#034C81]/10">
                      {lang === 'vi' ? faq.answerVi : faq.answerEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
