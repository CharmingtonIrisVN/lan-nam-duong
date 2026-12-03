import { MARITIME_IMAGES } from './company';

export interface ServiceLocation {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  seoTitleVi: string;
  seoTitleEn: string;
  metaDescVi: string;
  metaDescEn: string;
  scopeNoteVi: string;
  scopeNoteEn: string;
  demandVi: string;
  demandEn: string;
  relatedServiceIds: string[];
  featuredPortsOrZonesVi: string[];
  featuredPortsOrZonesEn: string[];
  image: string;
  isSeoOrientation: boolean;
}

export const LOCATIONS: ServiceLocation[] = [
  {
    id: 'tp-ho-chi-minh',
    slug: 'tp-ho-chi-minh',
    nameVi: 'TP. Hồ Chí Minh',
    nameEn: 'Ho Chi Minh City',
    seoTitleVi: 'Dịch vụ lặn công nghiệp & cảng biển tại TP. Hồ Chí Minh | Lặn Nam Dương',
    seoTitleEn: 'Industrial Diving Services in Ho Chi Minh City | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng tư vấn dịch vụ lặn công nghiệp, khảo sát cầu cảng, sửa chữa tàu thuyền và thi công đường ống ngầm khu vực TP. Hồ Chí Minh.',
    metaDescEn:
      'Consultation and underwater engineering services for ports, ship maintenance, and river pipelines in Ho Chi Minh City.',
    scopeNoteVi: 'Trụ sở doanh nghiệp đặt tại TP. Hồ Chí Minh; thuận lợi khảo sát thực địa các khu vực cảng sông, bến thủy và khu công nghiệp lân cận.',
    scopeNoteEn: 'Company headquarters located in Ho Chi Minh City; positioned for site surveys at river ports, terminals, and industrial parks.',
    demandVi: 'Nhu cầu tập trung vào kiểm tra cầu cảng sông Sài Gòn – Nhà Bè – Hiệp Phước, vệ sinh thân tàu và thi công tuyến ống qua sông.',
    demandEn: 'Key demand covers Saigon–Nha Be–Hiep Phuoc river port inspections, afloat vessel hull cleaning, and river pipeline crossings.',
    relatedServiceIds: ['khao-sat-ket-cau-cau-cang', 'kiem-tra-than-vo-tau', 'thi-cong-duong-ong-ngam', 'truc-vot-phuong-tien'],
    featuredPortsOrZonesVi: ['Khu vực cảng sông Sài Gòn – Nhà Bè', 'Khu vực Hiệp Phước – Cần Giờ', 'Các bến thủy nội địa và nhà máy ven sông'],
    featuredPortsOrZonesEn: ['Saigon–Nha Be port corridor', 'Hiep Phuoc–Can Gio zones', 'Inland river terminals & riverside plants'],
    image: MARITIME_IMAGES.portHarbor,
    isSeoOrientation: true,
  },
  {
    id: 'vung-tau',
    slug: 'vung-tau',
    nameVi: 'Vũng Tàu',
    nameEn: 'Vung Tau',
    seoTitleVi: 'Dịch vụ lặn công nghiệp & trục vớt tại Vũng Tàu | Lặn Nam Dương',
    seoTitleEn: 'Industrial Diving & Marine Salvage in Vung Tau | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng dịch vụ lặn khảo sát, trục vớt tàu thuyền, vệ sinh thân tàu và hỗ trợ công trình cảng biển – dầu khí khu vực Vũng Tàu & Cái Mép.',
    metaDescEn:
      'Underwater survey, vessel salvage, hull maintenance, and port/offshore diving consultation for Vung Tau & Cai Mep waters.',
    scopeNoteVi: 'Khu vực trọng điểm định hướng phục vụ SEO nhờ mật độ tàu neo đậu, cảng nước sâu và hạ tầng dầu khí – dịch vụ hàng hải.',
    scopeNoteEn: 'Key SEO service orientation zone featuring high vessel anchorage density, deep-water terminals, and marine oil infrastructure.',
    demandVi: 'Nhu cầu kiểm tra và vệ sinh thân tàu tại vùng neo, khảo sát cọc cảng nước sâu, trục vớt phương tiện và kiểm tra tuyến ống.',
    demandEn: 'Demand spans anchorage hull inspections, deep-water quay pile surveys, marine salvage, and subsea pipeline checks.',
    relatedServiceIds: ['truc-vot-phuong-tien', 've-sinh-than-vo-tau', 'kiem-tra-he-thong-coc', 'ho-tro-bao-tri-cong-trinh-dau-khi'],
    featuredPortsOrZonesVi: ['Khu neo đậu Vũng Tàu', 'Cụm cảng Cái Mép – Thị Vải', 'Bến tàu dịch vụ dầu khí'],
    featuredPortsOrZonesEn: ['Vung Tau Anchorage', 'Cai Mep – Thi Vai Deep-Water Complex', 'Offshore supply bases'],
    image: MARITIME_IMAGES.marineSalvage,
    isSeoOrientation: true,
  },
  {
    id: 'dong-nai',
    slug: 'dong-nai',
    nameVi: 'Đồng Nai',
    nameEn: 'Dong Nai',
    seoTitleVi: 'Dịch vụ lặn công nghiệp & hàn cắt dưới nước tại Đồng Nai | Lặn Nam Dương',
    seoTitleEn: 'Industrial Diving & Underwater Welding in Dong Nai | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng dịch vụ lặn công nghiệp, hàn cắt kim loại dưới nước, kiểm tra hố thu nước nhà máy và cầu cảng khu vực Đồng Nai.',
    metaDescEn:
      'Commercial diving, underwater cutting/welding, plant water-intake inspection, and jetty services in Dong Nai.',
    scopeNoteVi: 'Khu vực định hướng mở rộng phục vụ cho các cảng sông Đồng Nai, khu công nghiệp và công trình cầu vượt sông.',
    scopeNoteEn: 'SEO expansion area serving Dong Nai river terminals, industrial zones, and river bridge construction.',
    demandVi: 'Kiểm tra cửa thu nước làm mát khu công nghiệp, cắt cừ Larsen dưới nước và khảo sát trụ cầu, bến cảng nội địa.',
    demandEn: 'Industrial cooling intake checks, submerged Larsen sheet-pile cutting, and river bridge/port structural surveys.',
    relatedServiceIds: ['lan-kiem-tra-cong-trinh-ngam', 'han-cat-kim-loai-duoi-nuoc', 'sua-chua-ket-cau-duoi-nuoc', 'khao-sat-ket-cau-cau-cang'],
    featuredPortsOrZonesVi: ['Khu vực cảng sông Đồng Nai – Gò Dầu', 'Các khu công nghiệp ven sông Đồng Nai'],
    featuredPortsOrZonesEn: ['Dong Nai – Go Dau river ports', 'Riverside industrial parks'],
    image: MARITIME_IMAGES.underwaterWelding,
    isSeoOrientation: true,
  },
  {
    id: 'tay-ninh',
    slug: 'tay-ninh',
    nameVi: 'Tây Ninh',
    nameEn: 'Tay Ninh',
    seoTitleVi: 'Dịch vụ lặn khảo sát công trình thủy lợi & đường ống tại Tây Ninh | Lặn Nam Dương',
    seoTitleEn: 'Hydraulic & Underwater Inspection Diving in Tay Ninh | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng dịch vụ lặn kiểm tra cửa van thủy lợi, hồ chứa, đường ống ngầm và trục vớt vật cản tại khu vực Tây Ninh.',
    metaDescEn:
      'Underwater inspection for irrigation sluice gates, reservoirs, submerged pipes, and obstacle removal in Tay Ninh.',
    scopeNoteVi: 'Khu vực định hướng mở rộng cho các công trình thủy lợi, hồ chứa, bến thủy sông Vàm Cỏ và nhà máy công nghiệp.',
    scopeNoteEn: 'SEO orientation area for hydraulic gates, reservoirs, Vam Co river berths, and industrial plants.',
    demandVi: 'Kiểm tra khe phai cống điều tiết nước, đánh giá xói lở chân đập/kè và xử lý vật cản hoặc thiết bị rơi.',
    demandEn: 'Sluice gate seal checks, revetment scour surveys, and submerged equipment/debris recovery.',
    relatedServiceIds: ['lan-kiem-tra-cong-trinh-ngam', 'lan-khao-sat-duoi-nuoc', 'truc-vot-thiet-bi', 'thi-cong-duong-ong-ngam'],
    featuredPortsOrZonesVi: ['Hệ thống kênh mương – hồ thủy lợi', 'Tuyến sông Vàm Cỏ Đông'],
    featuredPortsOrZonesEn: ['Reservoir & irrigation gate systems', 'Vam Co Dong river corridor'],
    image: MARITIME_IMAGES.industrialDiving,
    isSeoOrientation: true,
  },
  {
    id: 'dong-bang-song-cuu-long',
    slug: 'dong-bang-song-cuu-long',
    nameVi: 'Đồng bằng sông Cửu Long',
    nameEn: 'Mekong Delta',
    seoTitleVi: 'Dịch vụ lặn công nghiệp & trục vớt khu vực Đồng bằng sông Cửu Long | Lặn Nam Dương',
    seoTitleEn: 'Industrial Diving & Salvage in Mekong Delta | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng tư vấn lặn khảo sát cầu giao thông, cống ngăn mặn, trục vớt sà lan và thi công công trình dưới nước tại Đồng bằng sông Cửu Long.',
    metaDescEn:
      'Consultation for bridge pier surveys, salinity-control gate checks, barge salvage, and underwater works in the Mekong Delta.',
    scopeNoteVi: 'Khu vực định hướng phục vụ mạng lưới sông ngòi dày đặc, cống thủy lợi ngăn mặn, bến cảng sông Tiền – sông Hậu và dự án điện gió ven biển.',
    scopeNoteEn: 'SEO orientation zone covering dense inland waterways, salinity gates, Tien–Hau river ports, and coastal wind farms.',
    demandVi: 'Trục vớt sà lan, kiểm tra trụ cầu và cửa cống ngăn mặn, khảo sát móng trụ điện gió gần bờ.',
    demandEn: 'Barge salvage, bridge & salinity-gate inspection, and nearshore wind foundation surveys.',
    relatedServiceIds: ['truc-vot-phuong-tien', 'lan-thi-cong-cong-trinh', 'ho-tro-cong-trinh-dien-gio-ngoai-khoi', 'truc-vot-vat-can-duoi-nuoc'],
    featuredPortsOrZonesVi: ['Tuyến sông Tiền – sông Hậu', 'Các cảng biển ven bờ Trà Vinh, Sóc Trăng, Bạc Liêu, Cà Mau'],
    featuredPortsOrZonesEn: ['Tien & Hau river corridors', 'Coastal ports & nearshore wind zones'],
    image: MARITIME_IMAGES.offshoreEnergy,
    isSeoOrientation: true,
  },
  {
    id: 'duyen-hai-mien-trung',
    slug: 'duyen-hai-mien-trung',
    nameVi: 'Duyên hải miền Trung',
    nameEn: 'South Central Coast',
    seoTitleVi: 'Dịch vụ lặn cảng biển & tàu thuyền tại Duyên hải miền Trung | Lặn Nam Dương',
    seoTitleEn: 'Port & Ship Underwater Services in Central Coast | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng khảo sát cầu cảng nước sâu, bảo dưỡng phao neo, vệ sinh thân tàu và kiểm tra ống xả nhà máy tại Duyên hải miền Trung.',
    metaDescEn:
      'Deep-water port surveys, mooring buoy upkeep, hull cleaning, and industrial outfall inspections along Vietnam Central Coast.',
    scopeNoteVi: 'Khu vực định hướng huy động theo công trình cảng biển nước sâu, khu kinh tế ven biển và đội tàu vận tải dọc miền Trung.',
    scopeNoteEn: 'Project-mobilized SEO region covering deep-water ports, coastal economic zones, and coastal shipping lanes.',
    demandVi: 'Khảo sát cầu cảng trước/sau mùa mưa bão, vệ sinh thân tàu và kiểm tra tuyến ống nước biển nhà máy.',
    demandEn: 'Pre/post-storm jetty surveys, vessel hull cleaning, and coastal plant seawater intake checks.',
    relatedServiceIds: ['khao-sat-ket-cau-cau-cang', 'bao-duong-phao-va-xich-neo', 've-sinh-than-vo-tau', 'kiem-tra-duong-ong-duoi-bien'],
    featuredPortsOrZonesVi: ['Các cụm cảng nước sâu miền Trung', 'Khu kinh tế ven biển và cảng chuyên dùng'],
    featuredPortsOrZonesEn: ['Central deep-water terminals', 'Coastal industrial ports'],
    image: MARITIME_IMAGES.portHarbor,
    isSeoOrientation: true,
  },
  {
    id: 'mien-bac',
    slug: 'mien-bac',
    nameVi: 'Miền Bắc',
    nameEn: 'Northern Vietnam',
    seoTitleVi: 'Định hướng dịch vụ lặn công nghiệp & hàng hải khu vực Miền Bắc | Lặn Nam Dương',
    seoTitleEn: 'Marine & Industrial Diving Consultation in Northern Vietnam | Nam Duong Diving Services',
    metaDescVi:
      'Tiếp nhận tư vấn và khảo sát phương án lặn công nghiệp, kiểm tra tàu biển, cầu cảng và thi công dưới nước theo dự án tại Miền Bắc.',
    metaDescEn:
      'Project-based inquiry intake for commercial diving, vessel surveys, port checks, and underwater construction in Northern Vietnam.',
    scopeNoteVi: 'Khu vực định hướng tiếp nhận yêu cầu theo dự án; phương án huy động nhân sự và thiết bị được xác nhận cụ thể theo từng công trình.',
    scopeNoteEn: 'Project-by-project inquiry zone; crew and gear mobilization terms are confirmed per individual project.',
    demandVi: 'Khảo sát cầu cảng, sửa chữa tàu biển dưới nước và thi công đường ống hoặc kết cấu ngầm theo gói thầu.',
    demandEn: 'Port infrastructure surveys, afloat ship repairs, and subcontracted underwater civil packages.',
    relatedServiceIds: ['lan-khao-sat-duoi-nuoc', 'kiem-tra-than-vo-tau', 'sua-chua-cong-trinh-cang', 'han-cat-kim-loai-duoi-nuoc'],
    featuredPortsOrZonesVi: ['Khu vực cảng biển Hải Phòng – Quảng Ninh', 'Hệ thống cảng sông và công trình thủy khu vực phía Bắc'],
    featuredPortsOrZonesEn: ['Hai Phong – Quang Ninh maritime corridor', 'Northern river ports & hydraulic assets'],
    image: MARITIME_IMAGES.shipHullPropeller,
    isSeoOrientation: true,
  },
  {
    id: 'cac-khu-vuc-cang-bien',
    slug: 'cac-khu-vuc-cang-bien',
    nameVi: 'Các khu vực cảng biển',
    nameEn: 'National Seaport Corridors',
    seoTitleVi: 'Dịch vụ lặn kiểm tra & bảo trì tại các khu vực cảng biển | Lặn Nam Dương',
    seoTitleEn: 'Seaport Underwater Inspection & Maintenance | Nam Duong Diving Services',
    metaDescVi:
      'Giải pháp lặn khảo sát cọc cầu cảng, bảo dưỡng phao và xích neo, lắp đặt anode và thanh thải vật cản trước bến tại các cảng biển.',
    metaDescEn:
      'Jetty pile inspections, buoy and mooring upkeep, anode installation, and berth debris clearance across maritime ports.',
    scopeNoteVi: 'Tổng hợp nhu cầu kỹ thuật đặc thù tại các cảng container, cảng hàng rời, cảng xăng dầu và khu neo đậu chuyển tải.',
    scopeNoteEn: 'Dedicated service framing for container terminals, bulk berths, liquid jetties, and transshipment anchorages.',
    demandVi: 'Giám sát ăn mòn kết cấu thép, kiểm tra độ sâu xói lở trước bến và bảo dưỡng thiết bị neo đậu.',
    demandEn: 'Steel corrosion monitoring, berth-front scour checks, and mooring hardware maintenance.',
    relatedServiceIds: ['khao-sat-ket-cau-cau-cang', 'kiem-tra-he-thong-coc', 'bao-duong-phao-va-xich-neo', 'sua-chua-cong-trinh-cang'],
    featuredPortsOrZonesVi: ['Cầu cảng tổng hợp & cảng container', 'Bến phao chuyển tải & khu neo đậu'],
    featuredPortsOrZonesEn: ['Container & bulk berths', 'Transshipment mooring buoys'],
    image: MARITIME_IMAGES.portHarbor,
    isSeoOrientation: true,
  },
  {
    id: 'cac-khu-vuc-ngoai-khoi',
    slug: 'cac-khu-vuc-ngoai-khoi',
    nameVi: 'Các khu vực ngoài khơi',
    nameEn: 'Offshore Zones',
    seoTitleVi: 'Dịch vụ hỗ trợ công trình dầu khí & điện gió ngoài khơi | Lặn Nam Dương',
    seoTitleEn: 'Offshore Oil, Gas & Wind Underwater Support | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng lặn khảo sát công trình ngoài khơi, kiểm tra đường ống dưới biển, bảo trì phao neo dầu khí và dự án điện gió.',
    metaDescEn:
      'Offshore structure surveys, subsea pipeline inspections, mooring upkeep, and wind-farm underwater support.',
    scopeNoteVi: 'Các dự án ngoài khơi được tiếp nhận khảo sát năng lực, đánh giá độ sâu và lập phương án phối hợp tàu dịch vụ theo từng gói thầu.',
    scopeNoteEn: 'Offshore scopes are evaluated individually for working depth, compliance requirements, and diving support vessel logistics.',
    demandVi: 'Kiểm tra đường ống dẫn biển, chân đế giàn khoan/trụ điện gió và bảo dưỡng hệ thống phao SPM.',
    demandEn: 'Subsea pipeline checks, offshore jacket/wind foundation surveys, and SPM buoy maintenance.',
    relatedServiceIds: ['khao-sat-cong-trinh-ngoai-khoi', 'kiem-tra-duong-ong-duoi-bien', 'ho-tro-bao-tri-cong-trinh-dau-khi', 'ho-tro-cong-trinh-dien-gio-ngoai-khoi'],
    featuredPortsOrZonesVi: ['Vùng thềm lục địa phía Nam', 'Các dự án điện gió ven bờ & ngoài khơi'],
    featuredPortsOrZonesEn: ['Southern offshore shelf', 'Nearshore & offshore wind zones'],
    image: MARITIME_IMAGES.offshoreEnergy,
    isSeoOrientation: true,
  },
];

export interface ServiceRegionLanding {
  serviceSlug: string;
  locationSlug: string;
  seoTitleVi: string;
  seoTitleEn: string;
  metaDescVi: string;
  metaDescEn: string;
}

// Curated Layer 4 SEO Service + Region pages (supports both service+region and group+region, no empty spam)
export const CURATED_SERVICE_REGION_PAGES: ServiceRegionLanding[] = [
  {
    serviceSlug: 'truc-vot-phuong-tien',
    locationSlug: 'vung-tau',
    seoTitleVi: 'Dịch vụ lặn trục vớt tàu thuyền tại Vũng Tàu | Lặn Nam Dương',
    seoTitleEn: 'Marine Vessel Salvage in Vung Tau | Nam Duong Diving Services',
    metaDescVi:
      'Tư vấn khảo sát và phương án trục vớt tàu thuyền, sà lan, thiết bị tại khu vực Vũng Tàu – Cái Mép. Liên hệ Hotline 0788424243 để trao đổi trực tiếp.',
    metaDescEn:
      'Pre-salvage survey and marine vessel recovery consultation for Vung Tau and Cai Mep waters.',
  },
  {
    serviceSlug: 'lan-cong-nghiep',
    locationSlug: 'dong-nai',
    seoTitleVi: 'Dịch vụ lặn công nghiệp tại Đồng Nai | Lặn Nam Dương',
    seoTitleEn: 'Industrial Diving Services in Dong Nai | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng dịch vụ lặn công nghiệp, khảo sát hố thu nước, kiểm tra trụ cầu và công trình dưới nước tại Đồng Nai. Tiếp nhận khảo sát qua 0788424243.',
    metaDescEn:
      'Industrial diving and submerged structure surveys for industrial parks and river terminals in Dong Nai.',
  },
  {
    serviceSlug: 'lan-khao-sat-duoi-nuoc',
    locationSlug: 'dong-nai',
    seoTitleVi: 'Lặn khảo sát công trình dưới nước tại Đồng Nai | Lặn Nam Dương',
    seoTitleEn: 'Underwater Survey Diving in Dong Nai | Nam Duong Diving Services',
    metaDescVi:
      'Lặn khảo sát mặt bằng đáy sông, cửa thu nước nhà máy và công trình thủy tại khu vực Đồng Nai.',
    metaDescEn:
      'Underwater riverbed, intake basin, and structural surveys in Dong Nai.',
  },
  {
    serviceSlug: 've-sinh-than-vo-tau',
    locationSlug: 'vung-tau',
    seoTitleVi: 'Dịch vụ vệ sinh thân vỏ tàu tại khu vực Vũng Tàu – Cái Mép | Lặn Nam Dương',
    seoTitleEn: 'Underwater Hull Cleaning in Vung Tau & Cai Mep | Nam Duong Diving Services',
    metaDescVi:
      'Tư vấn giải pháp lặn kiểm tra và vệ sinh thân vỏ tàu, đánh bóng chân vịt tại khu vực neo đậu Vũng Tàu – Cái Mép.',
    metaDescEn:
      'Underwater hull cleaning and propeller polishing consultation for vessels at Vung Tau and Cai Mep anchorages.',
  },
  {
    serviceSlug: 'khao-sat-ket-cau-cau-cang',
    locationSlug: 'tp-ho-chi-minh',
    seoTitleVi: 'Dịch vụ khảo sát cầu cảng & công trình thủy tại TP.HCM | Lặn Nam Dương',
    seoTitleEn: 'Port & Jetty Underwater Survey in Ho Chi Minh City | Nam Duong Diving Services',
    metaDescVi:
      'Khảo sát kết cấu cầu cảng, hệ thống cọc thép – bê tông và kiểm tra xói lở dưới nước tại khu vực TP. Hồ Chí Minh.',
    metaDescEn:
      'Submerged jetty, piling, and scour surveys for port terminals in Ho Chi Minh City.',
  },
  {
    serviceSlug: 'han-cat-kim-loai-duoi-nuoc',
    locationSlug: 'dong-nai',
    seoTitleVi: 'Dịch vụ hàn cắt kim loại dưới nước tại Đồng Nai | Lặn Nam Dương',
    seoTitleEn: 'Underwater Welding & Cutting in Dong Nai | Nam Duong Diving Services',
    metaDescVi:
      'Tư vấn phương án hàn cắt kim loại dưới nước, cắt cừ Larsen và xử lý cấu kiện thép ngầm cho công trình tại Đồng Nai.',
    metaDescEn:
      'Underwater wet welding and oxy-arc sheet-pile cutting services for river projects in Dong Nai.',
  },
  {
    serviceSlug: 'lan-kiem-tra-cong-trinh-ngam',
    locationSlug: 'tay-ninh',
    seoTitleVi: 'Lặn kiểm tra công trình thủy lợi & cửa van tại Tây Ninh | Lặn Nam Dương',
    seoTitleEn: 'Hydraulic & Sluice Gate Underwater Inspection in Tay Ninh | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng khảo sát cửa van thủy lợi, hồ chứa và kết cấu ngầm khu vực Tây Ninh.',
    metaDescEn:
      'Submerged inspection of irrigation gates, reservoirs, and culverts in Tay Ninh.',
  },
  {
    serviceSlug: 'truc-vot-phuong-tien',
    locationSlug: 'dong-bang-song-cuu-long',
    seoTitleVi: 'Dịch vụ lặn trục vớt sà lan & tàu thuyền tại Đồng bằng sông Cửu Long | Lặn Nam Dương',
    seoTitleEn: 'Barge & Vessel Salvage in Mekong Delta | Nam Duong Diving Services',
    metaDescVi:
      'Khảo sát hiện trạng và phương án trục vớt sà lan, tàu thủy nội địa trên hệ thống sông khu vực ĐBSCL.',
    metaDescEn:
      'Pre-salvage survey and recovery coordination for sunken barges and boats in the Mekong Delta.',
  },
  {
    serviceSlug: 'bao-duong-phao-va-xich-neo',
    locationSlug: 'duyen-hai-mien-trung',
    seoTitleVi: 'Bảo dưỡng phao tiêu và xích neo cảng biển tại Duyên hải miền Trung | Lặn Nam Dương',
    seoTitleEn: 'Buoy & Mooring Chain Maintenance in Central Coast | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng lặn kiểm tra xích neo, ma ní, bảo dưỡng phao báo hiệu và cầu cảng khu vực Duyên hải miền Trung.',
    metaDescEn:
      'Underwater mooring chain inspection and buoy maintenance along Central Vietnam seaports.',
  },
  {
    serviceSlug: 'kiem-tra-than-vo-tau',
    locationSlug: 'mien-bac',
    seoTitleVi: 'Khảo sát & kiểm tra thân vỏ tàu theo dự án tại Miền Bắc | Lặn Nam Dương',
    seoTitleEn: 'Project-Based Hull Survey Inquiry in Northern Vietnam | Nam Duong Diving Services',
    metaDescVi:
      'Tiếp nhận yêu cầu tư vấn lặn khảo sát tàu biển, cầu cảng và công trình ngầm theo dự án tại khu vực Miền Bắc.',
    metaDescEn:
      'Project-based underwater hull and port survey consultation for Northern Vietnam.',
  },
  {
    serviceSlug: 'ho-tro-cong-trinh-dien-gio-ngoai-khoi',
    locationSlug: 'cac-khu-vuc-ngoai-khoi',
    seoTitleVi: 'Hỗ trợ khảo sát công trình điện gió & dầu khí ngoài khơi | Lặn Nam Dương',
    seoTitleEn: 'Offshore Wind & Oil/Gas Underwater Support | Nam Duong Diving Services',
    metaDescVi:
      'Định hướng hỗ trợ lặn khảo sát chân đế điện gió, kiểm tra ống dẫn biển và bảo trì công trình ngoài khơi.',
    metaDescEn:
      'Underwater survey support for offshore wind foundations, subsea pipelines, and oil/gas assets.',
  },
];

export function getLocationBySlug(slug: string): ServiceLocation | undefined {
  return LOCATIONS.find((l) => l.slug === slug || l.id === slug);
}
