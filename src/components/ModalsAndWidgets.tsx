import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  CalendarCheck,
  Download,
  FileCode2,
  FolderArchive,
  Layers,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/company';
import { VideoItem } from '../data/content';
import { t } from '../data/i18n';
import { buildSourceBundleZip, generateStandaloneHtml } from '../utils/exportSource';
import { ConsultationForm } from './ConsultationForm';
import { ResilientImage } from './OceanVisuals';

export type ActiveModalState =
  | { type: 'none' }
  | { type: 'booking'; groupId?: string; serviceId?: string }
  | { type: 'quick-quote'; serviceName?: string }
  | { type: 'video'; video: VideoItem }
  | { type: 'image'; src: string; caption: string }
  | { type: 'export' };

interface ModalsAndWidgetsProps {
  lang: Language;
  modal: ActiveModalState;
  onCloseModal: () => void;
  onOpenBooking: () => void;
  onNavigate: (route: string) => void;
}

export const ModalsAndWidgets: React.FC<ModalsAndWidgetsProps> = ({
  lang,
  modal,
  onCloseModal,
  onOpenBooking,
  onNavigate,
}) => {
  const [showBackTop, setShowBackTop] = useState(false);
  const [qqName, setQqName] = useState('');
  const [qqPhone, setQqPhone] = useState('');
  const [qqScope, setQqScope] = useState('');
  const [qqSentCode, setQqSentCode] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modal.type !== 'none') {
        onCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal.type, onCloseModal]);

  const handleDownloadStandaloneHtml = () => {
    const html = generateStandaloneHtml(true);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lan-nam-duong-index.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = () => {
    const blob = buildSourceBundleZip();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lan-nam-duong-ocean-blue-demo.zip';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleQuickQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qqName.trim() || !/^\+?\d{9,14}$/.test(qqPhone.replace(/[\s.-]/g, ''))) return;
    const code = `ND-BG-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      const prev = JSON.parse(localStorage.getItem('nd_demo_quick_quotes') || '[]');
      prev.unshift({
        refCode: code,
        service: modal.type === 'quick-quote' ? modal.serviceName : '',
        name: qqName,
        phone: qqPhone,
        scope: qqScope,
        at: new Date().toISOString(),
      });
      localStorage.setItem('nd_demo_quick_quotes', JSON.stringify(prev.slice(0, 15)));
    } catch {
      // Ignore storage error
    }
    setQqSentCode(code);
  };

  return (
    <>
      {/* 4 Modal Types + Export Modal */}
      {modal.type !== 'none' && (
        <div
          className="fixed inset-0 z-50 bg-[#062443]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseModal();
          }}
        >
          <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#034C81]/20 overflow-hidden my-auto max-h-[90vh] flex flex-col">
            <div className="px-5 py-4 bg-[#062443] text-white flex items-center justify-between gap-4 shrink-0">
              <div className="font-display font-bold text-base">
                {modal.type === 'booking' &&
                  (lang === 'vi' ? 'Đặt Lịch Tư Vấn & Khảo Sát' : 'Book Technical Consultation')}
                {modal.type === 'quick-quote' &&
                  (lang === 'vi' ? 'Yêu Cầu Báo Giá Nhanh' : 'Quick Quotation Request')}
                {modal.type === 'video' && (lang === 'vi' ? modal.video.titleVi : modal.video.titleEn)}
                {modal.type === 'image' && modal.caption}
                {modal.type === 'export' &&
                  (lang === 'vi'
                    ? 'Xuất Mã Nguồn HTML Độc Lập & Gói ZIP'
                    : 'Export Standalone HTML & ZIP Bundle')}
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                aria-label={lang === 'vi' ? 'Đóng cửa sổ' : 'Close dialog'}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto">
              {/* Popup 1: Consultation Booking */}
              {modal.type === 'booking' && (
                <ConsultationForm
                  lang={lang}
                  defaultGroupId={modal.groupId}
                  defaultServiceId={modal.serviceId}
                  compact
                  onNavigate={(r) => {
                    onCloseModal();
                    onNavigate(r);
                  }}
                />
              )}

              {/* Popup 2: Quick Quote */}
              {modal.type === 'quick-quote' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-[#EAF6FC] text-xs text-[#034C81]">
                    {t(lang, 'demoStorageNotice')}
                  </div>
                  {modal.serviceName && (
                    <div className="text-sm font-bold text-[#062443]">
                      {lang === 'vi' ? 'Hạng mục quan tâm:' : 'Selected Service:'}{' '}
                      <span className="text-[#008DC4]">{modal.serviceName}</span>
                    </div>
                  )}
                  {qqSentCode ? (
                    <div className="p-5 rounded-xl bg-[#EAF6FC] border border-[#008DC4] space-y-2 text-sm text-[#062443]">
                      <div className="font-bold">
                        {lang === 'vi' ? 'Mã ghi nhận demo:' : 'Demo Reference ID:'}{' '}
                        <span className="font-mono-data text-[#034C81]">{qqSentCode}</span>
                      </div>
                      <p className="text-xs text-[#1E3A5F]">{t(lang, 'noAutoConfirmNotice')}</p>
                      <button
                        type="button"
                        onClick={() => setQqSentCode(null)}
                        className="text-xs font-semibold text-[#008DC4] underline cursor-pointer"
                      >
                        {lang === 'vi' ? 'Gửi yêu cầu khác' : 'Submit another'}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleQuickQuoteSubmit} className="space-y-3">
                      <input
                        type="text"
                        required
                        value={qqName}
                        onChange={(e) => setQqName(e.target.value)}
                        placeholder={lang === 'vi' ? 'Họ và tên / Doanh nghiệp *' : 'Full Name / Company *'}
                        className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm"
                      />
                      <input
                        type="tel"
                        required
                        value={qqPhone}
                        onChange={(e) => setQqPhone(e.target.value)}
                        placeholder={lang === 'vi' ? 'Số điện thoại liên hệ *' : 'Phone Number *'}
                        className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm tabular-nums"
                      />
                      <textarea
                        rows={3}
                        value={qqScope}
                        onChange={(e) => setQqScope(e.target.value)}
                        placeholder={
                          lang === 'vi'
                            ? 'Địa điểm công trình, độ sâu dự kiến hoặc kích thước tàu...'
                            : 'Site location, approximate depth, or vessel size...'
                        }
                        className="w-full p-3.5 rounded-lg border border-[#034C81]/20 text-sm"
                      />
                      <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-[#008DC4] hover:bg-[#034C81] text-white text-sm font-bold cursor-pointer"
                      >
                        {lang === 'vi' ? 'GỬI YÊU CẦU BÁO GIÁ' : 'REQUEST QUOTATION'}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Popup 3: Video Lightbox */}
              {modal.type === 'video' && (
                <div className="space-y-4">
                  <div className="aspect-video rounded-xl overflow-hidden bg-[#041a31] flex items-center justify-center">
                    {modal.video.youtubeUrl ? (
                      <iframe
                        src={modal.video.youtubeUrl}
                        title={modal.video.titleVi}
                        className="w-full h-full"
                        allowFullScreen
                      />
                    ) : modal.video.mp4Url ? (
                      <video src={modal.video.mp4Url} controls className="w-full h-full" />
                    ) : (
                      <div className="p-6 text-center text-white space-y-2">
                        <div className="text-sm font-bold text-[#06B6D4]">
                          {lang === 'vi' ? 'Chưa cập nhật video thực tế' : 'Video Not Yet Uploaded'}
                        </div>
                        <p className="text-xs text-[#EAF6FC]/80 max-w-md">
                          {lang === 'vi' ? modal.video.descVi : modal.video.descEn}
                        </p>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#4B6584]">
                    {lang === 'vi' ? modal.video.descVi : modal.video.descEn}
                  </p>
                </div>
              )}

              {/* Popup 4: Image Lightbox */}
              {modal.type === 'image' && (
                <div className="space-y-3">
                  <div className="rounded-xl overflow-hidden bg-[#062443]">
                    <ResilientImage src={modal.src} alt={modal.caption} className="w-full max-h-[65vh] object-contain" />
                  </div>
                  <p className="text-sm font-semibold text-[#062443]">{modal.caption}</p>
                </div>
              )}

              {/* Export Modal */}
              {modal.type === 'export' && (
                <div className="space-y-5">
                  <p className="text-sm text-[#1E3A5F] leading-relaxed">
                    {lang === 'vi'
                      ? 'Xuất trực tiếp file index.html chạy độc lập (HTML5 + CSS3 + Vanilla JS, mở trực tiếp bằng Chrome, Safari, Edge, Firefox không cần Node.js) hoặc tải toàn bộ gói mã nguồn ZIP kèm cấu trúc thư mục assets, sitemap.xml, robots.txt, 404.html và hướng dẫn triển khai SSL.'
                      : 'Download a self-contained index.html (pure HTML5/CSS3/Vanilla JS requiring zero build tools) or a structured multi-file ZIP bundle including assets, sitemap.xml, robots.txt, 404.html, and SSL deployment notes.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={handleDownloadStandaloneHtml}
                      className="p-4 rounded-xl border border-[#008DC4] bg-[#EAF6FC]/60 hover:bg-[#EAF6FC] text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-sm text-[#034C81]">
                        <FileCode2 className="w-5 h-5 text-[#008DC4]" />
                        <span>{lang === 'vi' ? 'Tải file index.html độc lập' : 'Download standalone index.html'}</span>
                      </div>
                      <p className="text-xs text-[#4B6584]">
                        {lang === 'vi' ? '1 file duy nhất, mở trực tiếp bằng trình duyệt.' : 'Single file, runs directly offline.'}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadZip}
                      className="p-4 rounded-xl bg-[#008DC4] hover:bg-[#034C81] text-white text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <FolderArchive className="w-5 h-5" />
                        <span>{lang === 'vi' ? 'Tải toàn bộ mã nguồn (.ZIP)' : 'Download Full Source (.ZIP)'}</span>
                      </div>
                      <p className="text-xs text-[#EAF6FC]/90">
                        index.html · CSS · JS · catalog.json · sitemap.xml · robots.txt · README.md
                      </p>
                    </button>
                  </div>
                  <div className="text-xs text-[#4B6584] flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-[#008DC4]" />
                    <span>
                      {lang === 'vi'
                        ? 'Đã loại bỏ hoàn toàn thông tin thanh toán nội bộ khỏi mã nguồn công khai.'
                        : 'Internal billing details are strictly excluded from all public source exports.'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Back To Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-4 bottom-20 xl:bottom-6 z-30 w-11 h-11 rounded-full bg-[#034C81] hover:bg-[#008DC4] text-white shadow-lg border border-[#06B6D4]/40 flex items-center justify-center transition-colors cursor-pointer"
          aria-label={lang === 'vi' ? 'Lên đầu trang' : 'Back to top'}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Mobile Fixed Bottom CTA Bar (<= 56px height to respect 15% mobile sticky cap) */}
      <nav
        className="xl:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#062443] border-t border-white/15 grid grid-cols-4 text-white text-[11px] font-semibold"
        aria-label={lang === 'vi' ? 'Thanh thao tác nhanh di động' : 'Mobile Quick Actions'}
      >
        <a
          href={COMPANY_INFO.hotlineHref}
          className="flex flex-col items-center justify-center gap-0.5 hover:bg-[#034C81]"
        >
          <Phone className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
          <span>{t(lang, 'callNow')}</span>
        </a>
        <a
          href={COMPANY_INFO.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 hover:bg-[#034C81]"
        >
          <MessageCircle className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
          <span>Zalo</span>
        </a>
        <button
          type="button"
          onClick={() => onNavigate('/dich-vu/')}
          className="flex flex-col items-center justify-center gap-0.5 hover:bg-[#034C81] cursor-pointer"
        >
          <Layers className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
          <span>{t(lang, 'navServices')}</span>
        </button>
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center gap-0.5 bg-[#008DC4] text-white cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'vi' ? 'Đặt lịch' : 'Consult'}</span>
        </button>
      </nav>
    </>
  );
};
