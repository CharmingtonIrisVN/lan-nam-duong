import React, { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, Paperclip, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/company';
import { t } from '../data/i18n';
import { LOCATIONS } from '../data/locations';
import { SERVICE_GROUPS, SERVICES } from '../data/services';

export interface StoredConsultation {
  requestId: string;
  createdAt: string;
  fullName: string;
  company: string;
  phone: string;
  email: string;
  serviceGroupId: string;
  serviceId: string;
  regionId: string;
  siteAddress: string;
  surveyDate: string;
  contactTime: string;
  description: string;
  attachmentName: string;
  preferredContact: 'phone' | 'zalo' | 'email';
}

const STORAGE_KEY = 'nd_demo_consultations_v1';

export function getStoredConsultations(): StoredConsultation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface ConsultationFormProps {
  lang: Language;
  defaultGroupId?: string;
  defaultServiceId?: string;
  compact?: boolean;
  onNavigate?: (route: string) => void;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  lang,
  defaultGroupId = '',
  defaultServiceId = '',
  compact = false,
  onNavigate,
}) => {
  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const initialService = SERVICES.find((s) => s.id === defaultServiceId || s.slug === defaultServiceId);

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceGroupId, setServiceGroupId] = useState(
    defaultGroupId || initialService?.groupId || SERVICE_GROUPS[0].id,
  );
  const [serviceId, setServiceId] = useState(initialService?.id || '');
  const [regionId, setRegionId] = useState(LOCATIONS[0].id);
  const [siteAddress, setSiteAddress] = useState('');
  const [surveyDate, setSurveyDate] = useState('');
  const [contactTime, setContactTime] = useState('08:30 - 11:30');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [preferredContact, setPreferredContact] = useState<'phone' | 'zalo' | 'email'>('phone');
  const [agreePolicy, setAgreePolicy] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<StoredConsultation | null>(null);
  const [historyList, setHistoryList] = useState<StoredConsultation[]>(() => getStoredConsultations());
  const [showHistory, setShowHistory] = useState(false);

  const filteredServices = useMemo(
    () => SERVICES.filter((s) => !serviceGroupId || s.groupId === serviceGroupId),
    [serviceGroupId],
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setAttachmentName('');
      return;
    }
    const maxBytes = 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrorMsg(
        lang === 'vi'
          ? 'Tệp minh họa vượt quá 10MB. Vui lòng chọn tệp nhỏ hơn.'
          : 'Selected file exceeds 10MB limit.',
      );
      return;
    }
    setErrorMsg('');
    setAttachmentName(`${file.name} (${Math.round(file.size / 1024)} KB)`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg(lang === 'vi' ? 'Vui lòng nhập Họ và tên.' : 'Please enter your full name.');
      return;
    }

    const cleanedPhone = phone.replace(/[\s.-]/g, '');
    if (!/^(\+?\d{9,14})$/.test(cleanedPhone)) {
      setErrorMsg(
        lang === 'vi'
          ? 'Số điện thoại chưa đúng định dạng (cần 9–14 chữ số).'
          : 'Please enter a valid phone number (9–14 digits).',
      );
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(lang === 'vi' ? 'Định dạng Email chưa hợp lệ.' : 'Invalid email address format.');
      return;
    }

    if (surveyDate && surveyDate < todayIso) {
      setErrorMsg(
        lang === 'vi'
          ? 'Không thể chọn ngày mong muốn khảo sát trong quá khứ.'
          : 'Survey date cannot be in the past.',
      );
      return;
    }

    if (!agreePolicy) {
      setErrorMsg(
        lang === 'vi'
          ? 'Vui lòng xác nhận đồng ý với Chính sách bảo mật thông tin.'
          : 'Please agree to the Privacy Policy before submitting.',
      );
      return;
    }

    const now = new Date();
    const code = `ND-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate(),
    ).padStart(2, '0')}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const record: StoredConsultation = {
      requestId: code,
      createdAt: now.toISOString(),
      fullName: fullName.trim(),
      company: company.trim(),
      phone: phone.trim(),
      email: email.trim(),
      serviceGroupId,
      serviceId,
      regionId,
      siteAddress: siteAddress.trim(),
      surveyDate,
      contactTime,
      description: description.trim(),
      attachmentName,
      preferredContact,
    };

    try {
      const updated = [record, ...historyList].slice(0, 15);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistoryList(updated);
    } catch {
      // Ignore storage quota issues in restricted browsers
    }

    setSubmittedRecord(record);
  };

  if (submittedRecord) {
    return (
      <div className="bg-white rounded-2xl border border-[#06B6D4] p-6 md:p-8 shadow-lg">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-[#008DC4] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display font-bold text-lg text-[#062443]">
              {lang === 'vi'
                ? 'Đã ghi nhận yêu cầu tư vấn (Chế độ HTML Demo)'
                : 'Consultation Request Logged (HTML Demo Mode)'}
            </h3>
            <p className="text-sm text-[#1E3A5F] mt-1">
              {lang === 'vi' ? 'Mã tham chiếu:' : 'Reference ID:'}{' '}
              <strong className="font-mono-data text-[#034C81]">{submittedRecord.requestId}</strong>
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-[#EAF6FC] border border-[#034C81]/15 text-xs sm:text-sm text-[#062443] space-y-2">
          <p className="font-semibold text-[#034C81]">{t(lang, 'demoStorageNotice')}</p>
          <p className="text-[#1E3A5F]">{t(lang, 'noAutoConfirmNotice')}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={COMPANY_INFO.hotlineHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#008DC4] hover:bg-[#034C81] text-white text-sm font-semibold transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>
              {t(lang, 'callNow')}: {COMPANY_INFO.hotline}
            </span>
          </a>
          <a
            href={COMPANY_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#034C81]/25 text-[#034C81] hover:bg-[#EAF6FC] text-sm font-semibold transition-colors"
          >
            {lang === 'vi' ? 'Gửi thông tin qua Zalo' : 'Send via Zalo'}
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRecord(null)}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4B6584] hover:text-[#062443] cursor-pointer"
          >
            {lang === 'vi' ? 'Tạo yêu cầu khác' : 'Submit another inquiry'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#034C81]/15 shadow-sm p-5 sm:p-7">
      <div className="mb-5 p-3.5 rounded-xl bg-[#EAF6FC] border border-[#008DC4]/25 text-xs text-[#034C81] leading-relaxed">
        <strong>{lang === 'vi' ? 'Thông báo chế độ Demo:' : 'Demo Mode Notice:'}</strong>{' '}
        {t(lang, 'demoStorageNotice')}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className={`grid grid-cols-1 ${compact ? 'gap-3.5' : 'md:grid-cols-2 gap-4'}`}>
          <div>
            <label htmlFor="cf-name" className="block text-xs font-semibold text-[#062443] mb-1">
              {lang === 'vi' ? 'Họ và tên *' : 'Full Name *'}
            </label>
            <input
              id="cf-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={lang === 'vi' ? 'Ví dụ: Nguyễn Văn A' : 'Your full name'}
              className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm focus:outline-none focus:border-[#008DC4]"
            />
          </div>

          <div>
            <label htmlFor="cf-company" className="block text-xs font-semibold text-[#062443] mb-1">
              {lang === 'vi' ? 'Tên công ty hoặc tổ chức' : 'Company / Organization'}
            </label>
            <input
              id="cf-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={lang === 'vi' ? 'Tên doanh nghiệp / chủ tàu / ban quản lý' : 'Company or vessel operator'}
              className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm focus:outline-none focus:border-[#008DC4]"
            />
          </div>

          <div>
            <label htmlFor="cf-phone" className="block text-xs font-semibold text-[#062443] mb-1">
              {lang === 'vi' ? 'Số điện thoại *' : 'Phone Number *'}
            </label>
            <input
              id="cf-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09xx xxx xxx"
              className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm focus:outline-none focus:border-[#008DC4] tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="cf-email" className="block text-xs font-semibold text-[#062443] mb-1">
              Email
            </label>
            <input
              id="cf-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm focus:outline-none focus:border-[#008DC4]"
            />
          </div>

          <div>
            <label htmlFor="cf-group" className="block text-xs font-semibold text-[#062443] mb-1">
              {lang === 'vi' ? 'Nhóm dịch vụ quan tâm' : 'Service Group'}
            </label>
            <select
              id="cf-group"
              value={serviceGroupId}
              onChange={(e) => {
                setServiceGroupId(e.target.value);
                setServiceId('');
              }}
              className="w-full h-11 px-3 rounded-lg border border-[#034C81]/20 bg-white text-sm focus:outline-none focus:border-[#008DC4]"
            >
              {SERVICE_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.order}. {lang === 'vi' ? g.nameVi : g.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cf-service" className="block text-xs font-semibold text-[#062443] mb-1">
              {lang === 'vi' ? 'Dịch vụ chi tiết' : 'Specific Service'}
            </label>
            <select
              id="cf-service"
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#034C81]/20 bg-white text-sm focus:outline-none focus:border-[#008DC4]"
            >
              <option value="">
                {lang === 'vi' ? '-- Chọn hạng mục chi tiết --' : '-- Select service --'}
              </option>
              {filteredServices.map((s) => (
                <option key={s.id} value={s.id}>
                  {lang === 'vi' ? s.nameVi : s.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cf-region" className="block text-xs font-semibold text-[#062443] mb-1">
              {lang === 'vi' ? 'Khu vực cần thực hiện' : 'Target Region'}
            </label>
            <select
              id="cf-region"
              value={regionId}
              onChange={(e) => setRegionId(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#034C81]/20 bg-white text-sm focus:outline-none focus:border-[#008DC4]"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {lang === 'vi' ? loc.nameVi : loc.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cf-site" className="block text-xs font-semibold text-[#062443] mb-1">
              {lang === 'vi' ? 'Địa điểm công trình / Khu neo' : 'Site / Berth / Anchorage'}
            </label>
            <input
              id="cf-site"
              type="text"
              value={siteAddress}
              onChange={(e) => setSiteAddress(e.target.value)}
              placeholder={lang === 'vi' ? 'Tên cảng, bến thủy, tọa độ hoặc km sông' : 'Port name, berth, or coordinates'}
              className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm focus:outline-none focus:border-[#008DC4]"
            />
          </div>

          <div>
            <label htmlFor="cf-date" className="block text-xs font-semibold text-[#062443] mb-1">
              <span className="inline-flex items-center gap-1">
                <CalendarCheck className="w-3.5 h-3.5 text-[#008DC4]" aria-hidden="true" />
                {lang === 'vi' ? 'Ngày mong muốn khảo sát' : 'Preferred Survey Date'}
              </span>
            </label>
            <input
              id="cf-date"
              type="date"
              min={todayIso}
              value={surveyDate}
              onChange={(e) => setSurveyDate(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-[#034C81]/20 text-sm focus:outline-none focus:border-[#008DC4] tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="cf-time" className="block text-xs font-semibold text-[#062443] mb-1">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#008DC4]" aria-hidden="true" />
                {lang === 'vi' ? 'Giờ mong muốn liên hệ' : 'Preferred Contact Window'}
              </span>
            </label>
            <select
              id="cf-time"
              value={contactTime}
              onChange={(e) => setContactTime(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#034C81]/20 bg-white text-sm focus:outline-none focus:border-[#008DC4]"
            >
              <option value="08:30 - 11:30">08:30 – 11:30</option>
              <option value="13:30 - 17:00">13:30 – 17:00</option>
              <option value="Linh hoạt trong giờ hành chính">
                {lang === 'vi' ? 'Linh hoạt trong giờ hành chính' : 'Flexible (Business hours)'}
              </option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="cf-desc" className="block text-xs font-semibold text-[#062443] mb-1">
            {lang === 'vi' ? 'Mô tả tình trạng hoặc nhu cầu' : 'Scope / Condition Description'}
          </label>
          <textarea
            id="cf-desc"
            rows={compact ? 3 : 4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={
              lang === 'vi'
                ? 'Mô tả độ sâu ước tính, kích thước tàu/công trình hoặc tình trạng hiện tại...'
                : 'Describe estimated depth, vessel/structure dimensions, or current issue...'
            }
            className="w-full p-3.5 rounded-lg border border-[#034C81]/20 text-sm focus:outline-none focus:border-[#008DC4]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          <div>
            <label htmlFor="cf-file" className="block text-xs font-semibold text-[#062443] mb-1">
              <span className="inline-flex items-center gap-1">
                <Paperclip className="w-3.5 h-3.5 text-[#008DC4]" aria-hidden="true" />
                {lang === 'vi'
                  ? 'Đính kèm hình ảnh hoặc tài liệu (Hỗ trợ upload khi kết nối Backend)'
                  : 'Attach photo or drawing (Uploaded when Backend is connected)'}
              </span>
            </label>
            <input
              id="cf-file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg"
              onChange={handleFileChange}
              className="block w-full text-xs text-[#4B6584] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border file:border-[#034C81]/20 file:text-xs file:font-semibold file:bg-[#EAF6FC] file:text-[#034C81] hover:file:bg-[#008DC4] hover:file:text-white cursor-pointer"
            />
            {attachmentName && (
              <p className="text-xs text-[#008DC4] mt-1 font-medium">
                {lang === 'vi' ? 'Đã chọn (minh họa):' : 'Selected (demo):'} {attachmentName}
              </p>
            )}
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#062443] mb-1.5">
              {lang === 'vi' ? 'Phương thức liên hệ ưu tiên' : 'Preferred Contact Method'}
            </span>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'phone', labelVi: 'Điện thoại', labelEn: 'Phone' },
                  { id: 'zalo', labelVi: 'Zalo', labelEn: 'Zalo' },
                  { id: 'email', labelVi: 'Email', labelEn: 'Email' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPreferredContact(opt.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    preferredContact === opt.id
                      ? 'bg-[#034C81] text-white border-[#034C81]'
                      : 'bg-white text-[#062443] border-[#034C81]/20 hover:bg-[#EAF6FC]'
                  }`}
                >
                  {lang === 'vi' ? opt.labelVi : opt.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-xs text-[#1E3A5F] cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={agreePolicy}
            onChange={(e) => setAgreePolicy(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#008DC4] rounded"
          />
          <span>
            {lang === 'vi' ? 'Tôi đã đọc và đồng ý với ' : 'I agree to the '}
            <button
              type="button"
              onClick={() => onNavigate?.('/chinh-sach-bao-mat/')}
              className="text-[#008DC4] font-semibold underline cursor-pointer"
            >
              {lang === 'vi' ? 'Chính sách bảo mật & tiếp nhận yêu cầu dịch vụ' : 'Privacy & Service Intake Policy'}
            </button>
            .
          </span>
        </label>

        {errorMsg && (
          <div
            role="alert"
            className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700"
          >
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            className="px-6 py-3.5 rounded-lg bg-[#008DC4] hover:bg-[#034C81] text-white text-sm font-bold tracking-wide transition-colors shadow-md cursor-pointer"
          >
            {lang === 'vi' ? 'GỬI YÊU CẦU TƯ VẤN' : 'SUBMIT CONSULTATION REQUEST'}
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs text-[#4B6584]">
            <ShieldCheck className="w-4 h-4 text-[#008DC4]" aria-hidden="true" />
            {lang === 'vi'
              ? 'Không tự động xác nhận lịch khi chưa trao đổi thực tế'
              : 'Schedules confirmed only after direct staff review'}
          </span>
        </div>
      </form>

      {/* LocalStorage Demo History Viewer */}
      {historyList.length > 0 && (
        <div className="mt-6 pt-4 border-t border-[#034C81]/10">
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="text-xs font-semibold text-[#034C81] hover:underline cursor-pointer"
          >
            {showHistory
              ? lang === 'vi'
                ? 'Ẩn danh sách yêu cầu đã lưu trên trình duyệt'
                : 'Hide browser-saved demo requests'
              : lang === 'vi'
              ? `Xem ${historyList.length} yêu cầu demo đã lưu trên trình duyệt (LocalStorage)`
              : `View ${historyList.length} browser-saved demo requests (LocalStorage)`}
          </button>
          {showHistory && (
            <div className="mt-3 space-y-2 max-h-56 overflow-y-auto">
              {historyList.map((item) => (
                <div
                  key={item.requestId}
                  className="p-3 rounded-lg bg-[#EAF6FC]/60 border border-[#034C81]/10 text-xs flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-mono-data font-bold text-[#034C81]">{item.requestId}</span>
                    <span className="mx-2 text-[#4B6584]">·</span>
                    <span className="font-semibold text-[#062443]">{item.fullName}</span>
                    {item.phone && <span className="ml-2 text-[#4B6584] tabular-nums">{item.phone}</span>}
                  </div>
                  <span className="text-[#4B6584]">
                    {lang === 'vi' ? 'Lưu cục bộ (Demo)' : 'Local Demo Only'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
