export type Language = 'vi' | 'en';

export const COMPANY_INFO = {
  legalName: 'CÔNG TY TNHH DỊCH VỤ THƯƠNG MẠI LẶN NAM DƯƠNG',
  legalNameEn: 'NAM DUONG DIVING SERVICES CO., LTD',
  brandName: 'LẶN NAM DƯƠNG',
  brandNameEn: 'NAM DUONG DIVING SERVICES',
  taxId: '3502594779',
  representative: 'DƯƠNG VĂN TIẾP',
  address: '682/1E đường 30/4, Phường Rạch Dừa, Thành phố Hồ Chí Minh, Việt Nam',
  addressEn: '682/1E 30/4 Street, Rach Dua Ward, Ho Chi Minh City, Vietnam',
  hotline: '0788424243',
  hotlineHref: 'tel:+84788424243',
  zaloUrl: 'https://zalo.me/0788424243',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=682%2F1E+%C4%91%C6%B0%E1%BB%9Dng+30%2F4%2C+Ph%C6%B0%E1%BB%9Dng+R%E1%BA%A1ch+D%E1%BB%ABa%2C+Th%C3%A0nh+ph%E1%BB%91+H%E1%BB%93+Ch%C3%AD+Minh',
  sloganVi: 'An toàn hàng hải · Chính xác dưới nước · Đồng hành từng công trình',
  sloganEn: 'Marine Safety · Underwater Precision · Reliable Field Execution',
  overviewVi:
    'CÔNG TY TNHH DỊCH VỤ THƯƠNG MẠI LẶN NAM DƯƠNG (NAM DUONG DIVING SERVICES) hoạt động trong lĩnh vực lặn công nghiệp, trục vớt tàu thuyền, khảo sát và thi công công trình dưới nước, sửa chữa tàu biển, dịch vụ cảng biển và hỗ trợ công trình dầu khí – năng lượng.',
  overviewEn:
    'NAM DUONG DIVING SERVICES CO., LTD operates in industrial diving, marine salvage, underwater survey and construction, vessel hull maintenance, port and harbor engineering, and offshore oil, gas & energy support.',
  directionVi:
    'Chúng tôi đặt trọng tâm vào quy trình khảo sát thực địa minh bạch, chuẩn bị phương án kỹ thuật phù hợp điều kiện thủy văn từng công trình và tuân thủ nghiêm ngặt an toàn lao động dưới nước.',
  directionEn:
    'We prioritize transparent site surveys, engineering plans tailored to local hydrographic conditions, and disciplined underwater operational safety.',
  fieldsVi: [
    'Lặn công nghiệp',
    'Lặn trục vớt tàu thuyền',
    'Khảo sát dưới nước',
    'Thi công công trình dưới nước',
    'Sửa chữa tàu thuyền',
    'Dịch vụ hàng hải',
    'Dịch vụ cảng biển',
    'Hỗ trợ công trình dầu khí và năng lượng',
  ],
  fieldsEn: [
    'Industrial diving',
    'Marine vessel salvage',
    'Underwater survey & inspection',
    'Underwater civil & steel construction',
    'Ship hull maintenance & repair',
    'Maritime technical services',
    'Port & harbor infrastructure services',
    'Offshore oil, gas & wind energy support',
  ],
} as const;

export const MARITIME_IMAGES = {
  industrialDiving: '/src/assets/images/hero_industrial_diving_1796268001874.jpg',
  underwaterWelding: '/src/assets/images/hero_underwater_welding_1796268002819.jpg',
  shipHullPropeller: '/src/assets/images/hero_ship_hull_propeller_1796268004320.jpg',
  marineSalvage: '/src/assets/images/hero_marine_salvage_1796268003188.jpg',
  portHarbor: '/src/assets/images/hero_port_harbor_piling_1796268003876.jpg',
  offshoreEnergy: '/src/assets/images/hero_offshore_energy_1796268005213.jpg',
  subseaPipeline: '/src/assets/images/service_subsea_pipeline_1796269094211.jpg',
  anodeCorrosion: '/src/assets/images/service_anode_corrosion_1796269095146.jpg',
  underwaterCctv: '/src/assets/images/service_underwater_cctv_1796269095033.jpg',
  propellerPolishing: '/src/assets/images/service_propeller_polishing_1796269095655.jpg',
  buoyMooring: '/src/assets/images/service_buoy_mooring_1796269095614.jpg',
  salvageLiftbags: '/src/assets/images/service_salvage_liftbags_1796269097065.jpg',
} as const;

export interface WorkflowStep {
  step: number;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
}

export const SERVICE_WORKFLOW: WorkflowStep[] = [
  {
    step: 1,
    titleVi: 'Tiếp nhận yêu cầu',
    titleEn: 'Receive Inquiry',
    descVi: 'Ghi nhận thông tin công trình, vị trí neo đậu hoặc tọa độ khu vực và hạng mục khách hàng quan tâm.',
    descEn: 'Log project details, vessel anchorage or site coordinates, and requested underwater scope.',
  },
  {
    step: 2,
    titleVi: 'Trao đổi và thu thập thông tin',
    titleEn: 'Technical Briefing',
    descVi: 'Rà soát bản vẽ kỹ thuật, độ sâu, dòng chảy, tầm nhìn nước và yêu cầu bàn giao nghiệm thu.',
    descEn: 'Review engineering drawings, water depth, current velocity, visibility, and handover deliverables.',
  },
  {
    step: 3,
    titleVi: 'Khảo sát hiện trạng',
    titleEn: 'On-Site Assessment',
    descVi: 'Đánh giá trực tiếp điều kiện tiếp cận, an toàn hàng hải và hiện trạng kết cấu trước khi lập phương án.',
    descEn: 'Conduct site access verification, marine safety review, and structural condition checks.',
  },
  {
    step: 4,
    titleVi: 'Đề xuất phương án và báo giá',
    titleEn: 'Method Statement & Quote',
    descVi: 'Lập biện pháp thi công dưới nước, danh mục thiết bị huy động và dự toán chi phí theo thực tế khảo sát.',
    descEn: 'Prepare underwater method statement, equipment mobilization list, and survey-based quotation.',
  },
  {
    step: 5,
    titleVi: 'Thống nhất kế hoạch và triển khai',
    titleEn: 'Schedule & Field Execution',
    descVi: 'Phối hợp cảng vụ, chủ tàu hoặc ban quản lý dự án để triển khai thi công theo kế hoạch đã duyệt.',
    descEn: 'Coordinate with port authorities, vessel masters, or project managers for approved field execution.',
  },
  {
    step: 6,
    titleVi: 'Kiểm tra, nghiệm thu và bàn giao',
    titleEn: 'Inspection & Handover',
    descVi: 'Cung cấp hình ảnh, video dưới nước (nếu áp dụng) và biên bản nghiệm thu hạng mục theo thỏa thuận.',
    descEn: 'Deliver underwater photo/video documentation (where applicable) and signed completion records.',
  },
];

export interface CoreValueItem {
  id: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
}

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'safety',
    titleVi: 'Ưu tiên an toàn',
    titleEn: 'Safety Priority',
    descVi: 'Tuân thủ quy trình kiểm tra thiết bị lặn, thông tin liên lạc mặt nước – thợ lặn và đánh giá rủi ro thủy văn trước mỗi ca làm việc.',
    descEn: 'Strict pre-dive equipment inspection, diver-to-surface communication checks, and hydrographic risk assessment prior to every shift.',
  },
  {
    id: 'tailored-solution',
    titleVi: 'Giải pháp phù hợp công trình',
    titleEn: 'Site-Specific Engineering',
    descVi: 'Không áp dụng máy móc một khuôn mẫu; mỗi hạng mục được khảo sát thực địa để chọn thiết bị và phương án thi công tương thích.',
    descEn: 'No one-size-fits-all templates; each job is assessed on site to match diving gear and execution methods to real marine conditions.',
  },
  {
    id: 'clear-process',
    titleVi: 'Quy trình làm việc rõ ràng',
    titleEn: 'Transparent Process',
    descVi: 'Phân tách rành mạch từng bước từ tiếp nhận thông tin, khảo sát hiện trạng, báo giá chi tiết đến kiểm tra nghiệm thu.',
    descEn: 'Clear separation from initial intake, field survey, itemized quotation, through final technical inspection and handover.',
  },
  {
    id: 'customer-support',
    titleVi: 'Tiếp nhận và hỗ trợ khách hàng',
    titleEn: 'Dedicated Client Support',
    descVi: 'Tư vấn trực tiếp qua Hotline và Zalo để chủ tàu, nhà thầu và ban quản lý cảng nắm rõ điều kiện chuẩn bị trước khi huy động.',
    descEn: 'Direct technical coordination via Hotline and Zalo so vessel owners, contractors, and port teams know exact pre-mobilization requirements.',
  },
];

export interface ClientSector {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  summaryVi: string;
  summaryEn: string;
  needsVi: string[];
  needsEn: string[];
  recommendedGroupIds: string[];
}

export const CLIENT_SECTORS: ClientSector[] = [
  {
    id: 'ship-owners',
    slug: 'chu-tau-va-doi-tau',
    nameVi: 'Chủ tàu và đội tàu',
    nameEn: 'Ship Owners & Fleet Operators',
    summaryVi: 'Hỗ trợ kiểm tra phần chìm thân vỏ, vệ sinh hà bám, đánh bóng chân vịt và xử lý sự cố kỹ thuật khi tàu neo đậu.',
    summaryEn: 'Underwater hull inspections, marine fouling removal, propeller polishing, and afloat technical repairs.',
    needsVi: ['Kiểm tra thân vỏ dưới mớn nước', 'Vệ sinh giảm lực cản thủy động', 'Đánh bóng chân vịt phục hồi hiệu suất'],
    needsEn: ['Submerged hull plate & sea chest inspection', 'Marine growth cleaning for drag reduction', 'Propeller blade polishing'],
    recommendedGroupIds: ['dich-vu-tau-bien', 'dich-vu-lan-cong-nghiep'],
  },
  {
    id: 'shipping-companies',
    slug: 'doanh-nghiep-van-tai-bien',
    nameVi: 'Doanh nghiệp vận tải biển',
    nameEn: 'Maritime Shipping Companies',
    summaryVi: 'Phối hợp khảo sát nhanh tại khu vực neo đậu giúp giảm thời gian tàu chờ lên ụ khô cho các hạng mục bảo dưỡng định kỳ.',
    summaryEn: 'In-water surveys and maintenance at anchorage to evaluate hull condition without immediate dry-docking.',
    needsVi: ['Ghi hình đáy tàu phục vụ đánh giá kỹ thuật', 'Kiểm tra bánh lái, chân vịt và van hút nước biển', 'Hỗ trợ xử lý vật cản cuốn chân vịt'],
    needsEn: ['Underwater hull video documentation', 'Rudder, propeller & sea chest checks', 'Fouled propeller rope/net clearing'],
    recommendedGroupIds: ['dich-vu-tau-bien', 'dich-vu-truc-vot'],
  },
  {
    id: 'ports-harbors',
    slug: 'cang-bien-va-ben-cang',
    nameVi: 'Cảng biển và bến cảng',
    nameEn: 'Ports & Marine Terminals',
    summaryVi: 'Khảo sát hệ thống cọc thép – cọc bê tông, dầm cầu cảng, bảo dưỡng phao báo hiệu và gia cố kết cấu ngập nước.',
    summaryEn: 'Jetty piling inspections, concrete pier surveys, navigation buoy & chain maintenance, and structural repair.',
    needsVi: ['Đánh giá ăn mòn cọc thép vùng triều và ngập nước', 'Kiểm tra bệ đệm va, xích neo và phao tiêu', 'Sửa chữa bê tông và lắp đặt anode bảo vệ'],
    needsEn: ['Splash-zone & submerged pile corrosion inspection', 'Fender, mooring chain & buoy upkeep', 'Concrete patching & anode installation'],
    recommendedGroupIds: ['dich-vu-cang-bien', 'thi-cong-cong-trinh-duoi-nuoc'],
  },
  {
    id: 'construction-contractors',
    slug: 'nha-thau-xay-dung',
    nameVi: 'Nhà thầu xây dựng',
    nameEn: 'Marine & Civil Contractors',
    summaryVi: 'Hỗ trợ đội thợ lặn công nghiệp cho các gói thầu cầu vượt sông, kè chắn sóng, cống ngầm và hạng mục thi công dưới nước.',
    summaryEn: 'Commercial diving teams supporting river bridges, seawalls, submerged culverts, and underwater civil packages.',
    needsVi: ['Lặn khảo sát mặt bằng đáy trước khi đóng cọc', 'Hàn cắt cừ thép Larsen và dầm thép ngầm', 'Quay phim kiểm tra nghiệm thu từng giai đoạn'],
    needsEn: ['Pre-piling seabed obstacle surveys', 'Underwater sheet-pile cutting & welding', 'Stage-by-stage video inspection'],
    recommendedGroupIds: ['thi-cong-cong-trinh-duoi-nuoc', 'dich-vu-lan-cong-nghiep'],
  },
  {
    id: 'factories-industrial-parks',
    slug: 'nha-may-va-khu-cong-nghiep',
    nameVi: 'Nhà máy và khu công nghiệp',
    nameEn: 'Factories & Industrial Zones',
    summaryVi: 'Kiểm tra, vệ sinh và bảo trì hố thu nước làm mát, trạm bơm ven sông, đường ống xả ngầm và cửa van thủy lợi.',
    summaryEn: 'Inspection and maintenance of cooling-water intakes, riverside pump stations, submerged outfalls, and sluice gates.',
    needsVi: ['Kiểm tra lưới chắn rác và cửa thu nước', 'Khảo sát đường ống cấp thoát nước ngầm', 'Xử lý bùn bồi lắng hoặc vật cản hố bơm'],
    needsEn: ['Intake screen & trash rack inspection', 'Submerged intake/outfall pipeline survey', 'Pump pit silt & debris clearance'],
    recommendedGroupIds: ['dich-vu-lan-cong-nghiep', 'thi-cong-cong-trinh-duoi-nuoc'],
  },
  {
    id: 'oil-gas',
    slug: 'doanh-nghiep-dau-khi',
    nameVi: 'Doanh nghiệp dầu khí',
    nameEn: 'Oil & Gas Operators',
    summaryVi: 'Phối hợp khảo sát tuyến ống ngầm, kết cấu chân đế công trình biển và lắp đặt hệ thống chống ăn mòn điện hóa.',
    summaryEn: 'Subsea pipeline visual inspection, offshore jacket member checks, and cathodic protection anode support.',
    needsVi: ['Khảo sát đường ống ngầm ven bờ và ngoài khơi', 'Kiểm tra mức độ tiêu hao anode hy sinh', 'Hỗ trợ bảo trì bến xuất nhập xăng dầu'],
    needsEn: ['Nearshore & offshore pipeline inspection', 'Sacrificial anode depletion checks', 'Marine oil terminal maintenance support'],
    recommendedGroupIds: ['dich-vu-dau-khi-va-nang-luong', 'thi-cong-cong-trinh-duoi-nuoc'],
  },
  {
    id: 'energy-companies',
    slug: 'doanh-nghiep-nang-luong',
    nameVi: 'Doanh nghiệp năng lượng',
    nameEn: 'Energy & Offshore Wind Companies',
    summaryVi: 'Hỗ trợ khảo sát móng trụ điện gió ven bờ/ngoài khơi, hành lang cáp ngầm và công trình dẫn nước nhà máy điện.',
    summaryEn: 'Survey support for offshore/nearshore wind foundations, subsea cable corridors, and power-plant water intakes.',
    needsVi: ['Kiểm tra xói lở quanh chân móng trụ', 'Khảo sát tuyến cáp ngầm và ống bảo vệ', 'Hỗ trợ bảo trì định kỳ hệ thống chống ăn mòn'],
    needsEn: ['Foundation scour inspection', 'Subsea cable & J-tube protection survey', 'Periodic corrosion protection checks'],
    recommendedGroupIds: ['dich-vu-dau-khi-va-nang-luong', 'dich-vu-lan-cong-nghiep'],
  },
  {
    id: 'hydraulic-submerged-works',
    slug: 'cong-trinh-thuy-loi-va-cong-trinh-ngam',
    nameVi: 'Công trình thủy lợi và công trình ngầm',
    nameEn: 'Hydraulic & Submerged Structures',
    summaryVi: 'Kiểm tra cửa van cống ngăn triều, đập dâng, hầm kỹ thuật ngập nước và xử lý rò rỉ hoặc vật cản dưới lòng sông.',
    summaryEn: 'Tidal gate, weir, submerged culvert inspection and underwater obstruction or seal troubleshooting.',
    needsVi: ['Kiểm tra khe phai, gioăng cao su cửa cống', 'Đánh giá sạt lở chân kè và sân tiêu năng', 'Trục vớt vật cản kẹt cửa van thủy lợi'],
    needsEn: ['Gate seal & groove underwater inspection', 'Revetment & apron scour assessment', 'Debris recovery blocking sluice gates'],
    recommendedGroupIds: ['dich-vu-lan-cong-nghiep', 'dich-vu-truc-vot'],
  },
];

export interface EquipmentCategory {
  id: string;
  nameVi: string;
  nameEn: string;
  descVi: string;
  descEn: string;
  itemsVi: string[];
  itemsEn: string[];
  image: string;
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'diving-gear',
    nameVi: 'Thiết bị lặn',
    nameEn: 'Commercial Diving Systems',
    descVi: 'Trang bị lặn cấp khí bề mặt và lặn bình khí phù hợp độ sâu và đặc thù công trình (huy động theo phạm vi khảo sát).',
    descEn: 'Surface-supplied and SCUBA diving configurations matched to working depth and project requirements.',
    itemsVi: [
      'Mũ lặn công nghiệp và mặt nạ toàn phần kèm liên lạc hữu tuyến',
      'Hệ thống dây rốn cấp khí bề mặt (Umbilical) và bảng điều khiển khí nén',
      'Máy nén khí lặn chuyên dụng và bình khí dự phòng khẩn cấp',
    ],
    itemsEn: [
      'Commercial diving helmets & full-face masks with hardwire comms',
      'Surface-supplied umbilicals and air control manifolds',
      'Dedicated breathing air compressors and bailout cylinders',
    ],
    image: MARITIME_IMAGES.industrialDiving,
  },
  {
    id: 'survey-equipment',
    nameVi: 'Thiết bị khảo sát dưới nước',
    nameEn: 'Underwater Survey Instruments',
    descVi: 'Thiết bị hỗ trợ đo đạc, kiểm tra độ dày vật liệu và đánh giá trạng thái kết cấu ngập nước.',
    descEn: 'Tools supporting dimensional measurement, thickness gauging, and submerged structural assessment.',
    itemsVi: [
      'Thiết bị đo chiều dày kim loại dưới nước phục vụ kiểm tra vỏ tàu và cọc thép',
      'Đầu đo điện thế bảo vệ catốt kiểm tra hiệu quả anode',
      'Thước đo chuyên dụng, búa kiểm tra và dụng cụ lấy mẫu bề mặt',
    ],
    itemsEn: [
      'Underwater ultrasonic thickness gauges for hull plates and steel piles',
      'Cathodic protection potential probes for anode verification',
      'Marine measurement scales, inspection hammers, and surface sampling tools',
    ],
    image: MARITIME_IMAGES.portHarbor,
  },
  {
    id: 'underwater-video',
    nameVi: 'Thiết bị quay phim dưới nước',
    nameEn: 'Underwater CCTV & Imaging',
    descVi: 'Hệ thống ghi hình truyền trực tiếp lên màn hình bề mặt giúp kỹ sư và khách hàng giám sát cùng thợ lặn.',
    descEn: 'Topside live-feed underwater camera systems allowing engineers and clients to observe alongside the diver.',
    itemsVi: [
      'Camera CCTV gắn mũ lặn truyền hình ảnh thời gian thực về trạm mặt nước',
      'Đèn chiếu sáng LED công suất cao chuyên dùng môi trường nước đục',
      'Thiết bị ghi hình độ phân giải cao lưu trữ hồ sơ nghiệm thu',
    ],
    itemsEn: [
      'Helmet-mounted CCTV cameras with real-time topside monitor feed',
      'High-lumen underwater LED lighting for low-visibility waters',
      'Digital video recorders for handover documentation',
    ],
    image: MARITIME_IMAGES.underwaterCctv,
  },
  {
    id: 'welding-cutting',
    nameVi: 'Thiết bị hỗ trợ hàn cắt',
    nameEn: 'Underwater Welding & Cutting',
    descVi: 'Tổ hợp máy hàn công suất lớn, kìm hàn/cắt cách điện dưới nước và bộ ngắt an toàn bề mặt.',
    descEn: 'High-capacity welding power sources, insulated underwater electrode holders/torches, and topside knife switches.',
    itemsVi: [
      'Kìm cắt nhiệt oxy-hồ quang (Thermic Lance / Broco-type) và que cắt chuyên dụng',
      'Kìm hàn ướt dưới nước và que hàn chống ẩm bọc bảo vệ',
      'Cầu dao ngắt điện an toàn trực tiếp theo hiệu lệnh thợ lặn',
    ],
    itemsEn: [
      'Oxy-arc underwater cutting torches and exothermic rods',
      'Insulated wet-welding holders and waterproofed electrodes',
      'Topside safety isolation knife switches controlled by dive tender',
    ],
    image: MARITIME_IMAGES.underwaterWelding,
  },
  {
    id: 'salvage-gear',
    nameVi: 'Thiết bị hỗ trợ trục vớt',
    nameEn: 'Marine Salvage & Rigging',
    descVi: 'Trang bị nâng hạ, phao nổi và bơm hút phục vụ giải phóng vật cản và trục vớt phương tiện theo phương án duyệt.',
    descEn: 'Lift bags, dewatering pumps, and heavy rigging arranged according to approved salvage engineering plans.',
    itemsVi: [
      'Túi khí nâng chuyên dụng nhiều tải trọng và van xả áp an toàn',
      'Máy bơm bùn cát, bơm hút nước công suất lớn làm nhẹ kết cấu chìm',
      'Cáp thép, ma ní chịu tải và hệ thống tời/cẩu phối hợp trên sà lan',
    ],
    itemsEn: [
      'Heavy-duty underwater lift bags with pressure relief valves',
      'High-flow submersible dewatering and airlift dredge pumps',
      'Certified wire slings, shackles, and barge winch/crane rigging',
    ],
    image: MARITIME_IMAGES.salvageLiftbags,
  },
  {
    id: 'safety-ppe',
    nameVi: 'Thiết bị bảo hộ và an toàn',
    nameEn: 'Diving Safety & Rescue Gear',
    descVi: 'Trang bị bảo hộ cá nhân, phao cứu sinh, bộ sơ cứu oxy và quy chuẩn liên lạc khẩn cấp trên hiện trường.',
    descEn: 'Personal protective dive wear, rescue lifebuoys, emergency oxygen kits, and site safety signaling equipment.',
    itemsVi: [
      'Đồ lặn neoprene chịu mài mòn, găng tay kỹ thuật và dây an toàn định vị',
      'Cờ hiệu lặn hàng hải (Cờ Alpha), phao phân luồng cảnh báo tàu thuyền',
      'Bộ sơ cứu y tế và bình oxy khẩn cấp tại trạm chỉ huy mặt nước',
    ],
    itemsEn: [
      'Heavy-duty neoprene suits, cut-resistant gloves, and diver harnesses',
      'International Code Flag Alpha and maritime work-zone marker buoys',
      'On-site first aid kit and emergency medical oxygen unit',
    ],
    image: MARITIME_IMAGES.offshoreEnergy,
  },
];
