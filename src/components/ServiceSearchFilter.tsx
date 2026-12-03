import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Language } from '../data/company';
import { t } from '../data/i18n';
import { CURATED_SERVICE_REGION_PAGES, LOCATIONS } from '../data/locations';
import { SERVICE_GROUPS, SERVICES } from '../data/services';

interface ServiceSearchFilterProps {
  lang: Language;
  onNavigate: (route: string) => void;
}

export const ServiceSearchFilter: React.FC<ServiceSearchFilterProps> = ({ lang, onNavigate }) => {
  const [keyword, setKeyword] = useState('');
  const [groupId, setGroupId] = useState('');
  const [serviceSlug, setServiceSlug] = useState('');
  const [locationSlug, setLocationSlug] = useState('');

  const filteredServices = useMemo(() => {
    if (!groupId) return SERVICES;
    return SERVICES.filter((s) => s.groupId === groupId);
  }, [groupId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if there is an exact curated service + region page
    if (serviceSlug && locationSlug) {
      const curated = CURATED_SERVICE_REGION_PAGES.find(
        (c) => c.serviceSlug === serviceSlug && c.locationSlug === locationSlug,
      );
      if (curated) {
        onNavigate(`/dich-vu/${curated.serviceSlug}/${curated.locationSlug}/`);
        return;
      }
      // Otherwise navigate to the service detail with location context query param without creating mass doorway pages
      onNavigate(`/dich-vu/${serviceSlug}/?khu-vuc=${locationSlug}`);
      return;
    }

    if (serviceSlug) {
      onNavigate(`/dich-vu/${serviceSlug}/`);
      return;
    }

    if (groupId && !keyword.trim() && !locationSlug) {
      onNavigate(`/dich-vu/${groupId}/`);
      return;
    }

    if (locationSlug && !keyword.trim() && !groupId) {
      onNavigate(`/khu-vuc/${locationSlug}/`);
      return;
    }

    const params = new URLSearchParams();
    if (keyword.trim()) params.set('q', keyword.trim());
    if (groupId) params.set('group', groupId);
    if (locationSlug) params.set('region', locationSlug);
    onNavigate(`/tim-kiem/?${params.toString()}`);
  };

  return (
    <section
      className="relative z-30 -mt-8 px-4 sm:px-6 max-w-7xl mx-auto"
      aria-label={lang === 'vi' ? 'Thanh tìm kiếm dịch vụ' : 'Service Navigation Search'}
    >
      <form
        onSubmit={handleSubmit}
        className="ocean-glass-light rounded-2xl shadow-xl p-4 md:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-3">
          <label htmlFor="search-kw" className="block text-xs font-semibold text-[#034C81] mb-1.5">
            {lang === 'vi' ? 'Từ khóa dịch vụ' : 'Keyword'}
          </label>
          <input
            id="search-kw"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder={t(lang, 'searchPlaceholder')}
            className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 bg-white text-sm text-[#062443] placeholder:text-[#4B6584]/70 focus:outline-none focus:border-[#008DC4]"
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="search-grp" className="block text-xs font-semibold text-[#034C81] mb-1.5">
            {lang === 'vi' ? 'Nhóm dịch vụ' : 'Service Group'}
          </label>
          <select
            id="search-grp"
            value={groupId}
            onChange={(e) => {
              setGroupId(e.target.value);
              setServiceSlug('');
            }}
            className="w-full h-11 px-3 rounded-lg border border-[#034C81]/20 bg-white text-sm text-[#062443] focus:outline-none focus:border-[#008DC4]"
          >
            <option value="">{t(lang, 'allGroups')}</option>
            {SERVICE_GROUPS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.order}. {lang === 'vi' ? g.nameVi : g.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="search-srv" className="block text-xs font-semibold text-[#034C81] mb-1.5">
            {lang === 'vi' ? 'Dịch vụ chi tiết' : 'Detailed Service'}
          </label>
          <select
            id="search-srv"
            value={serviceSlug}
            onChange={(e) => setServiceSlug(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#034C81]/20 bg-white text-sm text-[#062443] focus:outline-none focus:border-[#008DC4]"
          >
            <option value="">{t(lang, 'allServices')}</option>
            {filteredServices.map((s) => (
              <option key={s.id} value={s.slug}>
                {lang === 'vi' ? s.nameVi : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="search-loc" className="block text-xs font-semibold text-[#034C81] mb-1.5">
            {lang === 'vi' ? 'Khu vực' : 'Region'}
          </label>
          <select
            id="search-loc"
            value={locationSlug}
            onChange={(e) => setLocationSlug(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#034C81]/20 bg-white text-sm text-[#062443] focus:outline-none focus:border-[#008DC4]"
          >
            <option value="">{t(lang, 'allRegions')}</option>
            {LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.slug}>
                {lang === 'vi' ? loc.nameVi : loc.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-[#008DC4] hover:bg-[#034C81] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{t(lang, 'searchBtn')}</span>
          </button>
        </div>
      </form>
    </section>
  );
};
