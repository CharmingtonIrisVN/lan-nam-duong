import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeaderNav } from './components/HeaderNav';
import { HeroSlideshow } from './components/HeroSlideshow';
import { HomeSections } from './components/HomeSections';
import { InternalPages } from './components/InternalPages';
import { ActiveModalState, ModalsAndWidgets } from './components/ModalsAndWidgets';
import { ServiceSearchFilter } from './components/ServiceSearchFilter';
import { COMPANY_INFO, Language } from './data/company';
import { FAQ_ITEMS, INITIAL_VIDEOS, NEWS_ARTICLES, SEO_TAGS, VideoItem } from './data/content';
import { CURATED_SERVICE_REGION_PAGES, getLocationBySlug } from './data/locations';
import { getGroupById, getServiceBySlug } from './data/services';

const SESSION_POPUP_KEY = 'nd_session_consult_prompt_shown';
const VIDEO_STORAGE_KEY = 'nd_demo_video_urls_v1';

function getInitialRoute(): string {
  const path = window.location.pathname || '/';
  const search = window.location.search || '';
  return `${path}${search}`;
}

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [route, setRoute] = useState<string>(() => getInitialRoute());
  const [modal, setModal] = useState<ActiveModalState>({ type: 'none' });
  const [videos, setVideos] = useState<VideoItem[]>(() => {
    try {
      const saved = localStorage.getItem(VIDEO_STORAGE_KEY);
      if (saved) {
        const map = JSON.parse(saved) as Record<string, { youtubeUrl?: string; mp4Url?: string }>;
        return INITIAL_VIDEOS.map((v) => ({
          ...v,
          youtubeUrl: map[v.id]?.youtubeUrl ?? v.youtubeUrl,
          mp4Url: map[v.id]?.mp4Url ?? v.mp4Url,
        }));
      }
    } catch {
      // Ignore storage error
    }
    return INITIAL_VIDEOS;
  });

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Optional desktop-only session-capped consultation prompt after 18s dwell (never blocks mobile arrival)
  useEffect(() => {
    if (window.innerWidth < 1024) return;
    try {
      if (sessionStorage.getItem(SESSION_POPUP_KEY)) return;
    } catch {
      return;
    }
    const timer = window.setTimeout(() => {
      setModal((prev) => {
        if (prev.type !== 'none') return prev;
        try {
          sessionStorage.setItem(SESSION_POPUP_KEY, '1');
        } catch {
          // Ignore storage error
        }
        return { type: 'booking' };
      });
    }, 18000);
    return () => window.clearTimeout(timer);
  }, []);

  // Dynamic SEO Title, Meta Description, OpenGraph, Canonical, JSON-LD, and html[lang]
  useEffect(() => {
    document.documentElement.lang = lang;
    const cleanPath = route.split('?')[0].split('#')[0] || '/';
    const segments = cleanPath.split('/').filter(Boolean);
    const origin = window.location.origin || 'https://lannamduong.vn';
    const canonicalUrl = `${origin}${cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`}`;

    let title =
      lang === 'vi'
        ? 'Lặn Nam Dương – Dịch Vụ Lặn Công Nghiệp & Trục Vớt Tàu Thuyền'
        : 'Nam Duong Diving Services – Commercial Diving & Marine Salvage';
    let desc: string =
      lang === 'vi' ? COMPANY_INFO.overviewVi : COMPANY_INFO.overviewEn;
    let breadcrumbItems: { name: string; item: string }[] = [
      { name: lang === 'vi' ? 'Trang chủ' : 'Home', item: `${origin}/` },
    ];
    let extraSchema: Record<string, unknown> | null = null;

    if (segments[0] === 'gioi-thieu') {
      title =
        lang === 'vi'
          ? 'Giới thiệu Công ty TNHH Dịch vụ Thương mại Lặn Nam Dương (MST 3502594779)'
          : 'About Nam Duong Diving Services Co., Ltd (Tax ID 3502594779)';
      desc = lang === 'vi' ? COMPANY_INFO.directionVi : COMPANY_INFO.directionEn;
      breadcrumbItems.push({ name: lang === 'vi' ? 'Giới thiệu' : 'About', item: canonicalUrl });
    } else if (segments[0] === 'dich-vu' && !segments[1]) {
      title =
        lang === 'vi'
          ? 'Hệ thống 6 nhóm & 24 dịch vụ lặn công nghiệp | Lặn Nam Dương'
          : '6 Groups & 24 Commercial Diving Services | Nam Duong Diving';
      breadcrumbItems.push({ name: lang === 'vi' ? 'Dịch vụ' : 'Services', item: canonicalUrl });
    } else if (segments[0] === 'dich-vu' && segments[1]) {
      const grp = getGroupById(segments[1]);
      const srv = getServiceBySlug(segments[1]);
      const loc = segments[2] ? getLocationBySlug(segments[2]) : undefined;
      breadcrumbItems.push({ name: lang === 'vi' ? 'Dịch vụ' : 'Services', item: `${origin}/dich-vu/` });

      if (srv && loc) {
        const curated = CURATED_SERVICE_REGION_PAGES.find(
          (c) => c.serviceSlug === srv.slug && c.locationSlug === loc.slug,
        );
        title = curated
          ? lang === 'vi'
            ? curated.seoTitleVi
            : curated.seoTitleEn
          : `${lang === 'vi' ? srv.nameVi : srv.nameEn} tại ${lang === 'vi' ? loc.nameVi : loc.nameEn} | Lặn Nam Dương`;
        desc = curated
          ? lang === 'vi'
            ? curated.metaDescVi
            : curated.metaDescEn
          : lang === 'vi'
          ? srv.metaDescVi
          : srv.metaDescEn;
        const parent = getGroupById(srv.groupId);
        if (parent) {
          breadcrumbItems.push({
            name: lang === 'vi' ? parent.nameVi : parent.nameEn,
            item: `${origin}/dich-vu/${parent.slug}/`,
          });
        }
        breadcrumbItems.push({
          name: `${lang === 'vi' ? srv.nameVi : srv.nameEn} (${lang === 'vi' ? loc.nameVi : loc.nameEn})`,
          item: canonicalUrl,
        });
        extraSchema = {
          '@type': 'Service',
          name: `${lang === 'vi' ? srv.nameVi : srv.nameEn} – ${lang === 'vi' ? loc.nameVi : loc.nameEn}`,
          description: desc,
          areaServed: lang === 'vi' ? loc.nameVi : loc.nameEn,
          provider: { '@type': 'Organization', name: COMPANY_INFO.legalName, telephone: COMPANY_INFO.hotline },
        };
      } else if (grp && loc) {
        const curated = CURATED_SERVICE_REGION_PAGES.find(
          (c) => c.serviceSlug === grp.slug && c.locationSlug === loc.slug,
        );
        title = curated
          ? lang === 'vi'
            ? curated.seoTitleVi
            : curated.seoTitleEn
          : `${lang === 'vi' ? grp.nameVi : grp.nameEn} tại ${lang === 'vi' ? loc.nameVi : loc.nameEn} | Lặn Nam Dương`;
        desc = curated
          ? lang === 'vi'
            ? curated.metaDescVi
            : curated.metaDescEn
          : lang === 'vi'
          ? `${grp.shortDescVi} ${loc.scopeNoteVi}`
          : `${grp.shortDescEn} ${loc.scopeNoteEn}`;
        breadcrumbItems.push(
          { name: lang === 'vi' ? grp.nameVi : grp.nameEn, item: `${origin}/dich-vu/${grp.slug}/` },
          { name: lang === 'vi' ? loc.nameVi : loc.nameEn, item: canonicalUrl },
        );
      } else if (srv) {
        title = lang === 'vi' ? srv.seoTitleVi : srv.seoTitleEn;
        desc = lang === 'vi' ? srv.metaDescVi : srv.metaDescEn;
        const parent = getGroupById(srv.groupId);
        if (parent) {
          breadcrumbItems.push({
            name: lang === 'vi' ? parent.nameVi : parent.nameEn,
            item: `${origin}/dich-vu/${parent.slug}/`,
          });
        }
        breadcrumbItems.push({ name: lang === 'vi' ? srv.nameVi : srv.nameEn, item: canonicalUrl });
        extraSchema = {
          '@type': 'Service',
          name: lang === 'vi' ? srv.nameVi : srv.nameEn,
          description: desc,
          provider: { '@type': 'Organization', name: COMPANY_INFO.legalName, telephone: COMPANY_INFO.hotline },
        };
      } else if (grp) {
        title = lang === 'vi' ? grp.seoTitleVi : grp.seoTitleEn;
        desc = lang === 'vi' ? grp.metaDescVi : grp.metaDescEn;
        breadcrumbItems.push({ name: lang === 'vi' ? grp.nameVi : grp.nameEn, item: canonicalUrl });
      }
    } else if (segments[0] === 'khu-vuc') {
      const loc = segments[1] ? getLocationBySlug(segments[1]) : undefined;
      breadcrumbItems.push({ name: lang === 'vi' ? 'Khu vực phục vụ' : 'Service Regions', item: `${origin}/khu-vuc/` });
      if (loc) {
        title = lang === 'vi' ? loc.seoTitleVi : loc.seoTitleEn;
        desc = lang === 'vi' ? loc.metaDescVi : loc.metaDescEn;
        breadcrumbItems.push({ name: lang === 'vi' ? loc.nameVi : loc.nameEn, item: canonicalUrl });
      } else {
        title = lang === 'vi' ? '9 Khu vực định hướng phục vụ (Local SEO) | Lặn Nam Dương' : '9 Target Regions | Nam Duong Diving';
      }
    } else if (segments[0] === 'tin-tuc') {
      const art = segments[1] ? NEWS_ARTICLES.find((a) => a.slug === segments[1]) : undefined;
      breadcrumbItems.push({ name: lang === 'vi' ? 'Tin tức' : 'News', item: `${origin}/tin-tuc/` });
      if (art) {
        title = lang === 'vi' ? art.seoTitleVi : `${art.titleEn} | Nam Duong Diving Services`;
        desc = lang === 'vi' ? art.metaDescVi : art.excerptEn;
        breadcrumbItems.push({ name: lang === 'vi' ? art.titleVi : art.titleEn, item: canonicalUrl });
        extraSchema = {
          '@type': 'Article',
          headline: lang === 'vi' ? art.titleVi : art.titleEn,
          description: desc,
          datePublished: art.publishedDate,
          publisher: { '@type': 'Organization', name: COMPANY_INFO.legalName },
        };
      } else {
        title = lang === 'vi' ? 'Tin tức & Kiến thức hàng hải | Lặn Nam Dương' : 'News & Marine Knowledge | Nam Duong Diving';
      }
    } else if (segments[0] === 'tags') {
      const tagRec = segments[1] ? SEO_TAGS.find((tItem) => tItem.slug === segments[1]) : undefined;
      breadcrumbItems.push({ name: 'Tags SEO', item: `${origin}/tags/` });
      if (tagRec) {
        title = tagRec.seoTitle;
        desc = tagRec.metaDescription;
        breadcrumbItems.push({ name: tagRec.name, item: canonicalUrl });
      } else {
        title = lang === 'vi' ? 'Hệ thống Tags SEO & Từ khóa chuyên ngành | Lặn Nam Dương' : 'SEO Tags Registry | Nam Duong Diving';
      }
    } else if (segments[0] === 'cau-hoi-thuong-gap') {
      title = lang === 'vi' ? '15 Câu hỏi thường gặp – Q&A | Lặn Nam Dương' : '15 Frequently Asked Questions | Nam Duong Diving';
      breadcrumbItems.push({ name: 'Q&A', item: canonicalUrl });
      extraSchema = {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((f) => ({
          '@type': 'Question',
          name: lang === 'vi' ? f.questionVi : f.questionEn,
          acceptedAnswer: { '@type': 'Answer', text: lang === 'vi' ? f.answerVi : f.answerEn },
        })),
      };
    } else if (segments[0] === 'kiem-tra-he-thong') {
      title = lang === 'vi' ? 'Báo cáo kiểm tra hệ thống & Demo/Backend | Lặn Nam Dương' : 'QA Audit Report & System Status | Nam Duong Diving';
      breadcrumbItems.push({ name: lang === 'vi' ? 'Báo cáo kiểm tra' : 'QA Audit', item: canonicalUrl });
    } else if (segments[0] === 'lien-he') {
      title = lang === 'vi' ? 'Liên hệ Lặn Nam Dương – Hotline 0788424243' : 'Contact Nam Duong Diving – Hotline 0788424243';
      breadcrumbItems.push({ name: lang === 'vi' ? 'Liên hệ' : 'Contact', item: canonicalUrl });
    } else if (segments[0] === 'dat-lich-tu-van') {
      title = lang === 'vi' ? 'Đặt lịch tư vấn & khảo sát dưới nước | Lặn Nam Dương' : 'Book Underwater Consultation | Nam Duong Diving';
      breadcrumbItems.push({ name: lang === 'vi' ? 'Đặt lịch tư vấn' : 'Consultation', item: canonicalUrl });
    }

    document.title = title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;

    const schemaGraph: Record<string, unknown>[] = [
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.item,
        })),
      },
    ];
    if (extraSchema) schemaGraph.push(extraSchema);

    let ldScript = document.getElementById('nd-dynamic-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'nd-dynamic-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': schemaGraph,
    });
  }, [route, lang]);

  const navigate = useCallback((nextRoute: string) => {
    const normalized = nextRoute.startsWith('/') ? nextRoute : `/${nextRoute}`;
    try {
      window.history.pushState({}, '', normalized);
    } catch {
      // Ignore in restricted environments
    }
    setRoute(normalized);

    const hashPart = normalized.split('#')[1];
    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleUpdateVideoUrl = (videoId: string, youtubeUrl: string, mp4Url: string) => {
    setVideos((prev) => {
      const next = prev.map((v) =>
        v.id === videoId ? { ...v, youtubeUrl, mp4Url } : v,
      );
      try {
        const map: Record<string, { youtubeUrl: string; mp4Url: string }> = {};
        next.forEach((v) => {
          map[v.id] = { youtubeUrl: v.youtubeUrl, mp4Url: v.mp4Url };
        });
        localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(map));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const isHome = route.split('?')[0].split('#')[0] === '/';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#062443]">
      <HeaderNav
        lang={lang}
        onToggleLang={setLang}
        currentRoute={route}
        onNavigate={navigate}
        onOpenBooking={(defaultServiceId) =>
          setModal({ type: 'booking', serviceId: defaultServiceId })
        }
      />

      <main className="flex-1">
        {isHome ? (
          <>
            <HeroSlideshow
              lang={lang}
              onNavigate={navigate}
              onOpenBooking={(groupId) => setModal({ type: 'booking', groupId })}
            />
            <ServiceSearchFilter lang={lang} onNavigate={navigate} />
            <HomeSections
              lang={lang}
              videos={videos}
              onUpdateVideoUrl={handleUpdateVideoUrl}
              onNavigate={navigate}
              onOpenBooking={(groupId, serviceId) =>
                setModal({ type: 'booking', groupId, serviceId })
              }
              onOpenQuickQuote={(serviceName) =>
                setModal({ type: 'quick-quote', serviceName })
              }
              onOpenVideoModal={(video) => setModal({ type: 'video', video })}
              onOpenImageModal={(src, caption) => setModal({ type: 'image', src, caption })}
            />
          </>
        ) : (
          <InternalPages
            route={route}
            lang={lang}
            videos={videos}
            onNavigate={navigate}
            onOpenBooking={(groupId, serviceId) =>
              setModal({ type: 'booking', groupId, serviceId })
            }
            onOpenVideoModal={(video) => setModal({ type: 'video', video })}
            onOpenImageModal={(src, caption) => setModal({ type: 'image', src, caption })}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={navigate}
        onOpenExport={() => setModal({ type: 'export' })}
      />

      <ModalsAndWidgets
        lang={lang}
        modal={modal}
        onCloseModal={() => setModal({ type: 'none' })}
        onOpenBooking={() => setModal({ type: 'booking' })}
        onNavigate={navigate}
      />
    </div>
  );
}
