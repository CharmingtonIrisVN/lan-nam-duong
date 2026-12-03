import { MARITIME_IMAGES } from './company';

export interface HeroSlide {
  id: string;
  groupId: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  targetRoute: string;
  image: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    groupId: 'lan-cong-nghiep',
    titleVi: 'GIẢI PHÁP LẶN CÔNG NGHIỆP – TRỤC VỚT CHUYÊN NGHIỆP',
    titleEn: 'INDUSTRIAL DIVING & MARINE SALVAGE SOLUTIONS',
    descVi:
      'Lặn Nam Dương tiếp nhận khảo sát hiện trạng, kiểm tra công trình ngầm, quay phim kỹ thuật dưới nước và lập phương án triển khai phù hợp điều kiện từng công trình.',
    descEn:
      'Nam Duong Diving Services provides underwater condition surveys, submerged structure inspections, technical CCTV documentation, and tailored field plans.',
    targetRoute: '/dich-vu/lan-cong-nghiep/',
    image: MARITIME_IMAGES.industrialDiving,
  },
  {
    id: 'slide-2',
    groupId: 'thi-cong-cong-trinh-duoi-nuoc',
    titleVi: 'THI CÔNG VÀ SỬA CHỮA CÔNG TRÌNH DƯỚI NƯỚC',
    titleEn: 'UNDERWATER CONSTRUCTION & STRUCTURAL REPAIR',
    descVi:
      'Triển khai hàn cắt kim loại dưới nước, lắp đặt anode chống ăn mòn, hỗ trợ thi công đường ống ngầm và gia cố kết cấu bê tông – thép ngập nước.',
    descEn:
      'Executing wet welding and oxy-arc cutting, sacrificial anode installation, submerged pipeline alignment, and marine structural remediation.',
    targetRoute: '/dich-vu/thi-cong-cong-trinh-duoi-nuoc/',
    image: MARITIME_IMAGES.underwaterWelding,
  },
  {
    id: 'slide-3',
    groupId: 'dich-vu-tau-bien',
    titleVi: 'KHẢO SÁT – VỆ SINH – SỬA CHỮA TÀU BIỂN',
    titleEn: 'IN-WATER SHIP SURVEY, CLEANING & REPAIR',
    descVi:
      'Kiểm tra phần chìm thân vỏ tàu, làm sạch sinh vật bám, đánh bóng chân vịt và xử lý các sự cố kỹ thuật dưới mớn nước khi tàu đang neo đậu.',
    descEn:
      'Submerged hull inspections, marine fouling removal, propeller polishing, and afloat troubleshooting while vessels remain at berth or anchorage.',
    targetRoute: '/dich-vu/dich-vu-tau-bien/',
    image: MARITIME_IMAGES.shipHullPropeller,
  },
  {
    id: 'slide-4',
    groupId: 'dich-vu-truc-vot',
    titleVi: 'DỊCH VỤ LẶN TRỤC VỚT TÀU THUYỀN VÀ THIẾT BỊ',
    titleEn: 'MARINE VESSEL & EQUIPMENT SALVAGE',
    descVi:
      'Khảo sát hiện trạng phục vụ trục vớt, luồn cáp nâng hạ phương tiện chìm, thu hồi thiết bị rơi và thanh thải vật cản luồng hàng hải.',
    descEn:
      'Pre-salvage wreck surveys, rigging and recovery of sunken craft, submerged equipment retrieval, and channel obstacle clearance.',
    targetRoute: '/dich-vu/dich-vu-truc-vot/',
    image: MARITIME_IMAGES.marineSalvage,
  },
  {
    id: 'slide-5',
    groupId: 'dich-vu-cang-bien',
    titleVi: 'GIẢI PHÁP KHẢO SÁT VÀ BẢO TRÌ CẢNG BIỂN',
    titleEn: 'PORT & HARBOR INSPECTION & MAINTENANCE',
    descVi:
      'Khảo sát dầm bản cầu cảng, kiểm tra hệ thống cọc thép – bê tông, bảo dưỡng phao tiêu – xích neo và sửa chữa kết cấu công trình cảng.',
    descEn:
      'Pier structural surveys, steel and concrete pile checks, mooring buoy and chain upkeep, and port berth infrastructure repairs.',
    targetRoute: '/dich-vu/dich-vu-cang-bien/',
    image: MARITIME_IMAGES.portHarbor,
  },
  {
    id: 'slide-6',
    groupId: 'dich-vu-dau-khi-va-nang-luong',
    titleVi: 'HỖ TRỢ CÔNG TRÌNH DẦU KHÍ VÀ NĂNG LƯỢNG NGOÀI KHƠI',
    titleEn: 'OFFSHORE OIL, GAS & WIND ENERGY SUPPORT',
    descVi:
      'Khảo sát công trình ngoài khơi, kiểm tra đường ống dưới biển vùng tiếp bờ, hỗ trợ bảo trì công trình dầu khí và móng trụ điện gió.',
    descEn:
      'Offshore structure inspections, shore-approach subsea pipeline surveys, terminal maintenance support, and offshore wind foundation checks.',
    targetRoute: '/dich-vu/dich-vu-dau-khi-va-nang-luong/',
    image: MARITIME_IMAGES.offshoreEnergy,
  },
];

export interface DemoProject {
  id: string;
  slug: string;
  titleVi: string;
  titleEn: string;
  serviceType: 'lan-khao-sat' | 'truc-vot' | 'sua-chua-tau' | 'thi-cong-duoi-nuoc' | 'cang-bien' | 'ngoai-khoi';
  serviceTypeLabelVi: string;
  serviceTypeLabelEn: string;
  locationId: string;
  locationNameVi: string;
  locationNameEn: string;
  year: string;
  structureTypeVi: string;
  structureTypeEn: string;
  workItemsVi: string[];
  workItemsEn: string[];
  scopeVi: string;
  scopeEn: string;
  handoverNoteVi: string;
  handoverNoteEn: string;
  videoId?: string;
  image: string;
  isDemoSample: true;
}

// Strictly labeled as UI demonstration samples ("Minh họa giao diện") — never fabricated real clients
export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'demo-proj-1',
    slug: 'minh-hoa-khao-sat-ket-cau-cau-cang',
    titleVi: 'Hồ sơ mẫu: Khảo sát hệ thống cọc và dầm cầu cảng tổng hợp',
    titleEn: 'Demo Profile: General Cargo Jetty Pile & Beam Survey',
    serviceType: 'cang-bien',
    serviceTypeLabelVi: 'Dự án cảng biển',
    serviceTypeLabelEn: 'Port Project',
    locationId: 'tp-ho-chi-minh',
    locationNameVi: 'Khu vực TP. Hồ Chí Minh (Minh họa)',
    locationNameEn: 'Ho Chi Minh City Zone (Sample)',
    year: '2026',
    structureTypeVi: 'Cầu cảng cọc ống thép & bê tông',
    structureTypeEn: 'Steel & Concrete Pile Jetty',
    workItemsVi: [
      'Cạo sạch sinh vật bám theo băng đai kiểm tra trên thân cọc',
      'Quay phim CCTV truyền hình ảnh trực tiếp lên màn hình bề mặt',
      'Đo kiểm hiện trạng ăn mòn và lập bảng đánh giá từng hàng cọc',
    ],
    workItemsEn: [
      'Circumferential marine growth cleaning at pile test bands',
      'Live topside CCTV recording along submerged pile lengths',
      'Corrosion mapping and pile-by-pile inspection schedule',
    ],
    scopeVi: 'Mẫu trình bày phạm vi công việc khảo sát định kỳ hạ tầng cầu bến phục vụ bảo trì.',
    scopeEn: 'Sample layout illustrating periodic quay infrastructure inspection scope.',
    handoverNoteVi: 'Báo cáo nghiệm thu thực tế chỉ công bố khi có xác nhận và cho phép của chủ đầu tư.',
    handoverNoteEn: 'Actual acceptance records are published only upon verified client authorization.',
    videoId: 'video-1',
    image: MARITIME_IMAGES.portHarbor,
    isDemoSample: true,
  },
  {
    id: 'demo-proj-2',
    slug: 'minh-hoa-ve-sinh-than-tau-danh-bong-chan-vit',
    titleVi: 'Hồ sơ mẫu: Kiểm tra thân vỏ, vệ sinh đáy và đánh bóng chân vịt tàu',
    titleEn: 'Demo Profile: Afloat Hull Cleaning & Propeller Polishing',
    serviceType: 'sua-chua-tau',
    serviceTypeLabelVi: 'Dự án sửa chữa tàu',
    serviceTypeLabelEn: 'Ship Maintenance',
    locationId: 'vung-tau',
    locationNameVi: 'Khu neo Vũng Tàu (Minh họa)',
    locationNameEn: 'Vung Tau Anchorage (Sample)',
    year: '2026',
    structureTypeVi: 'Tàu hàng biển neo đậu',
    structureTypeEn: 'Anchored Cargo Vessel',
    workItemsVi: [
      'Kiểm tra phần chìm tôn vỏ, lưới hộp thông biển và bánh lái',
      'Vệ sinh lớp rong rêu – hà bám bằng đầu chổi thủy lực phù hợp',
      'Đánh bóng cánh chân vịt đồng dưới nước và quay video đối chiếu',
    ],
    workItemsEn: [
      'Submerged shell plating, sea chest, and rudder visual inspection',
      'Hydraulic brush removal of marine fouling on hull sides',
      'Underwater bronze propeller polishing with before/after video',
    ],
    scopeVi: 'Mẫu giao diện trình bày hạng mục bảo dưỡng tàu biển dưới mớn nước.',
    scopeEn: 'Sample project card demonstrating underwater vessel upkeep deliverables.',
    handoverNoteVi: 'Dữ liệu minh họa giao diện – chưa gắn hồ sơ tàu cụ thể.',
    handoverNoteEn: 'Interface demonstration entry – no specific vessel record claimed.',
    videoId: 'video-3',
    image: MARITIME_IMAGES.shipHullPropeller,
    isDemoSample: true,
  },
  {
    id: 'demo-proj-3',
    slug: 'minh-hoa-khao-sat-truc-vot-phuong-tien',
    titleVi: 'Hồ sơ mẫu: Khảo sát hiện trạng và phương án trục vớt sà lan chìm',
    titleEn: 'Demo Profile: Pre-Salvage Wreck Survey & Barge Recovery',
    serviceType: 'truc-vot',
    serviceTypeLabelVi: 'Dự án trục vớt',
    serviceTypeLabelEn: 'Salvage Project',
    locationId: 'dong-bang-song-cuu-long',
    locationNameVi: 'Khu vực sông nước ĐBSCL (Minh họa)',
    locationNameEn: 'Mekong Waterway (Sample)',
    year: '2026',
    structureTypeVi: 'Sà lan vận tải thủy nội địa',
    structureTypeEn: 'Inland Cargo Barge',
    workItemsVi: [
      'Lặn khảo sát tư thế nằm, độ lún bùn và vị trí rách vỏ',
      'Luồn cáp chịu tải qua gầm phương tiện và bịt kín khoang bơm hút',
      'Phối hợp sà lan cẩu nâng nổi và bàn giao tại khu vực neo an toàn',
    ],
    workItemsEn: [
      'Underwater assessment of wreck posture, mud depth, and hull breaches',
      'Sling passing beneath hull and compartment sealing for dewatering',
      'Coordinated crane barge lift and safe berth handover',
    ],
    scopeVi: 'Mẫu hồ sơ minh họa quy trình khảo sát phục vụ lập biện pháp trục vớt.',
    scopeEn: 'Sample demonstration of pre-salvage survey and lifting sequence.',
    handoverNoteVi: 'Mẫu minh họa giao diện – kết quả trục vớt thực tế phụ thuộc từng hồ sơ được duyệt.',
    handoverNoteEn: 'UI sample entry – field outcomes depend on approved salvage permits.',
    videoId: 'video-2',
    image: MARITIME_IMAGES.marineSalvage,
    isDemoSample: true,
  },
  {
    id: 'demo-proj-4',
    slug: 'minh-hoa-han-cat-duoi-nuoc-duong-ong',
    titleVi: 'Hồ sơ mẫu: Cắt thép ngầm và lắp đặt anode bảo vệ công trình thủy',
    titleEn: 'Demo Profile: Underwater Steel Cutting & Anode Installation',
    serviceType: 'thi-cong-duoi-nuoc',
    serviceTypeLabelVi: 'Dự án thi công dưới nước',
    serviceTypeLabelEn: 'Underwater Construction',
    locationId: 'dong-nai',
    locationNameVi: 'Khu vực Đồng Nai (Minh họa)',
    locationNameEn: 'Dong Nai River Zone (Sample)',
    year: '2025',
    structureTypeVi: 'Cừ thép & tuyến ống công nghiệp',
    structureTypeEn: 'Sheet Piling & Industrial Intake',
    workItemsVi: [
      'Cắt nhiệt oxy-hồ quang thanh thải cừ thép Larsen vượt cao độ thiết kế',
      'Làm sạch bề mặt thép và lắp đặt thanh anode kẽm chống ăn mòn',
      'Quay phim kiểm tra toàn bộ mối nối trước khi nghiệm thu',
    ],
    workItemsEn: [
      'Oxy-arc cutting of submerged Larsen sheet piles above cutoff grade',
      'Bare-metal prep and sacrificial zinc anode installation',
      'Full underwater video verification prior to handover',
    ],
    scopeVi: 'Mẫu trình bày năng lực thi công cơ khí dưới nước phối hợp nhà thầu xây dựng.',
    scopeEn: 'Sample card illustrating underwater mechanical construction support.',
    handoverNoteVi: 'Dữ liệu minh họa giao diện theo danh mục dịch vụ.',
    handoverNoteEn: 'Interface demonstration record aligned with service scope.',
    videoId: 'video-4',
    image: MARITIME_IMAGES.underwaterWelding,
    isDemoSample: true,
  },
  {
    id: 'demo-proj-5',
    slug: 'minh-hoa-lan-khao-sat-ho-thu-nuoc',
    titleVi: 'Hồ sơ mẫu: Lặn khảo sát cửa thu nước và đường ống ngầm nhà máy',
    titleEn: 'Demo Profile: Plant Intake & Submerged Culvert Survey',
    serviceType: 'lan-khao-sat',
    serviceTypeLabelVi: 'Dự án lặn khảo sát',
    serviceTypeLabelEn: 'Survey Project',
    locationId: 'tp-ho-chi-minh',
    locationNameVi: 'Khu công nghiệp ven sông (Minh họa)',
    locationNameEn: 'Riverside Industrial Park (Sample)',
    year: '2025',
    structureTypeVi: 'Trạm bơm & cống thu nước ngầm',
    structureTypeEn: 'Pump Station & Intake Culvert',
    workItemsVi: [
      'Kiểm tra tình trạng lưới chắn rác, khe cửa van và mức độ bồi lắng bùn',
      'Đo kiểm vết nứt bê tông bề mặt và ghi hình khu vực hố thu nước',
      'Đề xuất biện pháp nạo vét hoặc sửa chữa khe gioăng cửa van',
    ],
    workItemsEn: [
      'Checking intake trash racks, gate guides, and silt accumulation',
      'Inspecting submerged concrete walls and pump sump clearances',
      'Recommending dredging or gate-seal maintenance measures',
    ],
    scopeVi: 'Mẫu hồ sơ minh họa quy trình khảo sát cho khối nhà máy và khu công nghiệp.',
    scopeEn: 'Sample layout for factory and industrial facility underwater audits.',
    handoverNoteVi: 'Nhãn minh họa giao diện – biên bản thực tế cung cấp theo dự án.',
    handoverNoteEn: 'UI sample label – actual inspection logs issued per engagement.',
    videoId: 'video-1',
    image: MARITIME_IMAGES.industrialDiving,
    isDemoSample: true,
  },
  {
    id: 'demo-proj-6',
    slug: 'minh-hoa-khao-sat-tuyen-ong-ngoai-khoi',
    titleVi: 'Hồ sơ mẫu: Khảo sát tuyến ống tiếp bờ và chân móng công trình biển',
    titleEn: 'Demo Profile: Shore-Approach Pipeline & Offshore Base Survey',
    serviceType: 'ngoai-khoi',
    serviceTypeLabelVi: 'Dự án ngoài khơi',
    serviceTypeLabelEn: 'Offshore Project',
    locationId: 'cac-khu-vuc-ngoai-khoi',
    locationNameVi: 'Vùng biển ven bờ – ngoài khơi (Minh họa)',
    locationNameEn: 'Nearshore / Offshore Zone (Sample)',
    year: '2026',
    structureTypeVi: 'Tuyến ống biển & chân đế công trình năng lượng',
    structureTypeEn: 'Subsea Pipeline & Energy Foundation',
    workItemsVi: [
      'Khảo sát phát hiện đoạn ống hẫng đáy và đo chiều sâu xói lở',
      'Kiểm tra lớp đá gia cố chân móng và tình trạng anode vòng',
      'Ghi hình truyền trực tiếp lên tàu dịch vụ phục vụ kỹ sư giám sát',
    ],
    workItemsEn: [
      'Free-span detection and seabed scour depth measurements',
      'Inspecting foundation rock armor and bracelet anodes',
      'Live topside CCTV streaming to offshore survey engineers',
    ],
    scopeVi: 'Mẫu giao diện phục vụ nhóm khách hàng dầu khí và năng lượng.',
    scopeEn: 'Sample card illustrating offshore oil, gas, and wind inspection scope.',
    handoverNoteVi: 'Dữ liệu minh họa giao diện – thông số kỹ thuật tuân thủ SOW thực tế.',
    handoverNoteEn: 'UI sample entry – field scope governed by project SOW.',
    videoId: 'video-5',
    image: MARITIME_IMAGES.offshoreEnergy,
    isDemoSample: true,
  },
];

export interface VideoItem {
  id: string;
  slug: string;
  category: 'khao-sat' | 'truc-vot' | 'sua-chua-tau' | 'thi-cong' | 'gioi-thieu';
  categoryLabelVi: string;
  categoryLabelEn: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  thumbnail: string;
  youtubeUrl: string; // Empty string => "Chưa cập nhật video" state + admin URL configurator
  mp4Url: string;
}

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'video-1',
    slug: 'video-lan-khao-sat-duoi-nuoc',
    category: 'khao-sat',
    categoryLabelVi: 'Video lặn khảo sát',
    categoryLabelEn: 'Survey Video',
    titleVi: 'Quy trình lặn khảo sát kết cấu ngầm & truyền hình ảnh CCTV',
    titleEn: 'Underwater Structure Survey & Live CCTV Procedure',
    descVi: 'Mô tả bố trí khung hình video khảo sát dưới nước và hệ thống liên lạc mặt nước – thợ lặn.',
    descEn: 'Video slot reserved for underwater structural survey and topside CCTV monitoring footage.',
    thumbnail: MARITIME_IMAGES.industrialDiving,
    youtubeUrl: '',
    mp4Url: '',
  },
  {
    id: 'video-2',
    slug: 'video-truc-vot-tau-thuyen',
    category: 'truc-vot',
    categoryLabelVi: 'Video trục vớt',
    categoryLabelEn: 'Salvage Video',
    titleVi: 'Khảo sát hiện trạng và phối hợp trục vớt phương tiện thủy',
    titleEn: 'Pre-Salvage Survey & Marine Recovery Operations',
    descVi: 'Khe video tư liệu hoạt động khảo sát xác tàu, luồn cáp và phối hợp cẩu nổi.',
    descEn: 'Video slot for wreck reconnaissance, diver sling rigging, and marine salvage lift clips.',
    thumbnail: MARITIME_IMAGES.marineSalvage,
    youtubeUrl: '',
    mp4Url: '',
  },
  {
    id: 'video-3',
    slug: 'video-sua-chua-ve-sinh-tau',
    category: 'sua-chua-tau',
    categoryLabelVi: 'Video sửa chữa tàu',
    categoryLabelEn: 'Ship Repair Video',
    titleVi: 'Kiểm tra thân vỏ, vệ sinh hà bám và đánh bóng chân vịt',
    titleEn: 'In-Water Hull Cleaning & Propeller Polishing',
    descVi: 'Hiển thị video trước và sau khi vệ sinh thân tàu hoặc đánh bóng cánh chân vịt đồng.',
    descEn: 'Video slot for hull biofouling removal and underwater propeller polishing footage.',
    thumbnail: MARITIME_IMAGES.shipHullPropeller,
    youtubeUrl: '',
    mp4Url: '',
  },
  {
    id: 'video-4',
    slug: 'video-thi-cong-han-cat-duoi-nuoc',
    category: 'thi-cong',
    categoryLabelVi: 'Video thi công dưới nước',
    categoryLabelEn: 'Construction Video',
    titleVi: 'Hàn cắt kim loại dưới nước và lắp đặt anode chống ăn mòn',
    titleEn: 'Underwater Welding, Cutting & Anode Installation',
    descVi: 'Tư liệu thi công cắt nhiệt oxy-hồ quang và lắp đặt anode hy sinh tại công trình cảng.',
    descEn: 'Video slot for oxy-arc underwater cutting and sacrificial anode installation.',
    thumbnail: MARITIME_IMAGES.underwaterWelding,
    youtubeUrl: '',
    mp4Url: '',
  },
  {
    id: 'video-5',
    slug: 'video-gioi-thieu-lan-nam-duong',
    category: 'gioi-thieu',
    categoryLabelVi: 'Video giới thiệu doanh nghiệp',
    categoryLabelEn: 'Company Profile Video',
    titleVi: 'Giới thiệu Lặn Nam Dương – Định hướng an toàn & chuyên nghiệp',
    titleEn: 'Nam Duong Diving Services – Safety & Capability Overview',
    descVi: 'Khe video giới thiệu tổng quan Công ty TNHH Dịch vụ Thương mại Lặn Nam Dương.',
    descEn: 'Corporate overview video slot for Nam Duong Diving Services Co., Ltd.',
    thumbnail: MARITIME_IMAGES.offshoreEnergy,
    youtubeUrl: '',
    mp4Url: '',
  },
];

export interface NewsArticle {
  id: string;
  slug: string;
  categoryId: string;
  categoryVi: string;
  categoryEn: string;
  titleVi: string;
  titleEn: string;
  excerptVi: string;
  excerptEn: string;
  contentVi: string[];
  contentEn: string[];
  publishedDate: string;
  tags: string[];
  image: string;
  seoTitleVi: string;
  metaDescVi: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'huong-dan-chuan-bi-truoc-khi-khao-sat-duoi-nuoc',
    categoryId: 'huong-dan-khao-sat',
    categoryVi: 'Hướng dẫn khảo sát và chuẩn bị công trình',
    categoryEn: 'Survey Preparation Guide',
    titleVi: 'Khách hàng cần chuẩn bị những thông tin gì trước khi lặn khảo sát công trình?',
    titleEn: 'What Information Should Clients Prepare Before an Underwater Survey?',
    excerptVi:
      'Tổng hợp các tài liệu kỹ thuật, tọa độ, chế độ thủy triều và quy trình cô lập an toàn giúp rút ngắn thời gian khảo sát và báo giá chính xác.',
    excerptEn:
      'Key technical drawings, site coordinates, tidal data, and safety lockout steps that streamline field surveys and accurate quotations.',
    contentVi: [
      'Để đội kỹ thuật của Lặn Nam Dương đánh giá đúng điều kiện thủy văn và đưa ra phương án khả thi ngay từ bước trao đổi ban đầu, khách hàng nên chuẩn bị bản vẽ mặt bằng hoặc sơ đồ kết cấu phần ngầm (nếu có).',
      'Đối với tàu biển đang neo đậu, thông số kích thước tàu (chiều dài, mớn nước), tọa độ neo và xác nhận thời gian dừng máy chính/chân vịt mũi là yêu cầu bắt buộc nhằm đảm bảo an toàn tuyệt đối cho thợ lặn.',
      'Đối với công trình thủy lợi, hố thu nước nhà máy hoặc cầu cảng đang khai thác, việc phối hợp đóng cửa van hoặc tạm dừng bơm hút trong khung giờ khảo sát giúp quá trình kiểm tra đạt độ chính xác cao.',
    ],
    contentEn: [
      'To enable Nam Duong Diving Services engineers to assess hydrographic conditions accurately from initial contact, clients should share layout plans or submerged structural drawings when available.',
      'For anchored vessels, vessel dimensions (LOA, draft), anchorage coordinates, and confirmation of main-engine/thruster immobilization are mandatory safety prerequisites.',
      'For industrial intakes, sluice gates, or active port berths, coordinating pump shutdowns or berth clearance windows allows thorough and safe underwater inspection.',
    ],
    publishedDate: '2026-11-18',
    tags: ['khảo-sát-dưới-nước', 'thuê-thợ-lặn-khảo-sát', 'an-toàn-lặn'],
    image: MARITIME_IMAGES.industrialDiving,
    seoTitleVi: 'Chuẩn bị thông tin trước khi lặn khảo sát dưới nước | Lặn Nam Dương',
    metaDescVi:
      'Hướng dẫn danh mục thông tin kỹ thuật và an toàn cần chuẩn bị trước khi thuê đội thợ lặn khảo sát công trình dưới nước.',
  },
  {
    id: 'news-2',
    slug: 'khi-nao-can-ve-sinh-than-tau-va-danh-bong-chan-vit',
    categoryId: 'kien-thuc-sua-chua-tau',
    categoryVi: 'Kiến thức sửa chữa tàu biển',
    categoryEn: 'Ship Maintenance Knowledge',
    titleVi: 'Khi nào chủ tàu nên thực hiện vệ sinh thân vỏ và đánh bóng chân vịt dưới nước?',
    titleEn: 'When Should Shipowners Schedule In-Water Hull Cleaning & Propeller Polishing?',
    excerptVi:
      'Nhận diện các dấu hiệu tăng lực cản vỏ tàu, tăng tiêu hao nhiên liệu và lưu ý lựa chọn thiết bị chải rửa phù hợp với lớp sơn chống hà.',
    excerptEn:
      'Recognizing biofouling drag symptoms, fuel penalties, and selecting brush tools compatible with vessel anti-fouling coatings.',
    contentVi: [
      'Sau thời gian tàu neo chờ hàng tại vùng biển nhiệt đới hoặc di chuyển chậm, lớp màng nhầy, rong rêu và hàu hà phát triển nhanh chóng trên tôn vỏ và cánh chân vịt đồng.',
      'Hiện tượng này làm tăng lực cản ma sát, khiến tốc độ tàu giảm hoặc máy chính phải chạy tải cao hơn, đồng thời có nguy cơ bít tắc lưới hộp thông biển (sea chest).',
      'Khi thực hiện vệ sinh dưới nước, việc chọn đúng độ cứng đầu chổi thủy lực là yếu tố quan trọng để loại bỏ sinh vật bám mà vẫn bảo vệ lớp sơn chống hà hiện hữu trên thân tàu.',
    ],
    contentEn: [
      'Extended anchorage in warm tropical waters accelerates slime, algae, and barnacle colonization across hull plating and bronze propeller blades.',
      'Marine growth raises frictional drag, reduces cruising speed or increases fuel load, and risks clogging sea chest cooling-water strainers.',
      'During in-water cleaning, matching hydraulic brush stiffness to the hull coating prevents unnecessary paint abrasion while restoring smooth hydrodynamic surfaces.',
    ],
    publishedDate: '2026-11-05',
    tags: ['vệ-sinh-thân-vỏ-tàu', 'đánh-bóng-chân-vịt', 'kiểm-tra-thân-vỏ-tàu'],
    image: MARITIME_IMAGES.shipHullPropeller,
    seoTitleVi: 'Khi nào cần vệ sinh thân vỏ và đánh bóng chân vịt tàu? | Lặn Nam Dương',
    metaDescVi:
      'Kiến thức hàng hải về dấu hiệu nhận biết tàu bị hà bám, ảnh hưởng đến nhiên liệu và lưu ý bảo vệ sơn chống hà khi vệ sinh dưới nước.',
  },
  {
    id: 'news-3',
    slug: 'cac-yeu-to-anh-huong-den-phuong-an-va-chi-phi-truc-vot',
    categoryId: 'kien-thuc-truc-vot',
    categoryVi: 'Kiến thức trục vớt',
    categoryEn: 'Marine Salvage Knowledge',
    titleVi: 'Những yếu tố kỹ thuật quyết định phương án và chi phí trục vớt tàu thuyền chìm',
    titleEn: 'Technical Factors Determining Sunken Vessel Salvage Plans & Costs',
    excerptVi:
      'Vì sao đơn vị trục vớt luôn cần khảo sát độ lún bùn, dòng chảy và tình trạng khoang tàu trước khi lập dự toán chính xác?',
    excerptEn:
      'Why salvage teams must survey mud suction, tidal current, and hull compartment integrity before issuing a firm recovery quotation.',
    contentVi: [
      'Mỗi vụ việc tàu thuyền hoặc sà lan bị chìm đều có điều kiện hiện trường khác biệt hoàn toàn về độ sâu nước, vận tốc dòng chảy thủy triều và mức độ lún bùn của đáy sông/biển.',
      'Lực hút bùn (mud suction) và lượng hàng hóa hoặc bùn đất lấp đầy trong hầm hàng có thể làm tăng lực nâng cần thiết lên nhiều lần so với trọng lượng khô ban đầu của con tàu.',
      'Do đó, bước lặn khảo sát hiện trạng phục vụ trục vớt giúp kỹ sư tính toán đúng tải trọng sà lan cẩu, số lượng túi khí nâng hoặc máy bơm cần huy động, tránh phát sinh rủi ro trong quá trình kéo nổi.',
    ],
    contentEn: [
      'Every sunken vessel or barge incident presents unique water depth, tidal current velocity, and seabed sediment penetration.',
      'Mud suction forces and flooded cargo or silt weight inside holds can multiply required lifting capacity far beyond the vessel lightship weight.',
      'A dedicated pre-salvage underwater survey lets engineers size crane barges, lift bags, and dewatering pumps accurately before mobilization.',
    ],
    publishedDate: '2026-10-22',
    tags: ['trục-vớt-tàu-thuyền', 'khảo-sát-phục-vụ-trục-vớt', 'chi-phí-trục-vớt'],
    image: MARITIME_IMAGES.marineSalvage,
    seoTitleVi: 'Các yếu tố ảnh hưởng chi phí trục vớt tàu thuyền chìm | Lặn Nam Dương',
    metaDescVi:
      'Tìm hiểu các yếu tố kỹ thuật như lực hút bùn, độ sâu, tải trọng cẩu và hiện trạng khoang tàu ảnh hưởng đến phương án trục vớt.',
  },
  {
    id: 'news-4',
    slug: 'an-toan-trong-han-cat-kim-loai-duoi-nuoc',
    categoryId: 'kien-thuc-lan-cong-nghiep',
    categoryVi: 'Kiến thức lặn công nghiệp',
    categoryEn: 'Industrial Diving Knowledge',
    titleVi: 'Nguyên tắc kiểm soát an toàn điện và khí tích tụ khi hàn cắt kim loại dưới nước',
    titleEn: 'Electrical Isolation & Gas Hazard Controls in Underwater Welding and Cutting',
    excerptVi:
      'Tổng quan các điều kiện kỹ thuật bắt buộc về cầu dao cách ly, hướng thoát khí và quy trình liên lạc giữa thợ lặn với trạm bề mặt.',
    excerptEn:
      'Essential safety protocols covering topside isolation switches, trapped gas venting, and diver-tender communications.',
    contentVi: [
      'Hàn ướt và cắt nhiệt oxy-hồ quang dưới nước đòi hỏi nguồn điện một chiều (DC) công suất ổn định kết hợp cầu dao ngắt điện an toàn trực tiếp do người chỉ huy bề mặt điều khiển.',
      'Nguồn điện chỉ được đóng khi thợ lặn đã vào vị trí ổn định, kìm hàn/cắt đặt đúng điểm thao tác và phát khẩu lệnh xác nhận qua hệ thống liên lạc hữu tuyến.',
      'Trước khi cắt các khoang kín, ống thép rỗng hoặc vỏ tàu cũ, việc khảo sát kiểm tra và tạo lỗ thoát khí là bước bắt buộc để phòng tránh tích tụ hỗn hợp khí gây nổ cục bộ.',
    ],
    contentEn: [
      'Wet underwater welding and oxy-arc cutting require stable DC power paired with a heavy-duty topside knife switch operated exclusively by the dive tender.',
      'Power is energized only when the diver is properly positioned, insulated, and issues a clear verbal command over hardwire comms.',
      'Before cutting enclosed tanks, hollow piles, or wreck compartments, venting paths must be verified to prevent trapped gas pockets.',
    ],
    publishedDate: '2026-10-08',
    tags: ['hàn-cắt-kim-loai-dưới-nước', 'lặn-công-nghiệp', 'an-toàn-lặn'],
    image: MARITIME_IMAGES.underwaterWelding,
    seoTitleVi: 'An toàn kỹ thuật khi hàn cắt kim loại dưới nước | Lặn Nam Dương',
    metaDescVi:
      'Nguyên tắc an toàn điện DC, cầu dao bề mặt và kiểm soát khí tích tụ trong nghiệp vụ hàn cắt kim loại dưới nước.',
  },
  {
    id: 'news-5',
    slug: 'bao-ve-an-mon-coc-cau-cang-bang-anode-hy-sinh',
    categoryId: 'kien-thuc-hang-hai',
    categoryVi: 'Kiến thức hàng hải',
    categoryEn: 'Maritime Engineering Knowledge',
    titleVi: 'Vai trò của kiểm tra hệ thống cọc và lắp đặt anode hy sinh tại cảng biển',
    titleEn: 'Role of Pile Inspections & Sacrificial Anode Maintenance in Seaports',
    excerptVi:
      'Giải pháp bảo vệ điện hóa giúp hạn chế ăn mòn rỗ trên cọc ống thép vùng nước lợ – nước mặn và duy trì tuổi thọ cầu cảng.',
    excerptEn:
      'Cathodic protection maintenance to curb pitting corrosion on steel quay piles in brackish and seawater terminals.',
    contentVi: [
      'Tại các khu vực cửa sông và cảng biển nước mặn, vùng ngập nước và vùng dao động thủy triều trên cọc ống thép chịu tốc độ ăn mòn điện hóa cao.',
      'Việc kết hợp lặn kiểm tra định kỳ chiều dày thép cọc với thay thế kịp thời các thanh anode kẽm/nhôm đã tiêu hao giúp duy trì hiệu quả bảo vệ catốt cho toàn tuyến bến.',
      'Ngoài ra, làm sạch hà bám tại vị trí gắn anode và kiểm tra độ tiếp xúc kim loại trần là bước quyết định hiệu quả dẫn dòng bảo vệ.',
    ],
    contentEn: [
      'In estuarine and marine terminals, submerged and splash-zone sections of steel pipe piles experience elevated electrochemical corrosion.',
      'Combining periodic ultrasonic pile thickness inspections with timely replacement of depleted zinc or aluminum anodes sustains cathodic protection across the berth.',
      'Cleaning mounting zones to bare metal ensures reliable electrical continuity for every newly installed anode.',
    ],
    publishedDate: '2026-09-24',
    tags: ['khảo-sát-cầu-cảng', 'kiểm-tra-hệ-thống-cọc', 'lắp-đặt-anode'],
    image: MARITIME_IMAGES.portHarbor,
    seoTitleVi: 'Kiểm tra hệ thống cọc và lắp đặt anode cầu cảng | Lặn Nam Dương',
    metaDescVi:
      'Tìm hiểu vai trò của kiểm tra cọc cầu cảng dưới nước và lắp đặt anode chống ăn mòn cho hạ tầng cảng biển.',
  },
  {
    id: 'news-6',
    slug: 'thong-tin-phap-ly-va-lien-he-chinh-thuc-lan-nam-duong',
    categoryId: 'tin-tuc-cong-ty',
    categoryVi: 'Tin tức công ty',
    categoryEn: 'Company Updates',
    titleVi: 'Kênh tiếp nhận thông tin và tư vấn kỹ thuật chính thức của Lặn Nam Dương',
    titleEn: 'Official Inquiry & Technical Consultation Channels of Nam Duong Diving Services',
    excerptVi:
      'Thông tin pháp lý doanh nghiệp, địa chỉ liên hệ tại TP. Hồ Chí Minh và kênh Hotline/Zalo 0788424243 tiếp nhận yêu cầu khảo sát công trình.',
    excerptEn:
      'Verified corporate registration details, Ho Chi Minh City office address, and Hotline/Zalo 0788424243 for project consultation.',
    contentVi: [
      'CÔNG TY TNHH DỊCH VỤ THƯƠNG MẠI LẶN NAM DƯƠNG (NAM DUONG DIVING SERVICES), Mã số thuế: 3502594779, Người đại diện: DƯƠNG VĂN TIẾP, địa chỉ tại 682/1E đường 30/4, Phường Rạch Dừa, Thành phố Hồ Chí Minh, Việt Nam.',
      'Quý khách hàng, chủ tàu, đơn vị quản lý cảng và nhà thầu xây dựng có thể liên hệ trực tiếp qua Hotline hoặc Zalo số 0788424243 để trao đổi nhu cầu khảo sát dưới nước, thi công, sửa chữa tàu biển và trục vớt.',
      'Mọi phương án kỹ thuật và báo giá chính thức đều được xây dựng trên cơ sở thông tin thực tế của công trình và xác nhận khảo sát giữa hai bên.',
    ],
    contentEn: [
      'NAM DUONG DIVING SERVICES CO., LTD (CÔNG TY TNHH DỊCH VỤ THƯƠNG MẠI LẶN NAM DƯƠNG), Tax ID: 3502594779, Legal Representative: DUONG VAN TIEP, headquartered at 682/1E 30/4 Street, Rach Dua Ward, Ho Chi Minh City, Vietnam.',
      'Vessel owners, port operators, and contractors can reach us directly via Hotline or Zalo at 0788424243 to discuss underwater surveys, construction, ship maintenance, or salvage.',
      'All technical method statements and formal quotations are prepared based on verified site requirements and mutual survey confirmation.',
    ],
    publishedDate: '2026-12-01',
    tags: ['lặn-nam-dương', 'liên-hệ-tư-vấn', 'dịch-vụ-hàng-hải'],
    image: MARITIME_IMAGES.offshoreEnergy,
    seoTitleVi: 'Kênh tư vấn chính thức – Lặn Nam Dương (MST 3502594779)',
    metaDescVi:
      'Thông tin doanh nghiệp và kênh tiếp nhận yêu cầu khảo sát, báo giá chính thức của Công ty TNHH Dịch vụ Thương mại Lặn Nam Dương.',
  },
];

export interface FaqItem {
  id: number;
  groupId: string;
  questionVi: string;
  questionEn: string;
  answerVi: string;
  answerEn: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    groupId: 'lan-cong-nghiep',
    questionVi: 'Lặn Nam Dương cung cấp những dịch vụ nào?',
    questionEn: 'What underwater services does Nam Duong Diving Services provide?',
    answerVi:
      'Lặn Nam Dương tập trung vào 6 nhóm dịch vụ gồm: (1) Dịch vụ lặn công nghiệp, (2) Thi công công trình dưới nước, (3) Dịch vụ tàu biển, (4) Dịch vụ trục vớt, (5) Dịch vụ cảng biển và (6) Hỗ trợ công trình dầu khí – năng lượng ngoài khơi với tổng cộng 24 hạng mục kỹ thuật chuyên sâu.',
    answerEn:
      'We cover 6 core service groups—Industrial Diving, Underwater Construction, Ship Maintenance, Marine Salvage, Port & Harbor Services, and Offshore Oil, Gas & Energy Support—spanning 24 specialized underwater scopes.',
  },
  {
    id: 2,
    groupId: 'lan-cong-nghiep',
    questionVi: 'Khi nào cần thuê dịch vụ lặn công nghiệp?',
    questionEn: 'When should we hire commercial industrial diving services?',
    answerVi:
      'Khách hàng cần đội thợ lặn công nghiệp khi cần khảo sát mặt bằng đáy trước thi công, kiểm tra kết cấu ngầm (trụ cầu, kè, cửa van thủy lợi, hố thu nước nhà máy), hỗ trợ lắp ghép cấu kiện dưới nước hoặc quay phim ghi nhận hiện trạng ngập nước.',
    answerEn:
      'Commercial divers are needed for pre-construction seabed surveys, submerged structural checks (piers, seawalls, sluice gates, plant intakes), underwater assembly support, or technical CCTV documentation.',
  },
  {
    id: 3,
    groupId: 'dich-vu-tau-bien',
    questionVi: 'Khi nào cần khảo sát thân vỏ tàu dưới nước?',
    questionEn: 'When is an underwater ship hull inspection necessary?',
    answerVi:
      'Nên thực hiện kiểm tra thân vỏ dưới nước khi tàu chuẩn bị mua bán/giao nhận, kiểm tra định kỳ tình trạng lớp sơn chống hà và anode, sau khi nghi ngờ chạm đáy/va quệt hoặc khi hệ thống làm mát máy có dấu hiệu tắc lưới thông biển.',
    answerEn:
      'In-water hull surveys are recommended prior to vessel sale/charter, for periodic coating and anode checks, after suspected grounding or berth contact, or when sea-chest blockage is suspected.',
  },
  {
    id: 4,
    groupId: 'dich-vu-truc-vot',
    questionVi: 'Dịch vụ trục vớt tàu thuyền được thực hiện như thế nào?',
    questionEn: 'How are marine vessel salvage operations carried out?',
    answerVi:
      'Quy trình bắt đầu bằng bước lặn khảo sát xác định tư thế nằm, lỗ thủng và độ lún bùn của phương tiện chìm. Trên cơ sở đó, kỹ sư lập phương án trục vớt (bịt kín khoang bơm hút, dùng túi khí nâng hoặc luồn cáp phối hợp sà lan cẩu) và triển khai sau khi thống nhất với chủ tàu và cơ quan quản lý đường thủy.',
    answerEn:
      'Operations start with a dive survey of wreck attitude, breaches, and mud depth. Engineers then design a recovery method—compartment sealing and dewatering, lift bags, or crane barge rigging—and execute once approved by the owner and waterway authority.',
  },
  {
    id: 5,
    groupId: 'dich-vu-truc-vot',
    questionVi: 'Chi phí trục vớt tàu thuyền phụ thuộc vào yếu tố nào?',
    questionEn: 'What factors determine marine salvage costs?',
    answerVi:
      'Chi phí phụ thuộc vào trọng tải và kích thước phương tiện, độ sâu nước, vận tốc dòng chảy, mức độ lún bùn/khối lượng hàng hóa bên trong, vị trí địa lý cũng như tải trọng sà lan cẩu hoặc thiết bị nâng cần huy động. Do đó, cần khảo sát hiện trạng trước khi lập dự toán cụ thể.',
    answerEn:
      'Costs depend on vessel tonnage, depth, current velocity, mud suction, internal cargo load, site remoteness, and required crane barge capacity. An on-site assessment is necessary before issuing a firm quote.',
  },
  {
    id: 6,
    groupId: 'lan-cong-nghiep',
    questionVi: 'Có cần khảo sát trước khi báo giá không?',
    questionEn: 'Is a site survey required prior to quotation?',
    answerVi:
      'Đối với các công trình phức tạp như trục vớt, sửa chữa kết cấu ngầm, thi công đường ống hoặc khảo sát cầu cảng quy mô lớn, khảo sát sơ bộ (hoặc rà soát đầy đủ bản vẽ và video hiện trạng) là bước cần thiết để báo giá sát thực tế và tránh phát sinh ngoài dự kiến.',
    answerEn:
      'For complex scopes such as salvage, structural repair, pipeline laying, or major jetty audits, a preliminary site survey (or detailed drawing and condition review) is essential for an accurate, transparent quotation.',
  },
  {
    id: 7,
    groupId: 'thi-cong-cong-trinh-duoi-nuoc',
    questionVi: 'Hàn cắt kim loại dưới nước cần đáp ứng điều kiện gì?',
    questionEn: 'What conditions are required for underwater welding and cutting?',
    answerVi:
      'Cần xác định rõ độ dày và chủng loại thép, kiểm tra không gian thao tác an toàn, đảm bảo không có khí hoặc chất dễ cháy nổ tích tụ trong khoang kín phía sau vùng cắt, đồng thời bố trí đầy đủ hệ thống nguồn điện DC và cầu dao ngắt an toàn trên mặt nước.',
    answerEn:
      'Steel thickness and grade must be verified, confined gas hazards must be vented/cleared, and proper DC welding power with a topside safety isolation switch and hardwire diver comms must be established.',
  },
  {
    id: 8,
    groupId: 'dich-vu-tau-bien',
    questionVi: 'Có thể vệ sinh thân tàu khi tàu đang neo đậu không?',
    questionEn: 'Can underwater hull cleaning be done while the vessel is anchored?',
    answerVi:
      'Có thể thực hiện khi tàu đang neo đậu hoặc cập cầu, với điều kiện tàu dừng máy chính, khóa trục chân vịt/chân vịt mũi theo quy trình an toàn lặn, điều kiện sóng gió dòng chảy cho phép và tuân thủ quy định môi trường của cảng vụ địa phương.',
    answerEn:
      'Yes, provided the vessel immobilizes main engines and thrusters under dive-safety lockout, sea/current conditions are safe, and local port authority environmental rules permit in-water cleaning.',
  },
  {
    id: 9,
    groupId: 'dich-vu-tau-bien',
    questionVi: 'Khi nào cần đánh bóng chân vịt tàu?',
    questionEn: 'When does a ship propeller need underwater polishing?',
    answerVi:
      'Nên đánh bóng chân vịt khi quan sát thấy cặn vôi hoặc hà bám trên bề mặt cánh đồng, khi tàu có dấu hiệu giảm tốc độ, tăng mức tiêu hao nhiên liệu hoặc phát sinh rung động bất thường ở vùng đuôi tàu.',
    answerEn:
      'Propeller polishing is advisable when calcareous scale or barnacles form on blades, or when the vessel shows speed loss, higher fuel burn, or stern vibration.',
  },
  {
    id: 10,
    groupId: 'dich-vu-cang-bien',
    questionVi: 'Dịch vụ khảo sát cầu cảng bao gồm những gì?',
    questionEn: 'What is included in a port & jetty underwater survey?',
    answerVi:
      'Tùy theo yêu cầu của ban quản lý cảng, hạng mục có thể bao gồm: kiểm tra hệ thống cọc thép/bê tông, đo chiều dày thép cọc, kiểm tra dầm mũ mặt dưới, đánh giá xói lở mái kè gầm bến, kiểm tra đệm va, xích neo và bàn giao báo cáo kèm hình ảnh/video.',
    answerEn:
      'Depending on terminal needs, surveys cover steel/concrete pile inspections, ultrasonic wall thickness checks, under-deck soffits, slope scour assessment, fender/mooring hardware checks, and video/photo reports.',
  },
  {
    id: 11,
    groupId: 'dich-vu-dau-khi-va-nang-luong',
    questionVi: 'Có hỗ trợ kiểm tra đường ống dưới biển không?',
    questionEn: 'Do you support subsea pipeline inspection?',
    answerVi:
      'Có. Lặn Nam Dương tiếp nhận yêu cầu khảo sát đường ống ngầm qua sông, đường ống tiếp bờ (shore approach) và các đoạn ống vùng nước phù hợp để kiểm tra hiện tượng hẫng đáy, lớp bọc bảo vệ và hệ thống anode.',
    answerEn:
      'Yes. We handle inspection inquiries for river-crossing pipes, shore-approach lines, and accessible shallow subsea pipelines to check free spans, protective coatings, and bracelet anodes.',
  },
  {
    id: 12,
    groupId: 'lan-cong-nghiep',
    questionVi: 'Khách hàng cần cung cấp thông tin gì trước khi khảo sát?',
    questionEn: 'What details should clients provide before a site survey?',
    answerVi:
      'Khách hàng nên cung cấp địa điểm/tọa độ công trình, mô tả hạng mục cần thực hiện, độ sâu ước tính, bản vẽ kỹ thuật (nếu có), thời gian mong muốn và thông tin liên hệ đầu mối kỹ thuật tại hiện trường.',
    answerEn:
      'Please provide site coordinates, scope description, approximate water depth, technical drawings (if available), preferred timing, and an on-site technical contact person.',
  },
  {
    id: 13,
    groupId: 'lan-cong-nghiep',
    questionVi: 'Làm thế nào để đặt lịch tư vấn?',
    questionEn: 'How can I book a technical consultation?',
    answerVi:
      'Quý khách có thể điền biểu mẫu Đặt lịch tư vấn ngay trên website này, gọi trực tiếp Hotline 0788424243 hoặc nhắn tin qua Zalo https://zalo.me/0788424243 để được tiếp nhận và trao đổi thông tin.',
    answerEn:
      'You can submit the Consultation Booking form on this website, call Hotline 0788424243 directly, or message us on Zalo at https://zalo.me/0788424243.',
  },
  {
    id: 14,
    groupId: 'thi-cong-cong-trinh-duoi-nuoc',
    questionVi: 'Có thể yêu cầu báo giá theo từng công trình không?',
    questionEn: 'Can I request a custom quotation for each individual project?',
    answerVi:
      'Có. Mỗi công trình dưới nước có đặc thù độ sâu, dòng chảy, tầm nhìn và phạm vi khối lượng riêng, vì vậy mọi báo giá đều được lập chi tiết theo từng công trình cụ thể sau khi tiếp nhận đầy đủ thông tin hoặc khảo sát hiện trạng.',
    answerEn:
      'Yes. Every underwater project has unique depth, current, visibility, and scope constraints, so all quotations are tailored item-by-item following requirement review or site assessment.',
  },
  {
    id: 15,
    groupId: 'lan-cong-nghiep',
    questionVi: 'Nam Dương có thể phục vụ những khu vực nào?',
    questionEn: 'Which geographic areas does Nam Duong Diving Services cover?',
    answerVi:
      'Trụ sở doanh nghiệp đặt tại Thành phố Hồ Chí Minh. Website trình bày các khu vực định hướng phục vụ gồm TP.HCM, Vũng Tàu, Đồng Nai, Tây Ninh, Đồng bằng sông Cửu Long, Duyên hải miền Trung, Miền Bắc, các khu vực cảng biển và ngoài khơi; phạm vi huy động thực tế được xác nhận theo từng dự án.',
    answerEn:
      'Headquartered in Ho Chi Minh City, our target service orientations include HCMC, Vung Tau, Dong Nai, Tay Ninh, Mekong Delta, Central Coast, Northern Vietnam, national seaports, and offshore zones—with actual mobilization confirmed per project.',
  },
];

export type SearchIntent = 'Commercial' | 'Transactional' | 'Informational' | 'Local SEO';

export interface SeoTagRecord {
  id: string;
  name: string;
  slug: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  industryGroup: string;
  serviceGroupId: string;
  regionSlug: string;
  searchIntent: SearchIntent;
  seoTitle: string;
  metaDescription: string;
  targetUrl: string;
  searchVolume: string; // Honest label: "Chưa có dữ liệu kiểm chứng"
  dataSource: string;
  updatedAt: string;
  publishStatus: 'Published' | 'Draft';
  indexStatus: 'Index' | 'Noindex';
  categoryType: 'service' | 'location' | 'problem' | 'english';
}

export const SEO_TAGS: SeoTagRecord[] = [
  {
    id: 'tag-1',
    name: 'Lặn công nghiệp',
    slug: 'lan-cong-nghiep',
    primaryKeyword: 'dịch vụ lặn công nghiệp',
    relatedKeywords: ['thuê thợ lặn công nghiệp', 'công ty lặn công nghiệp', 'lặn nam dương'],
    industryGroup: 'Hàng hải & Công trình dưới nước',
    serviceGroupId: 'lan-cong-nghiep',
    regionSlug: 'tp-ho-chi-minh',
    searchIntent: 'Commercial',
    seoTitle: 'Dịch vụ lặn công nghiệp – Khảo sát & thi công | Lặn Nam Dương',
    metaDescription: 'Nhóm dịch vụ lặn công nghiệp chuyên sâu: khảo sát, kiểm tra công trình ngầm và quay phim dưới nước.',
    targetUrl: '/dich-vu/lan-cong-nghiep/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'service',
  },
  {
    id: 'tag-2',
    name: 'Lặn khảo sát dưới nước',
    slug: 'lan-khao-sat-duoi-nuoc',
    primaryKeyword: 'lặn khảo sát dưới nước',
    relatedKeywords: ['thuê thợ lặn khảo sát dưới nước', 'khảo sát công trình trước khi thi công'],
    industryGroup: 'Xây dựng & Thủy lợi',
    serviceGroupId: 'lan-cong-nghiep',
    regionSlug: 'dong-nai',
    searchIntent: 'Transactional',
    seoTitle: 'Lặn khảo sát dưới nước – Đánh giá hiện trạng công trình | Lặn Nam Dương',
    metaDescription: 'Dịch vụ lặn khảo sát địa hình đáy, vật cản và kết cấu ngập nước trước thi công.',
    targetUrl: '/dich-vu/lan-khao-sat-duoi-nuoc/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'service',
  },
  {
    id: 'tag-3',
    name: 'Hàn cắt kim loại dưới nước',
    slug: 'han-cat-kim-loai-duoi-nuoc',
    primaryKeyword: 'hàn cắt kim loại dưới nước',
    relatedKeywords: ['cắt cừ Larsen dưới nước', 'hàn ướt dưới nước'],
    industryGroup: 'Thi công công trình thủy',
    serviceGroupId: 'thi-cong-cong-trinh-duoi-nuoc',
    regionSlug: 'dong-nai',
    searchIntent: 'Transactional',
    seoTitle: 'Hàn cắt kim loại dưới nước – Kỹ thuật hàng hải | Lặn Nam Dương',
    metaDescription: 'Giải pháp hàn ướt và cắt nhiệt oxy-hồ quang dưới nước cho cọc thép, cừ và thân tàu.',
    targetUrl: '/dich-vu/han-cat-kim-loai-duoi-nuoc/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'service',
  },
  {
    id: 'tag-4',
    name: 'Vệ sinh thân vỏ tàu',
    slug: 've-sinh-than-vo-tau',
    primaryKeyword: 'vệ sinh thân vỏ tàu',
    relatedKeywords: ['báo giá vệ sinh thân tàu', 'cạo hà bám đáy tàu', 'vệ sinh tàu tại Cái Mép'],
    industryGroup: 'Vận tải biển & Chủ tàu',
    serviceGroupId: 'dich-vu-tau-bien',
    regionSlug: 'vung-tau',
    searchIntent: 'Commercial',
    seoTitle: 'Vệ sinh thân vỏ tàu dưới nước – Làm sạch hà bám | Lặn Nam Dương',
    metaDescription: 'Dịch vụ lặn làm sạch sinh vật bám trên vỏ tàu và lưới thông biển khi tàu neo đậu.',
    targetUrl: '/dich-vu/ve-sinh-than-vo-tau/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'service',
  },
  {
    id: 'tag-5',
    name: 'Đánh bóng chân vịt tàu',
    slug: 'danh-bong-chan-vit-tau',
    primaryKeyword: 'đánh bóng chân vịt tàu',
    relatedKeywords: ['làm sạch chân vịt dưới nước', 'propeller polishing'],
    industryGroup: 'Vận tải biển & Chủ tàu',
    serviceGroupId: 'dich-vu-tau-bien',
    regionSlug: 'vung-tau',
    searchIntent: 'Transactional',
    seoTitle: 'Đánh bóng chân vịt tàu biển dưới nước | Lặn Nam Dương',
    metaDescription: 'Đánh bóng cánh chân vịt đồng dưới nước giúp giảm ma sát và cải thiện hiệu suất đẩy.',
    targetUrl: '/dich-vu/danh-bong-chan-vit-tau/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'service',
  },
  {
    id: 'tag-6',
    name: 'Trục vớt tàu thuyền',
    slug: 'truc-vot-phuong-tien',
    primaryKeyword: 'dịch vụ lặn trục vớt tàu thuyền',
    relatedKeywords: ['trục vớt tàu chìm', 'chi phí trục vớt tàu chìm', 'trục vớt sà lan'],
    industryGroup: 'Cứu hộ & Trục vớt hàng hải',
    serviceGroupId: 'dich-vu-truc-vot',
    regionSlug: 'vung-tau',
    searchIntent: 'Commercial',
    seoTitle: 'Dịch vụ lặn trục vớt tàu thuyền, sà lan chìm | Lặn Nam Dương',
    metaDescription: 'Khảo sát và triển khai phương án trục vớt tàu thuyền, sà lan chìm an toàn.',
    targetUrl: '/dich-vu/truc-vot-phuong-tien/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'service',
  },
  {
    id: 'tag-7',
    name: 'Dịch vụ lặn tại Vũng Tàu',
    slug: 'khu-vuc-vung-tau',
    primaryKeyword: 'dịch vụ lặn công nghiệp tại Vũng Tàu',
    relatedKeywords: ['trục vớt tàu tại Vũng Tàu', 'vệ sinh thân tàu tại Cái Mép'],
    industryGroup: 'Local SEO Hàng hải',
    serviceGroupId: 'dich-vu-truc-vot',
    regionSlug: 'vung-tau',
    searchIntent: 'Local SEO',
    seoTitle: 'Dịch vụ lặn công nghiệp & trục vớt tại Vũng Tàu | Lặn Nam Dương',
    metaDescription: 'Định hướng tư vấn lặn khảo sát, trục vớt, tàu biển và cảng biển khu vực Vũng Tàu.',
    targetUrl: '/khu-vuc/vung-tau/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'location',
  },
  {
    id: 'tag-8',
    name: 'Dịch vụ lặn tại TP.HCM',
    slug: 'khu-vuc-tp-ho-chi-minh',
    primaryKeyword: 'dịch vụ lặn trục vớt tàu thuyền tại TP.HCM',
    relatedKeywords: ['lặn công nghiệp TP.HCM', 'khảo sát cầu cảng TP.HCM'],
    industryGroup: 'Local SEO Hàng hải',
    serviceGroupId: 'dich-vu-cang-bien',
    regionSlug: 'tp-ho-chi-minh',
    searchIntent: 'Local SEO',
    seoTitle: 'Dịch vụ lặn công nghiệp & cảng biển tại TP. Hồ Chí Minh | Lặn Nam Dương',
    metaDescription: 'Trụ sở Lặn Nam Dương tại TP. Hồ Chí Minh tiếp nhận tư vấn khảo sát và thi công dưới nước.',
    targetUrl: '/khu-vuc/tp-ho-chi-minh/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'location',
  },
  {
    id: 'tag-9',
    name: 'Dịch vụ lặn tại Đồng Nai',
    slug: 'khu-vuc-dong-nai',
    primaryKeyword: 'dịch vụ hàn cắt dưới nước tại Đồng Nai',
    relatedKeywords: ['lặn công nghiệp Đồng Nai', 'kiểm tra hố thu nước Đồng Nai'],
    industryGroup: 'Local SEO Công nghiệp',
    serviceGroupId: 'thi-cong-cong-trinh-duoi-nuoc',
    regionSlug: 'dong-nai',
    searchIntent: 'Local SEO',
    seoTitle: 'Dịch vụ lặn công nghiệp & hàn cắt dưới nước tại Đồng Nai | Lặn Nam Dương',
    metaDescription: 'Định hướng phục vụ cảng sông và khu công nghiệp khu vực Đồng Nai.',
    targetUrl: '/khu-vuc/dong-nai/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'location',
  },
  {
    id: 'tag-10',
    name: 'Kiểm tra tàu hư hỏng dưới nước',
    slug: 'kiem-tra-tau-hu-hong-duoi-nuoc',
    primaryKeyword: 'kiểm tra tàu bị hư hỏng dưới nước',
    relatedKeywords: ['gỡ lưới chân vịt tàu', 'bịt hộp thông biển tàu'],
    industryGroup: 'Chủ tàu & Bảo hiểm hàng hải',
    serviceGroupId: 'dich-vu-tau-bien',
    regionSlug: 'vung-tau',
    searchIntent: 'Informational',
    seoTitle: 'Kiểm tra và sửa chữa tàu dưới nước khi neo đậu | Lặn Nam Dương',
    metaDescription: 'Xử lý kiểm tra va chạm dưới nước, cắt gỡ vật cuốn chân vịt và bịt hộp thông biển.',
    targetUrl: '/dich-vu/kiem-tra-sua-chua-tau-duoi-nuoc/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'problem',
  },
  {
    id: 'tag-11',
    name: 'Xử lý vật cản dưới nước',
    slug: 'xu-ly-vat-can-duoi-nuoc',
    primaryKeyword: 'xử lý vật cản dưới nước',
    relatedKeywords: ['trục vớt vật cản dưới nước', 'thanh thải cọc ngầm'],
    industryGroup: 'Xây dựng & Cảng biển',
    serviceGroupId: 'dich-vu-truc-vot',
    regionSlug: 'tp-ho-chi-minh',
    searchIntent: 'Transactional',
    seoTitle: 'Trục vớt và thanh thải vật cản dưới nước | Lặn Nam Dương',
    metaDescription: 'Giải phóng cọc cũ gãy ngầm, khối bê tông và cáp thép cản trở mặt bằng thi công.',
    targetUrl: '/dich-vu/truc-vot-vat-can-duoi-nuoc/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'problem',
  },
  {
    id: 'tag-12',
    name: 'Chi phí trục vớt tàu chìm',
    slug: 'chi-phi-truc-vot-tau-chim',
    primaryKeyword: 'chi phí trục vớt tàu chìm',
    relatedKeywords: ['khảo sát hiện trạng phục vụ trục vớt', 'báo giá trục vớt sà lan'],
    industryGroup: 'Cứu hộ & Trục vớt hàng hải',
    serviceGroupId: 'dich-vu-truc-vot',
    regionSlug: 'dong-bang-song-cuu-long',
    searchIntent: 'Informational',
    seoTitle: 'Các yếu tố ảnh hưởng chi phí trục vớt tàu thuyền chìm | Lặn Nam Dương',
    metaDescription: 'Tìm hiểu quy trình khảo sát hiện trạng để xác định chi phí và phương án trục vớt tàu chìm.',
    targetUrl: '/tin-tuc/cac-yeu-to-anh-huong-den-phuong-an-va-chi-phi-truc-vot/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'problem',
  },
  {
    id: 'tag-13',
    name: 'Commercial Diving Vietnam',
    slug: 'commercial-diving-vietnam',
    primaryKeyword: 'Commercial Diving Services Vietnam',
    relatedKeywords: ['Nam Duong Diving Services', 'Industrial diving Ho Chi Minh', 'Underwater hull inspection Vietnam'],
    industryGroup: 'International Marine B2B',
    serviceGroupId: 'lan-cong-nghiep',
    regionSlug: 'tp-ho-chi-minh',
    searchIntent: 'Commercial',
    seoTitle: 'Nam Duong Diving Services – Commercial Diving & Marine Salvage',
    metaDescription: 'Commercial diving, underwater inspection, hull cleaning, and marine salvage services in Vietnam.',
    targetUrl: '/dich-vu/lan-cong-nghiep/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'english',
  },
  {
    id: 'tag-14',
    name: 'In-Water Hull Survey & Polishing',
    slug: 'in-water-hull-survey-polishing',
    primaryKeyword: 'Underwater Hull Inspection & Propeller Polishing',
    relatedKeywords: ['Underwater hull cleaning Vung Tau', 'Afloat ship repair Vietnam'],
    industryGroup: 'International Shipping',
    serviceGroupId: 'dich-vu-tau-bien',
    regionSlug: 'vung-tau',
    searchIntent: 'Transactional',
    seoTitle: 'Underwater Ship Hull Inspection & Polishing | Nam Duong Diving',
    metaDescription: 'In-water hull surveys, biofouling removal, and propeller polishing for vessels calling Vietnam ports.',
    targetUrl: '/dich-vu/kiem-tra-than-vo-tau/',
    searchVolume: 'Chưa có dữ liệu kiểm chứng',
    dataSource: 'Cấu hình SEO nội bộ (chờ kết nối GSC/GKP)',
    updatedAt: '2026-12-01',
    publishStatus: 'Published',
    indexStatus: 'Index',
    categoryType: 'english',
  },
];

export const SITE_ROUTES_REGISTRY = [
  { route: '/', labelVi: 'Trang chủ', labelEn: 'Home', type: 'Core' },
  { route: '/gioi-thieu/', labelVi: 'Giới thiệu doanh nghiệp', labelEn: 'About Us', type: 'Core' },
  { route: '/dich-vu/', labelVi: 'Danh mục 6 nhóm dịch vụ & 24 dịch vụ chi tiết', labelEn: 'All Services', type: 'Services' },
  { route: '/dich-vu/lan-cong-nghiep/', labelVi: 'Nhóm 01: Dịch vụ lặn công nghiệp', labelEn: 'Group 01: Industrial Diving', type: 'Service Group' },
  { route: '/dich-vu/lan-khao-sat-duoi-nuoc/', labelVi: 'Chi tiết dịch vụ (mẫu 3 cột)', labelEn: 'Service Detail (3-Column)', type: 'Service Detail' },
  { route: '/khu-vuc/', labelVi: 'Danh sách khu vực phục vụ (định hướng SEO)', labelEn: 'Service Regions', type: 'Locations' },
  { route: '/khu-vuc/vung-tau/', labelVi: 'Chi tiết khu vực (Vũng Tàu)', labelEn: 'Region Detail (Vung Tau)', type: 'Location Detail' },
  { route: '/dich-vu/truc-vot-phuong-tien/vung-tau/', labelVi: 'Dịch vụ theo khu vực (Trục vớt tại Vũng Tàu)', labelEn: 'Service by Region', type: 'Service + Region' },
  { route: '/dich-vu/lan-cong-nghiep/dong-nai/', labelVi: 'Nhóm dịch vụ theo khu vực (Lặn công nghiệp tại Đồng Nai)', labelEn: 'Group by Region', type: 'Service + Region' },
  { route: '/linh-vuc/', labelVi: 'Lĩnh vực khách hàng B2B', labelEn: 'Client Sectors', type: 'Sectors' },
  { route: '/du-an/', labelVi: 'Danh sách dự án (Minh họa giao diện)', labelEn: 'Projects (Demo)', type: 'Projects' },
  { route: '/du-an/minh-hoa-khao-sat-ket-cau-cau-cang/', labelVi: 'Chi tiết dự án (Mẫu)', labelEn: 'Project Detail', type: 'Project Detail' },
  { route: '/may-moc-thiet-bi/', labelVi: 'Máy móc và trang thiết bị', labelEn: 'Equipment & Gear', type: 'Equipment' },
  { route: '/thu-vien-hinh-anh/', labelVi: 'Thư viện hình ảnh', labelEn: 'Photo Gallery', type: 'Media' },
  { route: '/video/', labelVi: 'Danh sách Video', labelEn: 'Video Library', type: 'Media' },
  { route: '/video/video-lan-khao-sat-duoi-nuoc/', labelVi: 'Chi tiết Video', labelEn: 'Video Detail', type: 'Video Detail' },
  { route: '/tin-tuc/', labelVi: 'Tin tức & Kiến thức hàng hải', labelEn: 'News & Knowledge', type: 'Editorial' },
  { route: '/tin-tuc/huong-dan-chuan-bi-truoc-khi-khao-sat-duoi-nuoc/', labelVi: 'Chi tiết bài viết', labelEn: 'Article Detail', type: 'Article Detail' },
  { route: '/tags/', labelVi: 'Quản lý & Khám phá Tags SEO', labelEn: 'SEO Tags Explorer', type: 'SEO' },
  { route: '/tags/lan-cong-nghiep/', labelVi: 'Trang đích Tag SEO (Mẫu)', labelEn: 'SEO Tag Landing Page', type: 'SEO Tag' },
  { route: '/cau-hoi-thuong-gap/', labelVi: 'Câu hỏi thường gặp – Q&A', labelEn: 'FAQ', type: 'Support' },
  { route: '/dat-lich-tu-van/', labelVi: 'Đặt lịch tư vấn', labelEn: 'Book Consultation', type: 'Conversion' },
  { route: '/lien-he/', labelVi: 'Liên hệ doanh nghiệp', labelEn: 'Contact', type: 'Core' },
  { route: '/tim-kiem/', labelVi: 'Kết quả tìm kiếm', labelEn: 'Search Results', type: 'Utility' },
  { route: '/chinh-sach-bao-mat/', labelVi: 'Chính sách bảo mật, Điều khoản & Tiếp nhận dịch vụ', labelEn: 'Privacy & Terms', type: 'Legal' },
  { route: '/kiem-tra-he-thong/', labelVi: 'Báo cáo kiểm tra & Phân biệt tính năng Demo/Thực tế', labelEn: 'QA Audit & Feature Status', type: 'System' },
  { route: '/sitemap/', labelVi: 'Sơ đồ trang web (Sitemap)', labelEn: 'HTML Sitemap', type: 'SEO' },
  { route: '/404/', labelVi: 'Trang 404 (Không tìm thấy nội dung)', labelEn: '404 Not Found', type: 'System' },
];

export interface AuditReportItem {
  id: number;
  featureVi: string;
  featureEn: string;
  mode: 'real' | 'demo' | 'hybrid';
  statusVi: string;
  statusEn: string;
  issueFoundVi: string;
  issueFoundEn: string;
  fixAppliedVi: string;
  fixAppliedEn: string;
  backendNeededVi: string;
  backendNeededEn: string;
}

export const AUDIT_REPORT_ITEMS: AuditReportItem[] = [
  {
    id: 1,
    featureVi: 'Thông tin pháp lý doanh nghiệp, MST, người đại diện, địa chỉ, Hotline',
    featureEn: 'Corporate legal info, Tax ID, representative, address, Hotline',
    mode: 'real',
    statusVi: 'Đạt chuẩn xác',
    statusEn: 'Verified',
    issueFoundVi: 'Không có sai lệch; đã đối chiếu toàn bộ không dùng thông tin bên thứ ba.',
    issueFoundEn: 'Zero mismatch; confirmed free of third-party legal info.',
    fixAppliedVi: 'Đồng bộ trên Top Bar, Tổng quan, Liên hệ, Footer và Schema JSON-LD.',
    fixAppliedEn: 'Synced across Top Bar, Overview, Contact, Footer, and JSON-LD.',
    backendNeededVi: 'CMS quản trị thông tin doanh nghiệp (nếu cần cập nhật động).',
    backendNeededEn: 'CMS company profile endpoint (optional future dynamic edit).',
  },
  {
    id: 2,
    featureVi: 'Hệ thống 6 nhóm dịch vụ & 24 dịch vụ chi tiết',
    featureEn: '6 Service Groups & 24 Detailed Services',
    mode: 'real',
    statusVi: 'Đầy đủ 6·24',
    statusEn: 'Complete 6·24',
    issueFoundVi: 'Cần đảm bảo mỗi dịch vụ có dữ liệu kỹ thuật và hình ảnh đặc thù.',
    issueFoundEn: 'Needed distinct underwater photography mapped per specialty.',
    fixAppliedVi: 'Kiểm tra đủ 6 nhóm × 4 dịch vụ = 24 trang chi tiết có nội dung riêng.',
    fixAppliedEn: 'Verified all 6 groups × 4 services = 24 distinct detail views.',
    backendNeededVi: 'Bảng dữ liệu dịch vụ trên CMS/Database để chỉnh sửa nội dung.',
    backendNeededEn: 'Database/CMS service catalog tables for admin CRUD.',
  },
  {
    id: 3,
    featureVi: 'Hình ảnh chuyên ngành chất lượng cao theo dịch vụ',
    featureEn: 'High-resolution industry photography per service',
    mode: 'real',
    statusVi: 'Đã bổ sung (12 ảnh)',
    statusEn: 'Upgraded (12 assets)',
    issueFoundVi: 'Một số dịch vụ chi tiết trước đây dùng chung ảnh của nhóm.',
    issueFoundEn: 'Several sub-services shared group-level imagery.',
    fixAppliedVi: 'Bổ sung thêm 6 ảnh chuyên sâu (ống ngầm, anode, CCTV, chân vịt, phao neo, túi khí trục vớt) nâng tổng số lên 12 ảnh gốc.',
    fixAppliedEn: 'Added 6 specialized images (pipeline, anode, CCTV, propeller, buoy, lift-bags) totaling 12 local assets.',
    backendNeededVi: 'Kho lưu trữ ảnh thực tế công trình (S3/Cloudflare R2) qua CMS.',
    backendNeededEn: 'Object storage (S3/R2) for real client-approved field photos.',
  },
  {
    id: 4,
    featureVi: 'Menu ngang, Mobile Drawer & Mega Menu 3 cấp',
    featureEn: 'Header Navigation, Mobile Drawer & 3-Level Mega Menu',
    mode: 'real',
    statusVi: 'Hoạt động thực tế',
    statusEn: 'Live Working',
    issueFoundVi: 'Cần giữ gọn thanh điều hướng, tránh tràn dòng khi đổi ngôn ngữ.',
    issueFoundEn: 'Must prevent line wrapping across desktop and mobile.',
    fixAppliedVi: 'Áp dụng whitespace-nowrap, Mega Menu 3 cấp, Mobile Accordion 3 cấp.',
    fixAppliedEn: 'Applied whitespace-nowrap, 3-level Mega Menu, and Mobile Accordion.',
    backendNeededVi: 'Không bắt buộc (trừ khi quản trị viên tùy chỉnh cấu trúc menu từ CMS).',
    backendNeededEn: 'Optional CMS menu builder.',
  },
  {
    id: 5,
    featureVi: 'Toàn bộ nút Xem chi tiết & CTA chuyển đổi',
    featureEn: 'All View Details buttons & Conversion CTAs',
    mode: 'real',
    statusVi: 'Hoạt động 100%',
    statusEn: '100% Wired',
    issueFoundVi: 'Đã kiểm tra không có nút giả hay sự kiện rỗng.',
    issueFoundEn: 'Audited to ensure zero dead clicks.',
    fixAppliedVi: 'Mỗi nút dẫn đúng về trang nhóm, trang chi tiết hoặc mở popup tương ứng.',
    fixAppliedEn: 'All buttons route to target views or open functional modals.',
    backendNeededVi: 'Theo dõi sự kiện chuyển đổi GA4 / GTM khi gắn mã đo lường.',
    backendNeededEn: 'GA4 / GTM event tracking upon domain launch.',
  },
  {
    id: 6,
    featureVi: 'Giao diện trang chi tiết dịch vụ 3 cột & Sidebar',
    featureEn: '3-Column Service Detail Layout & Sidebars',
    mode: 'real',
    statusVi: 'Đã nâng cấp',
    statusEn: 'Upgraded',
    issueFoundVi: 'Trang nhóm dịch vụ và trang khu vực trước đó chưa hiển thị Sidebar đầy đủ.',
    issueFoundEn: 'Group and region pages lacked persistent category & region sidebars.',
    fixAppliedVi: 'Bổ sung Sidebar danh mục dịch vụ & khu vực cho cả trang nhóm, trang dịch vụ chi tiết và trang dịch vụ theo khu vực.',
    fixAppliedEn: 'Added persistent Service & Region Sidebars across group, service, and regional views.',
    backendNeededVi: 'Cơ chế lấy bài viết/dự án liên quan động từ Database.',
    backendNeededEn: 'Dynamic relational queries from CMS database.',
  },
  {
    id: 7,
    featureVi: 'Trang dịch vụ theo khu vực (/dich-vu/<dich-vu>/<khu-vuc>/)',
    featureEn: 'Service-by-Region Landing Pages',
    mode: 'real',
    statusVi: 'Đã sửa & bổ sung',
    statusEn: 'Fixed & Expanded',
    issueFoundVi: 'Route dạng nhóm+khu vực (VD: /dich-vu/lan-cong-nghiep/dong-nai/) trước đây chưa khớp bộ định tuyến nhóm.',
    issueFoundEn: 'Group+region routes (e.g., /dich-vu/lan-cong-nghiep/dong-nai/) previously fell through to 404.',
    fixAppliedVi: 'Hỗ trợ cả đường dẫn nhóm+khu vực và dịch vụ+khu vực với nội dung, SEO Title, Meta Description và Sidebar khu vực riêng.',
    fixAppliedEn: 'Supported both group+region and service+region URLs with tailored SEO metadata and sidebars.',
    backendNeededVi: 'SSR/Static Pre-rendering cho từng URL chính thức khi xuất bản SEO.',
    backendNeededEn: 'SSR/SSG HTML rendering per canonical regional URL.',
  },
  {
    id: 8,
    featureVi: 'Hệ thống Tags SEO & Trang đích cho từng Tag',
    featureEn: 'SEO Tags Registry & Individual Tag Landing Pages',
    mode: 'hybrid',
    statusVi: 'Đã bổ sung trang Tag',
    statusEn: 'Tag Pages Added',
    issueFoundVi: 'Cần có trang đích riêng cho từng Tag (/tags/<slug>/) bên cạnh bảng quản lý /tags/; lượt tìm kiếm chưa có nguồn dữ liệu thực.',
    issueFoundEn: 'Needed individual /tags/<slug>/ landing views; search volume lacks live API source.',
    fixAppliedVi: 'Tạo trang /tags/<slug>/ hiển thị từ khóa liên quan, dịch vụ – bài viết khớp Tag và nhãn "Chưa có dữ liệu kiểm chứng" cho Search Volume.',
    fixAppliedEn: 'Added /tags/<slug>/ landing pages and kept honest "Unverified data" labels for search volume.',
    backendNeededVi: 'Kết nối Google Search Console / Google Keyword Planner API.',
    backendNeededEn: 'Google Search Console / Keyword Planner API sync.',
  },
  {
    id: 9,
    featureVi: 'Breadcrumb & Liên kết nội bộ (Internal Linking)',
    featureEn: 'Breadcrumb Navigation & Internal Links',
    mode: 'real',
    statusVi: 'Đã nâng cấp Schema',
    statusEn: 'Schema Upgraded',
    issueFoundVi: 'Cần phát sinh Schema BreadcrumbList JSON-LD động theo từng trang trong.',
    issueFoundEn: 'Needed dynamic BreadcrumbList JSON-LD updated per route.',
    fixAppliedVi: 'Hiển thị Breadcrumb trên mọi trang trong và cập nhật JSON-LD động trong <head>.',
    fixAppliedEn: 'Rendered Breadcrumbs on all inner pages and injected dynamic JSON-LD into <head>.',
    backendNeededVi: 'Render JSON-LD phía server (SSR) để bot không chạy JS vẫn đọc được ngay.',
    backendNeededEn: 'Server-side JSON-LD injection on production hosting.',
  },
  {
    id: 10,
    featureVi: 'Hero Slideshow 6 Banner & Slide Video Carousel',
    featureEn: '6-Slide Hero Banner & Video Carousel',
    mode: 'hybrid',
    statusVi: 'Hoạt động (Video chờ URL thật)',
    statusEn: 'Working (Video awaiting URLs)',
    issueFoundVi: 'Video chưa có tệp MP4/YouTube thực tế của doanh nghiệp.',
    issueFoundEn: 'No verified corporate video URLs provided yet.',
    fixAppliedVi: 'Slideshow hỗ trợ vuốt, tạm dừng, visibilitychange; Video Carousel hiển thị rõ trạng thái "Chưa cập nhật video" kèm bộ cấu hình URL thử nghiệm.',
    fixAppliedEn: 'Slideshow supports swipe/pause/visibility pause; Video player shows honest unuploaded state plus live URL configurator.',
    backendNeededVi: 'Lưu danh sách URL video YouTube/MP4 vào CMS Backend.',
    backendNeededEn: 'CMS media table storing verified YouTube/MP4 URLs.',
  },
  {
    id: 11,
    featureVi: 'Hệ thống 4 Popup (Tư vấn, Báo giá nhanh, Video, Ảnh)',
    featureEn: '4 Modal Popups (Booking, Quote, Video, Image)',
    mode: 'real',
    statusVi: 'Hoạt động thực tế',
    statusEn: 'Live Working',
    issueFoundVi: 'Đảm bảo phím Escape, click nền ngoài và không bật chồng nhiều Popup.',
    issueFoundEn: 'Ensure Escape key, backdrop click, and single active modal.',
    fixAppliedVi: 'Quản lý tập trung qua 1 state duy nhất, hỗ trợ Escape và không chặn màn hình Mobile khi mới vào trang.',
    fixAppliedEn: 'Single-modal state machine with Escape support and zero mobile arrival blocking.',
    backendNeededVi: 'Cấu hình bật/tắt & độ trễ popup từ CMS (nếu cần).',
    backendNeededEn: 'Optional CMS popup timing config.',
  },
  {
    id: 12,
    featureVi: 'Form đặt lịch tư vấn & Yêu cầu báo giá nhanh',
    featureEn: 'Consultation Booking & Quick Quote Forms',
    mode: 'demo',
    statusVi: 'Mô phỏng LocalStorage',
    statusEn: 'Simulated (LocalStorage)',
    issueFoundVi: 'Trình duyệt thuần không thể gửi email/lưu cơ sở dữ liệu dùng chung cho nhân viên công ty.',
    issueFoundEn: 'Frontend-only demo cannot send emails or persist to shared company DB.',
    fixAppliedVi: 'Kiểm tra định dạng SĐT/Email, chặn ngày quá khứ, tạo mã tham chiếu, lưu LocalStorage kèm thông báo rõ đây là bản Demo chưa gửi về doanh nghiệp.',
    fixAppliedEn: 'Validated phone/email/past-date, generated ref code, saved to LocalStorage with explicit demo-only notice.',
    backendNeededVi: 'API POST /api/consultations, lưu Database (PostgreSQL/Supabase), gửi thông báo Email/Zalo OA, CAPTCHA & Rate Limiting.',
    backendNeededEn: 'POST /api/consultations endpoint, shared DB, Email/Zalo notification, CAPTCHA & rate limiting.',
  },
  {
    id: 13,
    featureVi: 'Tìm kiếm theo từ khóa, nhóm dịch vụ, dịch vụ & khu vực',
    featureEn: 'Service & Region Filter Search',
    mode: 'real',
    statusVi: 'Hoạt động thực tế',
    statusEn: 'Live Working',
    issueFoundVi: 'Cần điều hướng thông minh mà không sinh hàng loạt URL rác.',
    issueFoundEn: 'Must route cleanly without spawning doorway spam pages.',
    fixAppliedVi: 'Điều hướng trực tiếp về trang dịch vụ/khu vực khớp hoặc trang kết quả /tim-kiem/.',
    fixAppliedEn: 'Routes directly to curated landing pages or /tim-kiem/ search view.',
    backendNeededVi: 'Full-text search API khi số lượng bài viết & dự án tăng lớn.',
    backendNeededEn: 'Server full-text search index at scale.',
  },
  {
    id: 14,
    featureVi: 'Responsive 320px – 1920px & Thanh CTA Mobile',
    featureEn: 'Responsive 320px–1920px & Mobile Bottom CTA Bar',
    mode: 'real',
    statusVi: 'Đạt chuẩn không tràn ngang',
    statusEn: 'Verified No Overflow',
    issueFoundVi: 'Kiểm tra bảng Tags SEO và các nút CTA dài trên màn hình 320px.',
    issueFoundEn: 'Checked SEO table scroll and button wrapping at 320px.',
    fixAppliedVi: 'Thêm overflow-x-clip toàn cục, bảng cuộn ngang có kiểm soát và thanh CTA Mobile cao 56px.',
    fixAppliedEn: 'Applied global overflow-x-clip, scrollable tables, and compact 56px mobile CTA bar.',
    backendNeededVi: 'Không cần Backend.',
    backendNeededEn: 'No backend needed.',
  },
  {
    id: 15,
    featureVi: 'Chuyển đổi ngôn ngữ Tiếng Việt / English',
    featureEn: 'Vietnamese / English Language Switcher',
    mode: 'hybrid',
    statusVi: 'Hoạt động (Từ điển i18n)',
    statusEn: 'Working (Static i18n)',
    issueFoundVi: 'Một số tiêu đề trang trong và breadcrumbs cần đồng bộ đầy đủ hai ngôn ngữ.',
    issueFoundEn: 'Some inner page labels needed consistent bilingual parity.',
    fixAppliedVi: 'Đồng bộ từ điển VI/EN cho toàn bộ giao diện, dịch vụ, khu vực, Q&A và biểu mẫu; chuẩn bị sẵn cấu trúc mở rộng ZH/JA/KO.',
    fixAppliedEn: 'Synchronized VI/EN content across UI, 24 services, 9 regions, FAQs, and forms.',
    backendNeededVi: 'URL đa ngôn ngữ thực tế (/vi/, /en/) + Google Cloud Translation API phía server nếu tự động dịch.',
    backendNeededEn: 'Dedicated /vi/ & /en/ routes + server-side Translation API if automated.',
  },
  {
    id: 16,
    featureVi: 'SEO Title, Meta Description, Canonical, OpenGraph & JSON-LD',
    featureEn: 'Dynamic SEO Meta, Canonical, OG & JSON-LD',
    mode: 'hybrid',
    statusVi: 'Đã nâng cấp Client SEO',
    statusEn: 'Client SEO Upgraded',
    issueFoundVi: 'SPA chỉ cập nhật title & description ở turn đầu, thiếu cập nhật động og:title, og:description, canonical và Schema từng trang.',
    issueFoundEn: 'Initial SPA only updated title/description, missing dynamic og tags, canonical, and per-page JSON-LD.',
    fixAppliedVi: 'Cập nhật đồng bộ title, description, og:*, twitter:*, canonical và BreadcrumbList/Service JSON-LD khi chuyển trang.',
    fixAppliedEn: 'Dynamically updates title, description, OG, Twitter, canonical, and page-level JSON-LD.',
    backendNeededVi: 'Server-Side Rendering (SSR) / Static Site Generation (SSG) để công cụ tìm kiếm thu thập HTML tĩnh ngay.',
    backendNeededEn: 'SSR/SSG on production server for raw HTML crawlability.',
  },
  {
    id: 17,
    featureVi: 'Hiệu suất tải & Tối ưu hiệu ứng (Reduced Motion)',
    featureEn: 'Performance & Motion Optimization',
    mode: 'real',
    statusVi: 'Tối ưu LCP/CLS',
    statusEn: 'Optimized',
    issueFoundVi: 'Cần giảm tải ảnh ngoài viewport và ưu tiên ảnh Hero đầu tiên.',
    issueFoundEn: 'Prioritize above-the-fold Hero LCP and lazy-load secondary images.',
    fixAppliedVi: 'Áp dụng loading="lazy", decoding="async", fetchPriority="high" cho Slide 1, animation chỉ dùng transform/opacity và hỗ trợ prefers-reduced-motion.',
    fixAppliedEn: 'Added lazy loading, high fetchPriority on Slide 1, compositor-only animations, and reduced-motion support.',
    backendNeededVi: 'Nén ảnh WebP/AVIF & CDN khi triển khai Hosting.',
    backendNeededEn: 'CDN & WebP/AVIF image pipeline on production hosting.',
  },
  {
    id: 18,
    featureVi: 'Dự án mẫu & Chính sách không bịa đặt dữ liệu / không lộ thông tin bên thứ ba',
    featureEn: 'Demo Projects Integrity & Zero Third-Party Info Leakage',
    mode: 'demo',
    statusVi: 'Tuân thủ 100%',
    statusEn: '100% Compliant',
    issueFoundVi: 'Phải tách biệt rõ hồ sơ minh họa và không chèn thông tin thanh toán hay pháp lý bên thứ ba vào mã nguồn công khai.',
    issueFoundEn: 'Must label demo projects clearly and exclude private third-party billing or legal details.',
    fixAppliedVi: 'Gắn nhãn "Minh họa giao diện" trên mọi dự án mẫu; không có chứng nhận giả và chỉ sử dụng duy nhất pháp nhân Lặn Nam Dương.',
    fixAppliedEn: 'Labeled all sample projects clearly; zero fake certs and strictly verified corporate details only.',
    backendNeededVi: 'Quản lý dự án thực tế qua CMS sau khi được khách hàng cho phép công bố.',
    backendNeededEn: 'CMS project repository for client-approved case studies.',
  },
  {
    id: 19,
    featureVi: 'Xuất file index.html độc lập & Gói mã nguồn ZIP',
    featureEn: 'Standalone index.html & Full ZIP Source Export',
    mode: 'real',
    statusVi: 'Đã nâng cấp tương tác Vanilla JS',
    statusEn: 'Upgraded Vanilla JS Export',
    issueFoundVi: 'Bản xuất ra cần đầy đủ 6·24 dịch vụ, bộ lọc tìm kiếm, xem chi tiết dịch vụ và 15 Q&A bằng Vanilla JS.',
    issueFoundEn: 'Exported standalone HTML needed interactive 24-service detail modal, search filter, and audit table.',
    fixAppliedVi: 'Nâng cấp trình xuất sinh file index.html chạy trực tiếp không cần Node.js/React cùng bộ ZIP đầy đủ sitemap.xml, robots.txt, 404.html, README.md.',
    fixAppliedEn: 'Upgraded standalone HTML & ZIP exporter with interactive Vanilla JS catalog, modal details, and SEO files.',
    backendNeededVi: 'Triển khai lên Hosting HTTPS/SSL (Cloudflare / Nginx / Apache) theo hướng dẫn trong README.md.',
    backendNeededEn: 'Upload to HTTPS/SSL Hosting per README.md deployment guide.',
  },
];

