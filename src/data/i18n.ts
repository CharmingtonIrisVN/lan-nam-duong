import { Language } from './company';

export const UI_TEXT = {
  vi: {
    navHome: 'Trang chủ',
    navAbout: 'Giới thiệu',
    navServices: 'Dịch vụ',
    navLocations: 'Khu vực',
    navSectors: 'Lĩnh vực',
    navProjects: 'Dự án',
    navMedia: 'Hình ảnh – Video',
    navNews: 'Tin tức',
    navFaq: 'Q&A',
    navContact: 'Liên hệ',
    bookConsultation: 'Đặt lịch tư vấn',
    requestQuote: 'Yêu cầu báo giá',
    callNow: 'Gọi ngay',
    viewDetails: 'Xem chi tiết',
    viewAll: 'Xem tất cả',
    readMore: 'Đọc thêm',
    searchPlaceholder: 'Tìm dịch vụ, từ khóa kỹ thuật hoặc khu vực...',
    searchBtn: 'Tìm kiếm',
    allGroups: 'Tất cả nhóm dịch vụ',
    allServices: 'Tất cả dịch vụ chi tiết',
    allRegions: 'Tất cả khu vực',
    quickContact: 'Liên hệ nhanh',
    taxIdLabel: 'Mã số thuế',
    representativeLabel: 'Người đại diện',
    addressLabel: 'Địa chỉ',
    hotlineLabel: 'Hotline',
    viewProfile: 'Xem hồ sơ năng lực',
    demoStorageNotice:
      'Chế độ HTML Demo: Dữ liệu yêu cầu được lưu tạm trên trình duyệt (LocalStorage) để minh họa luồng xử lý, chưa tự động gửi về máy chủ doanh nghiệp. Quý khách vui lòng liên hệ Hotline 0788424243 hoặc Zalo để được nhân viên trực tiếp tiếp nhận.',
    noAutoConfirmNotice:
      'Lưu ý: Hệ thống ghi nhận mã yêu cầu để đối chiếu. Lịch khảo sát chính thức chỉ được xác nhận sau khi nhân sự kỹ thuật của Lặn Nam Dương trao đổi trực tiếp với Quý khách.',
    langExpansionNote:
      'Bản demo hỗ trợ chuyển đổi trực tiếp Tiếng Việt & English. Cấu trúc i18n sẵn sàng mở rộng tiếng Trung (ZH), Nhật (JA), Hàn (KO) hoặc tích hợp Google Cloud Translation qua Backend khi triển khai chính thức.',
  },
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navLocations: 'Regions',
    navSectors: 'Sectors',
    navProjects: 'Projects',
    navMedia: 'Media',
    navNews: 'News',
    navFaq: 'Q&A',
    navContact: 'Contact',
    bookConsultation: 'Book Consultation',
    requestQuote: 'Request Quote',
    callNow: 'Call Now',
    viewDetails: 'View Details',
    viewAll: 'View All',
    readMore: 'Read More',
    searchPlaceholder: 'Search diving services, technical keywords, or region...',
    searchBtn: 'Search',
    allGroups: 'All Service Groups',
    allServices: 'All Detailed Services',
    allRegions: 'All Regions',
    quickContact: 'Quick Contact',
    taxIdLabel: 'Tax ID',
    representativeLabel: 'Representative',
    addressLabel: 'Address',
    hotlineLabel: 'Hotline',
    viewProfile: 'View Capability Profile',
    demoStorageNotice:
      'HTML Demo Mode: Inquiries are stored locally in your browser (LocalStorage) for workflow demonstration and are not yet transmitted to a live backend server. Please call Hotline 0788424243 or Zalo for immediate direct intake.',
    noAutoConfirmNotice:
      'Note: A reference ID is logged for tracking. Official site survey schedules are only confirmed after Nam Duong Diving Services engineers contact you directly.',
    langExpansionNote:
      'Demo supports live Vietnamese & English switching. i18n schema is structured for future Chinese (ZH), Japanese (JA), Korean (KO), or backend-secured Google Cloud Translation.',
  },
} as const;

export function t<K extends keyof typeof UI_TEXT.vi>(lang: Language, key: K): string {
  return UI_TEXT[lang][key];
}
