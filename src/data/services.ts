import { MARITIME_IMAGES } from './company';

export interface ServiceDetail {
  id: string;
  groupId: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  seoTitleVi: string;
  seoTitleEn: string;
  metaDescVi: string;
  metaDescEn: string;
  shortDescVi: string;
  shortDescEn: string;
  overviewVi: string;
  overviewEn: string;
  casesVi: string[];
  casesEn: string[];
  scopeVi: string[];
  scopeEn: string[];
  processVi: string[];
  processEn: string[];
  pricingFactorsVi: string[];
  pricingFactorsEn: string[];
  surveyReqVi: string[];
  surveyReqEn: string[];
  tagsVi: string[];
  tagsEn: string[];
  image: string;
}

export interface ServiceGroup {
  id: string;
  order: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  seoTitleVi: string;
  seoTitleEn: string;
  metaDescVi: string;
  metaDescEn: string;
  shortDescVi: string;
  shortDescEn: string;
  image: string;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'lan-cong-nghiep',
    order: '01',
    slug: 'lan-cong-nghiep',
    nameVi: 'Dịch vụ lặn công nghiệp',
    nameEn: 'Industrial Diving Services',
    seoTitleVi: 'Dịch vụ lặn công nghiệp chuyên nghiệp | Lặn Nam Dương',
    seoTitleEn: 'Industrial Diving Services | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn công nghiệp của Lặn Nam Dương: lặn khảo sát dưới nước, kiểm tra công trình ngầm, lặn thi công và quay phim chụp ảnh dưới nước.',
    metaDescEn:
      'Industrial diving services by Nam Duong Diving Services: underwater survey, submerged structure inspection, construction diving, and underwater CCTV.',
    shortDescVi:
      'Cung cấp đội thợ lặn công nghiệp thực hiện khảo sát hiện trạng, kiểm tra kết cấu ngầm, hỗ trợ thi công và ghi hình kỹ thuật dưới nước.',
    shortDescEn:
      'Commercial diving teams for underwater surveys, submerged structure inspections, field construction support, and technical underwater imaging.',
    image: MARITIME_IMAGES.industrialDiving,
  },
  {
    id: 'thi-cong-cong-trinh-duoi-nuoc',
    order: '02',
    slug: 'thi-cong-cong-trinh-duoi-nuoc',
    nameVi: 'Thi công công trình dưới nước',
    nameEn: 'Underwater Construction Services',
    seoTitleVi: 'Thi công công trình dưới nước – Hàn cắt, đường ống | Lặn Nam Dương',
    seoTitleEn: 'Underwater Construction Services | Nam Duong Diving Services',
    metaDescVi:
      'Giải pháp thi công công trình dưới nước: hàn cắt kim loại dưới nước, lắp đặt anode chống ăn mòn, thi công đường ống ngầm và sửa chữa kết cấu.',
    metaDescEn:
      'Underwater construction solutions: wet welding & oxy-arc cutting, sacrificial anode installation, submerged pipelines, and structural repairs.',
    shortDescVi:
      'Triển khai các hạng mục kỹ thuật dưới nước gồm hàn cắt kim loại, gắn anode hy sinh, lắp đặt đường ống ngầm và gia cố kết cấu.',
    shortDescEn:
      'Execution of underwater welding and cutting, cathodic anode installation, submerged pipeline installation, and structural repair.',
    image: MARITIME_IMAGES.underwaterWelding,
  },
  {
    id: 'dich-vu-tau-bien',
    order: '03',
    slug: 'dich-vu-tau-bien',
    nameVi: 'Dịch vụ tàu biển',
    nameEn: 'Ship Maintenance & Underwater Services',
    seoTitleVi: 'Dịch vụ tàu biển dưới nước – Kiểm tra, vệ sinh, đánh bóng chân vịt | Lặn Nam Dương',
    seoTitleEn: 'Ship Maintenance & Underwater Services | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn kiểm tra thân vỏ tàu, vệ sinh hà bám thân tàu, đánh bóng chân vịt và sửa chữa tàu dưới nước khi tàu đang neo đậu.',
    metaDescEn:
      'In-water ship hull inspection, marine fouling cleaning, propeller polishing, and afloat underwater vessel repairs.',
    shortDescVi:
      'Hỗ trợ chủ tàu kiểm tra phần chìm thân vỏ, làm sạch sinh vật bám, đánh bóng chân vịt và xử lý các hạng mục sửa chữa dưới mớn nước.',
    shortDescEn:
      'Supporting shipowners with submerged hull inspections, marine growth removal, propeller polishing, and afloat underwater repairs.',
    image: MARITIME_IMAGES.shipHullPropeller,
  },
  {
    id: 'dich-vu-truc-vot',
    order: '04',
    slug: 'dich-vu-truc-vot',
    nameVi: 'Dịch vụ trục vớt',
    nameEn: 'Marine Salvage Services',
    seoTitleVi: 'Dịch vụ lặn trục vớt tàu thuyền, thiết bị & vật cản | Lặn Nam Dương',
    seoTitleEn: 'Marine Salvage Services | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ trục vớt phương tiện thủy, trục vớt thiết bị dưới nước, giải phóng vật cản luồng lạch và khảo sát hiện trạng phục vụ trục vớt.',
    metaDescEn:
      'Marine salvage of sunken vessels, recovery of submerged equipment, underwater obstacle removal, and pre-salvage hydrographic surveys.',
    shortDescVi:
      'Khảo sát hiện trạng và tổ chức phương án trục vớt tàu thuyền chìm, thu hồi thiết bị rơi xuống nước và thanh thải vật cản luồng hàng hải.',
    shortDescEn:
      'Condition surveys and salvage execution for sunken craft, submerged equipment recovery, and navigation channel obstacle clearance.',
    image: MARITIME_IMAGES.marineSalvage,
  },
  {
    id: 'dich-vu-cang-bien',
    order: '05',
    slug: 'dich-vu-cang-bien',
    nameVi: 'Dịch vụ cảng biển',
    nameEn: 'Port & Harbor Services',
    seoTitleVi: 'Dịch vụ cảng biển – Khảo sát cầu cảng, cọc & phao neo | Lặn Nam Dương',
    seoTitleEn: 'Port & Harbor Underwater Services | Nam Duong Diving Services',
    metaDescVi:
      'Khảo sát kết cấu cầu cảng, kiểm tra hệ thống cọc thép – bê tông, bảo dưỡng phao tiêu và xích neo, sửa chữa công trình cảng dưới nước.',
    metaDescEn:
      'Jetty structure survey, steel and concrete pile inspection, buoy and mooring chain maintenance, and port infrastructure repair.',
    shortDescVi:
      'Kiểm tra tình trạng kết cấu cầu cảng, hệ thống cọc móng, bảo trì phao neo – xích neo và sửa chữa các hạng mục hạ tầng cảng ngập nước.',
    shortDescEn:
      'Inspection of pier structures, pile foundations, mooring buoys and chains, and underwater maintenance of port infrastructure.',
    image: MARITIME_IMAGES.portHarbor,
  },
  {
    id: 'dich-vu-dau-khi-va-nang-luong',
    order: '06',
    slug: 'dich-vu-dau-khi-va-nang-luong',
    nameVi: 'Dịch vụ dầu khí và năng lượng',
    nameEn: 'Offshore Oil, Gas & Energy Services',
    seoTitleVi: 'Dịch vụ hỗ trợ công trình dầu khí và năng lượng ngoài khơi | Lặn Nam Dương',
    seoTitleEn: 'Offshore Oil, Gas & Energy Services | Nam Duong Diving Services',
    metaDescVi:
      'Khảo sát công trình ngoài khơi, kiểm tra đường ống dưới biển, hỗ trợ bảo trì công trình dầu khí và hỗ trợ công trình điện gió ngoài khơi.',
    metaDescEn:
      'Offshore structure surveys, subsea pipeline inspections, oil & gas maintenance support, and offshore wind farm underwater services.',
    shortDescVi:
      'Hỗ trợ lặn khảo sát kết cấu ngoài khơi, kiểm tra đường ống dẫn biển, bảo trì công trình dầu khí và hạng mục dưới nước của dự án điện gió.',
    shortDescEn:
      'Offshore inspection diving, subsea pipeline checks, oil & gas facility maintenance support, and offshore wind underwater operations.',
    image: MARITIME_IMAGES.offshoreEnergy,
  },
];

export const SERVICES: ServiceDetail[] = [
  // GROUP 01: DỊCH VỤ LẶN CÔNG NGHIỆP (4)
  {
    id: 'lan-khao-sat-duoi-nuoc',
    groupId: 'lan-cong-nghiep',
    slug: 'lan-khao-sat-duoi-nuoc',
    nameVi: 'Lặn khảo sát dưới nước',
    nameEn: 'Underwater Survey Diving',
    seoTitleVi: 'Lặn khảo sát dưới nước – Đánh giá hiện trạng công trình | Lặn Nam Dương',
    seoTitleEn: 'Underwater Survey Diving | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn khảo sát dưới nước đánh giá địa hình đáy, vật cản, độ sâu và hiện trạng kết cấu trước khi thi công hoặc nghiệm thu.',
    metaDescEn:
      'Commercial underwater survey diving for seabed condition, obstacle detection, depth verification, and pre-construction assessment.',
    shortDescVi: 'Đánh giá trực quan địa hình đáy, vật cản và trạng thái công trình ngập nước phục vụ lập biện pháp thi công.',
    shortDescEn: 'Direct visual and tactile assessment of seabed conditions, obstructions, and submerged structures for engineering planning.',
    overviewVi:
      'Lặn khảo sát dưới nước giúp chủ đầu tư và đơn vị tư vấn nắm bắt chính xác tình trạng thực tế bên dưới mặt nước mà các thiết bị đo bề mặt khó xác định chi tiết, như mức độ xói lở, vật cản kim loại hoặc tình trạng nền móng.',
    overviewEn:
      'Underwater survey diving provides project owners and engineers with verified submerged condition data—such as scour depth, debris, or foundation state—that surface-only sensors cannot fully inspect.',
    casesVi: [
      'Khảo sát mặt bằng đáy sông, đáy biển trước khi đóng cọc hoặc hạ đặt kết cấu.',
      'Kiểm tra phát hiện vật cản gây mất an toàn tại khu vực bến thủy và cửa xả.',
      'Đánh giá hiện trạng công trình sau mưa bão hoặc sự cố va chạm hàng hải.',
    ],
    casesEn: [
      'Pre-construction seabed survey prior to piling or caisson placement.',
      'Locating submerged obstacles at berths, intakes, or navigation channels.',
      'Post-storm or post-allision structural condition assessments.',
    ],
    scopeVi: [
      'Khảo sát trực quan kết hợp đo đạc kích thước khuyết tật, độ sâu cục bộ.',
      'Ghi hình CCTV truyền trực tiếp hoặc lưu trữ video làm tài liệu đối chiếu.',
      'Lập báo cáo hiện trạng bằng văn bản kèm ảnh chụp/sơ đồ vị trí khảo sát.',
    ],
    scopeEn: [
      'Visual and manual measurement of localized scour, cracks, or obstructions.',
      'Live topside CCTV monitoring and digital recording for technical review.',
      'Written condition report accompanied by annotated location sketches and media.',
    ],
    processVi: [
      'Thu thập tọa độ, bản vẽ mặt bằng và thông số thủy triều khu vực.',
      'Bố trí trạm lặn, phân luồng an toàn và kiểm tra thiết bị liên lạc.',
      'Thợ lặn tiếp cận theo tuyến lưới đã chia và ghi nhận thông số.',
      'Tổng hợp video, hình ảnh và bàn giao biên bản khảo sát cho khách hàng.',
    ],
    processEn: [
      'Collect site coordinates, layout drawings, and tidal window data.',
      'Establish dive control station, safety perimeter, and communication checks.',
      'Execute grid-line underwater survey and log field measurements.',
      'Compile recorded media and deliver signed survey report.',
    ],
    pricingFactorsVi: [
      'Độ sâu làm việc, tốc độ dòng chảy và tầm nhìn dưới nước.',
      'Diện tích vùng khảo sát và số ngày huy động nhân sự – tàu hỗ trợ.',
      'Yêu cầu thiết bị đo đạc chuyên dùng hoặc báo cáo song ngữ.',
    ],
    pricingFactorsEn: [
      'Working water depth, current velocity, and underwater visibility.',
      'Survey area footprint and mobilization duration for crew and support boat.',
      'Specialized gauging equipment or bilingual reporting requirements.',
    ],
    surveyReqVi: [
      'Vị trí địa lý cụ thể, bản vẽ khu vực (nếu có) và khung thời gian dự kiến.',
      'Thông tin về lưu thông tàu thuyền hoặc chế độ vận hành cửa xả tại hiện trường.',
    ],
    surveyReqEn: [
      'Exact site location, layout plans (if available), and target window.',
      'Vessel traffic schedule or pump/gate operation status at the site.',
    ],
    tagsVi: ['Lặn khảo sát dưới nước', 'Thuê thợ lặn khảo sát', 'Khảo sát công trình trước thi công'],
    tagsEn: ['Underwater survey diving', 'Commercial dive inspection'],
    image: MARITIME_IMAGES.industrialDiving,
  },
  {
    id: 'lan-kiem-tra-cong-trinh-ngam',
    groupId: 'lan-cong-nghiep',
    slug: 'lan-kiem-tra-cong-trinh-ngam',
    nameVi: 'Lặn kiểm tra công trình ngầm',
    nameEn: 'Submerged Structure Inspection',
    seoTitleVi: 'Lặn kiểm tra công trình ngầm – Đánh giá kỹ thuật định kỳ | Lặn Nam Dương',
    seoTitleEn: 'Submerged Structure Inspection | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn kiểm tra công trình ngầm: móng cầu, cống ngầm, kè chắn sóng, hố thu nước và kết cấu thép – bê tông dưới nước.',
    metaDescEn:
      'Periodic underwater inspection for bridge piers, culverts, seawalls, water intakes, and submerged steel or concrete assets.',
    shortDescVi: 'Kiểm tra định kỳ tình trạng nứt vỡ bê tông, ăn mòn thép, khe hở khớp nối và mức độ bồi lắng tại công trình ngầm.',
    shortDescEn: 'Routine inspection of concrete spalling, steel corrosion, joint integrity, and siltation on submerged structures.',
    overviewVi:
      'Các công trình ngầm như trụ cầu, kè bảo vệ bờ, hầm thu nước và cửa van thủy lợi chịu tác động liên tục của dòng chảy và ăn mòn nước mặn/lợ. Việc kiểm tra định kỳ bằng thợ lặn giúp phát hiện sớm dấu hiệu xuống cấp để lên kế hoạch bảo trì kịp thời.',
    overviewEn:
      'Submerged infrastructure such as bridge footings, revetments, water intakes, and sluice gates face continuous hydraulic wear and marine corrosion. Regular diver inspections identify early deterioration before costly structural failures occur.',
    casesVi: [
      'Kiểm tra định kỳ trụ cầu vượt sông, kè chắn sóng và bến thủy nội địa.',
      'Kiểm tra hố thu nước làm mát, lưới chắn rác của nhà máy điện hoặc khu công nghiệp.',
      'Đánh giá độ kín khít của cửa van, khe phai và tuyến cống ngầm.',
    ],
    casesEn: [
      'Routine checks of bridge piers, seawalls, and inland waterway terminals.',
      'Inspection of cooling-water intake basins and trash racks for power/industrial plants.',
      'Seal integrity verification for sluice gates and submerged culverts.',
    ],
    scopeVi: [
      'Làm sạch cục bộ lớp hàu hà tại điểm đo để lộ bề mặt vật liệu gốc.',
      'Kiểm tra vết nứt, hở cốt thép, bong tróc bê tông hoặc rỉ sét mối nối.',
      'Đo độ sâu xói lở quanh chân móng và ghi hình chi tiết từng vị trí.',
    ],
    scopeEn: [
      'Localized marine growth cleaning at inspection test points.',
      'Assessment of concrete cracking, rebar exposure, and steel joint corrosion.',
      'Footing scour depth measurement and close-up video recording.',
    ],
    processVi: [
      'Tiếp nhận hồ sơ hoàn công hoặc bản vẽ kết cấu cần kiểm tra.',
      'Đánh dấu thứ tự trụ/khoang kiểm tra từ mặt nước xuống đáy.',
      'Thợ lặn kiểm tra và mô tả trực tiếp qua bộ đàm cho kỹ sư ghi nhận.',
      'Bàn giao hồ sơ ảnh, video và bảng tổng hợp tình trạng từng hạng mục.',
    ],
    processEn: [
      'Review as-built structural drawings and inspection checklist.',
      'Number and index piers, bays, or segments from waterline to mudline.',
      'Conduct diver inspection with live topside engineer logging.',
      'Deliver photo/video archive and itemized condition matrix.',
    ],
    pricingFactorsVi: [
      'Số lượng trụ, chiều dài tuyến kè hoặc số khoang công trình ngầm.',
      'Độ dày lớp sinh vật bám cần vệ sinh trước khi đo kiểm.',
      'Yêu cầu thiết bị đo siêu âm hoặc kiểm tra không phá hủy đi kèm.',
    ],
    pricingFactorsEn: [
      'Number of piers, wall length, or intake bays to inspect.',
      'Thickness of marine fouling requiring pre-cleaning.',
      'Need for ultrasonic thickness gauging or specialized NDT checks.',
    ],
    surveyReqVi: [
      'Bản vẽ kết cấu phần ngầm và lịch sử bảo trì gần nhất (nếu có).',
      'Thông báo quy trình cô lập bơm hút hoặc cửa van để đảm bảo an toàn lặn.',
    ],
    surveyReqEn: [
      'Submerged structural drawings and prior maintenance records (if any).',
      'Lock-out/tag-out confirmation for nearby pumps, intakes, or gates.',
    ],
    tagsVi: ['Kiểm tra công trình ngầm', 'Lặn kiểm tra trụ cầu', 'Kiểm tra cửa thu nước'],
    tagsEn: ['Submerged structure inspection', 'Bridge pier diving inspection'],
    image: MARITIME_IMAGES.underwaterCctv,
  },
  {
    id: 'lan-thi-cong-cong-trinh',
    groupId: 'lan-cong-nghiep',
    slug: 'lan-thi-cong-cong-trinh',
    nameVi: 'Lặn thi công công trình',
    nameEn: 'Underwater Construction Support Diving',
    seoTitleVi: 'Lặn thi công công trình dưới nước – Phối hợp nhà thầu | Lặn Nam Dương',
    seoTitleEn: 'Underwater Construction Support Diving | Nam Duong Diving Services',
    metaDescVi:
      'Cung cấp đội thợ lặn thi công công trình dưới nước: lắp ghép ván khuôn, đặt bao tải cát/đá hộc, căn chỉnh cấu kiện và hỗ trợ đổ bê tông dưới nước.',
    metaDescEn:
      'Commercial construction divers for underwater formwork assembly, riprap/sandbag placement, precast alignment, and tremie concrete support.',
    shortDescVi: 'Phối hợp cùng nhà thầu thực hiện lắp dựng ván khuôn ngập nước, căn chỉnh cấu kiện đúc sẵn và gia cố nền móng dưới nước.',
    shortDescEn: 'Supporting marine contractors with submerged formwork installation, precast alignment, and underwater foundation works.',
    overviewVi:
      'Trong thi công hạ tầng thủy lợi, cầu cảng và công trình ven sông biển, nhiều công đoạn bắt buộc phải thao tác trực tiếp dưới mực nước để định vị chính xác cấu kiện, lắp gioăng kín nước hoặc xử lý nền đá hộc trước khi nghiệm thu.',
    overviewEn:
      'Marine civil projects routinely require skilled divers below the waterline to guide precast elements, bolt submerged bracing, fit gaskets, and level rock mattresses prior to final sign-off.',
    casesVi: [
      'Lắp ghép, tháo dỡ ván khuôn và neo giằng kết cấu bê tông ngập nước.',
      'Căn chỉnh vị trí ống cống, dầm giằng, rọ đá hoặc thảm bảo vệ đáy.',
      'Hỗ trợ kiểm soát ống đổ bê tông dưới nước (Tremie) và chèn vữa chống xói.',
    ],
    casesEn: [
      'Installation and stripping of underwater formwork and steel bracing.',
      'Positioning precast culverts, concrete mattresses, and gabion baskets.',
      'Assisting tremie concrete placement and underwater grout bag sealing.',
    ],
    scopeVi: [
      'Triển khai nhân lực lặn thi công theo tiến độ gói thầu của tổng thầu.',
      'Thực hiện các thao tác cơ khí dưới nước: bắt bu lông, siết cáp, lắp đệm.',
      'Kiểm tra độ khít và xác nhận vị trí cấu kiện trước khi nâng cẩu rời móc.',
    ],
    scopeEn: [
      'Supplying commercial construction dive crews aligned with contractor milestones.',
      'Submerged mechanical tasks: bolting, rigging hook-up, and seal placement.',
      'Verifying alignment tolerances before crane release.',
    ],
    processVi: [
      'Họp kỹ thuật với chỉ huy trưởng công trường để thống nhất biện pháp.',
      'Kiểm tra cấu kiện trên bờ và chuẩn bị dụng cụ thao tác dưới nước.',
      'Phối hợp nhịp nhàng giữa thợ lặn, thợ vận hành cẩu và kỹ sư trắc đạc.',
      'Nghiệm thu từng bước thi công ngay dưới nước bằng hình ảnh/video.',
    ],
    processEn: [
      'Pre-job engineering alignment with site superintendent.',
      'Topside inspection of precast parts and underwater tooling prep.',
      'Coordinated execution between diver, crane operator, and surveyor.',
      'Step-by-step underwater verification via live camera feed.',
    ],
    pricingFactorsVi: [
      'Khối lượng cấu kiện, độ phức tạp kỹ thuật và thời gian thi công dự kiến.',
      'Yêu cầu làm việc theo ca thủy triều hoặc vùng nước chảy xiết.',
      'Trang thiết bị cơ khí thủy lực dưới nước cần huy động kèm theo.',
    ],
    pricingFactorsEn: [
      'Component volume, technical complexity, and projected shift count.',
      'Tidal-window scheduling or high-current working constraints.',
      'Hydraulic underwater hand tools and support barge requirements.',
    ],
    surveyReqVi: [
      'Biện pháp thi công tổng thể của nhà thầu và bản vẽ chi tiết cấu kiện.',
      'Thông tin về thiết bị nâng hạ sẵn có tại công trường.',
    ],
    surveyReqEn: [
      'Contractor overall method statement and component shop drawings.',
      'Details of cranes or barges already mobilized on site.',
    ],
    tagsVi: ['Lặn thi công công trình', 'Thợ lặn công trình thủy lợi', 'Thi công ngầm'],
    tagsEn: ['Construction diving', 'Underwater civil support'],
    image: MARITIME_IMAGES.underwaterWelding,
  },
  {
    id: 'quay-phim-chup-anh-duoi-nuoc',
    groupId: 'lan-cong-nghiep',
    slug: 'quay-phim-chup-anh-duoi-nuoc',
    nameVi: 'Quay phim, chụp ảnh dưới nước',
    nameEn: 'Underwater Video & Photography',
    seoTitleVi: 'Quay phim, chụp ảnh kỹ thuật dưới nước | Lặn Nam Dương',
    seoTitleEn: 'Underwater Technical Video & Photography | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ quay phim CCTV và chụp ảnh kỹ thuật dưới nước phục vụ kiểm tra thân tàu, cầu cảng, hồ sơ bảo hiểm và nghiệm thu công trình.',
    metaDescEn:
      'Underwater CCTV filming and high-resolution technical photography for hull checks, jetty audits, insurance claims, and project handovers.',
    shortDescVi: 'Ghi nhận hình ảnh sắc nét kết hợp truyền trực tiếp lên màn hình bề mặt phục vụ giám sát, báo cáo kỹ thuật và nghiệm thu.',
    shortDescEn: 'High-clarity underwater footage with topside live-monitoring for engineering evaluation, claims, and project acceptance.',
    overviewVi:
      'Dữ liệu hình ảnh khách quan là cơ sở quan trọng giúp chủ tàu, đơn vị bảo hiểm và tư vấn giám sát đánh giá đúng tình trạng kết cấu dưới nước mà không cần phải đưa tàu lên ụ hoặc rút cạn khu vực thi công.',
    overviewEn:
      'Objective underwater video and photography allow vessel owners, marine surveyors, and supervisors to verify submerged conditions accurately without dry-docking or dewatering.',
    casesVi: [
      'Ghi hình thân vỏ tàu, chân vịt, bánh lái phục vụ kiểm tra kỹ thuật.',
      'Quay phim nghiệm thu hoàn thành hạng mục thi công ngầm, cầu cảng.',
      'Ghi nhận hiện trạng hư hỏng do va chạm phục vụ hồ sơ giám định.',
    ],
    casesEn: [
      'Hull, propeller, and rudder video records for technical evaluations.',
      'Completion video documentation for submerged civil and port works.',
      'Damage documentation supporting marine survey or insurance files.',
    ],
    scopeVi: [
      'Truyền hình ảnh trực tiếp lên màn hình mặt nước để đại diện khách hàng theo dõi.',
      'Ghi chú giọng nói mô tả vị trí và kích thước ngay trên băng hình.',
      'Bàn giao tệp video nguyên bản kèm bộ ảnh trích xuất rõ nét.',
    ],
    scopeEn: [
      'Live topside display allowing client representatives to direct inspection points.',
      'Audio narration logging frame locations and observations onto video.',
      'Delivery of raw video files and selected high-resolution still frames.',
    ],
    processVi: [
      'Xác định danh sách vị trí cần quay chụp và góc độ yêu cầu.',
      'Kiểm tra độ trong của nước và chọn hệ thống đèn LED phù hợp.',
      'Tiến hành quay theo tuyến cố định (tránh bỏ sót điểm kiểm tra).',
      'Sao lưu dữ liệu tại chỗ và bàn giao ngay sau ca lặn.',
    ],
    processEn: [
      'Confirm shot list and required structural reference points.',
      'Assess water clarity and configure high-intensity underwater lighting.',
      'Capture systematic sweeps to ensure full visual coverage.',
      'Back up media on site and hand over upon dive completion.',
    ],
    pricingFactorsVi: [
      'Độ đục của nước (ảnh hưởng tốc độ di chuyển và thiết bị chiếu sáng).',
      'Tổng thời lượng ghi hình và số lượng điểm cần chụp chi tiết.',
      'Yêu cầu truyền phát trực tiếp nhiều màn hình hoặc biên tập phụ đề.',
    ],
    pricingFactorsEn: [
      'Water turbidity affecting light setup and inspection speed.',
      'Total recording duration and number of close-up checkpoints.',
      'Multi-monitor topside feed or post-dive annotation requirements.',
    ],
    surveyReqVi: [
      'Khu vực thực hiện, thời điểm nước lặng/ít đục nếu có thể chọn thủy triều.',
      'Danh mục các điểm bắt buộc xuất hiện trong video nghiệm thu.',
    ],
    surveyReqEn: [
      'Work site and slack-tide timing preference for optimal clarity.',
      'Mandatory checklist of structural items to appear in the footage.',
    ],
    tagsVi: ['Quay phim dưới nước', 'Chụp ảnh dưới nước', 'Camera CCTV dưới nước'],
    tagsEn: ['Underwater CCTV', 'Subsea video inspection'],
    image: MARITIME_IMAGES.underwaterCctv,
  },

  // GROUP 02: THI CÔNG CÔNG TRÌNH DƯỚI NƯỚC (4)
  {
    id: 'han-cat-kim-loai-duoi-nuoc',
    groupId: 'thi-cong-cong-trinh-duoi-nuoc',
    slug: 'han-cat-kim-loai-duoi-nuoc',
    nameVi: 'Hàn cắt kim loại dưới nước',
    nameEn: 'Underwater Welding & Cutting',
    seoTitleVi: 'Hàn cắt kim loại dưới nước – Kỹ thuật hàng hải | Lặn Nam Dương',
    seoTitleEn: 'Underwater Welding & Cutting | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ hàn ướt dưới nước và cắt nhiệt kim loại dưới nước cho cọc thép, cừ Larsen, thân vỏ tàu và kết cấu công trình thủy.',
    metaDescEn:
      'Wet underwater welding and oxy-arc metal cutting for steel piles, sheet piling, vessel hulls, and submerged marine structures.',
    shortDescVi: 'Thực hiện cắt phá dỡ cọc thép, cừ Larsen, cấu kiện hư hỏng và hàn đắp gia cố kết cấu kim loại ngay trong môi trường nước.',
    shortDescEn: 'Oxy-arc cutting of steel piles, sheet piles, and damaged steelwork, plus wet welding for submerged structural reinforcement.',
    overviewVi:
      'Hàn cắt kim loại dưới nước là nghiệp vụ đòi hỏi tay nghề cao, kiểm soát nghiêm ngặt an toàn điện và hiểu biết về độ dày vật liệu. Nam Dương triển khai phương pháp cắt nhiệt oxy-hồ quang và hàn ướt chuyên dụng tùy theo yêu cầu kỹ thuật của từng kết cấu.',
    overviewEn:
      'Underwater welding and cutting require strict electrical isolation procedures and experienced commercial diver-welders. We execute oxy-arc exothermic cutting and wet stick welding matched to the metallurgical needs of each job.',
    casesVi: [
      'Cắt bỏ cừ thép Larsen, cọc ống thép hoặc kết cấu thép chìm cản trở luồng.',
      'Hàn vá tạm hoặc hàn đắp gia cường bản mã thép trên vỏ tàu, cầu cảng.',
      'Cắt tháo bu lông gỉ sét hoặc các thanh giằng thép bị cong vênh do va chạm.',
    ],
    casesEn: [
      'Removing submerged Larsen sheet piles, pipe piles, or steel obstructions.',
      'Wet welding doubler plates or gussets on hulls and steel jetty members.',
      'Cutting seized marine bolts or collision-damaged steel bracing.',
    ],
    scopeVi: [
      'Làm sạch bề mặt thép vùng hàn/cắt khỏi hàu hà, sơn phủ và rỉ sét.',
      'Thực hiện cắt nhiệt hoặc hàn ướt với cầu dao cách ly an toàn trên mặt nước.',
      'Kiểm tra ngoại quan mối hàn hoặc vết cắt sau khi hoàn tất.',
    ],
    scopeEn: [
      'Pre-cleaning steel surfaces of fouling, coatings, and heavy scale.',
      'Executing oxy-arc cutting or wet welding with topside safety isolation.',
      'Post-work visual inspection of cut line or weld bead integrity.',
    ],
    processVi: [
      'Khảo sát độ dày thép, không gian thao tác và kiểm tra nguy cơ khí tích tụ.',
      'Kiểm tra cách điện kìm hàn/cắt, cáp nguồn và quy trình ngắt điện khẩn cấp.',
      'Tiến hành hàn/cắt theo từng phân đoạn với sự giám sát liên tục từ mặt nước.',
      'Bàn giao hình ảnh vết cắt/mối hàn hoàn thiện cho đơn vị nghiệm thu.',
    ],
    processEn: [
      'Assess steel thickness, diver access, and any trapped gas hazards.',
      'Verify insulation on stingers, leads, and topside knife-switch protocol.',
      'Execute segmented cutting or welding under continuous topside supervision.',
      'Deliver visual proof of completed cut or weld to client inspector.',
    ],
    pricingFactorsVi: [
      'Chủng loại và chiều dày thép (mm), tổng chiều dài đường hàn hoặc đường cắt.',
      'Độ sâu thao tác, dòng chảy và khả năng tiếp cận (không gian hẹp hay thông thoáng).',
      'Tiêu chuẩn kiểm tra nghiệm thu đối với mối hàn.',
    ],
    pricingFactorsEn: [
      'Steel grade, wall thickness (mm), and total linear meters of cut/weld.',
      'Working depth, current strength, and accessibility constraints.',
      'Required inspection acceptance criteria for welds.',
    ],
    surveyReqVi: [
      'Bản vẽ kết cấu thép, độ dày vật liệu và mục đích (cắt phá dỡ hay hàn gia cường).',
      'Thông tin vật chất dễ cháy nổ lân cận (nếu cắt gần khoang dầu/đường ống).',
    ],
    surveyReqEn: [
      'Structural steel drawings, plate thickness, and purpose (demolition vs. structural patch).',
      'Confirmation of nearby flammable compartments or active fuel lines.',
    ],
    tagsVi: ['Hàn cắt kim loại dưới nước', 'Cắt cừ Larsen dưới nước', 'Hàn dưới nước'],
    tagsEn: ['Underwater welding', 'Underwater oxy-arc cutting'],
    image: MARITIME_IMAGES.underwaterWelding,
  },
  {
    id: 'lap-dat-anode-chong-an-mon',
    groupId: 'thi-cong-cong-trinh-duoi-nuoc',
    slug: 'lap-dat-anode-chong-an-mon',
    nameVi: 'Lắp đặt anode chống ăn mòn',
    nameEn: 'Sacrificial Anode Installation',
    seoTitleVi: 'Lắp đặt anode chống ăn mòn dưới nước cho tàu & cầu cảng | Lặn Nam Dương',
    seoTitleEn: 'Underwater Sacrificial Anode Installation | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn thay thế và lắp đặt anode hy sinh (kẽm/nhôm) chống ăn mòn cho thân vỏ tàu, cọc cầu cảng và kết cấu thép dưới nước.',
    metaDescEn:
      'Underwater installation and replacement of sacrificial zinc/aluminum anodes for ship hulls, jetty piles, and submerged steelwork.',
    shortDescVi: 'Thay thế và bổ sung anode hy sinh (kẽm, nhôm) giúp bảo vệ kết cấu thép tàu biển và cọc cầu cảng khỏi ăn mòn điện hóa.',
    shortDescEn: 'Submerged installation and replacement of sacrificial zinc/aluminum anodes to protect hulls and steel piles from corrosion.',
    overviewVi:
      'Trong môi trường nước biển giàu ion điện ly, kết cấu thép không được bảo vệ catốt sẽ nhanh chóng bị ăn mòn rỗ. Lặn Nam Dương cung cấp dịch vụ tháo bỏ anode đã tiêu hao và lắp mới anode bằng phương pháp hàn ướt hoặc kẹp bu lông dưới nước.',
    overviewEn:
      'In conductive seawater, unprotected steel corrodes rapidly. Nam Duong Diving Services removes depleted sacrificial anodes and installs replacement zinc or aluminum anodes via underwater welding or bolted clamps.',
    casesVi: [
      'Thay thế anode trên thân vỏ tàu, hộp thông biển (sea chest) và khu vực chân vịt.',
      'Lắp bổ sung anode cho hệ thống cọc ống thép cầu cảng, bến phao.',
      'Bảo trì bảo vệ điện hóa cho đường ống và kết cấu công trình biển.',
    ],
    casesEn: [
      'Replacing hull, sea chest, and stern-frame sacrificial anodes afloat.',
      'Installing clamp-on or welded anodes on steel port piles and dolphins.',
      'Cathodic protection maintenance for offshore risers and submerged steel.',
    ],
    scopeVi: [
      'Khảo sát mức độ tiêu hao anode hiện hữu và đo điện thế bảo vệ (nếu yêu cầu).',
      'Làm sạch điểm tiếp xúc kim loại trần trước khi lắp anode mới.',
      'Hàn hoặc siết kẹp anode đúng vị trí thiết kế, kiểm tra độ tiếp xúc điện.',
    ],
    scopeEn: [
      'Survey existing anode wastage and measure CP potentials (if requested).',
      'Grind/clean mounting points to bare metal for electrical continuity.',
      'Weld or clamp new anodes per engineering layout and check contact.',
    ],
    processVi: [
      'Tiếp nhận số lượng, chủng loại và bản vẽ bố trí anode từ khách hàng.',
      'Làm sạch vị trí lắp đặt và tháo bỏ thanh anode cũ đã hết tác dụng.',
      'Định vị và hàn/bắt bu lông anode mới dưới nước.',
      'Chụp ảnh nghiệm thu từng thanh anode đã lắp đặt hoàn chỉnh.',
    ],
    processEn: [
      'Verify anode specification, weight, and placement drawings.',
      'Clean mounting pads and remove spent anode cores.',
      'Position and weld or bolt replacement anodes underwater.',
      'Capture photographic handover proof of each installed anode.',
    ],
    pricingFactorsVi: [
      'Tổng số lượng và trọng lượng mỗi thanh anode cần thao tác.',
      'Phương thức liên kết (hàn trực tiếp lên thép hay kẹp vòng đai ôm cọc).',
      'Khối lượng vật tư anode do khách hàng cấp hay đặt gia công kèm theo.',
    ],
    pricingFactorsEn: [
      'Total anode count and individual unit weight.',
      'Attachment method (direct wet weld vs. bolted pile clamp).',
      'Whether anodes are client-supplied or procured under scope.',
    ],
    surveyReqVi: [
      'Bản vẽ vị trí lắp đặt, loại vật liệu anode (Zn hoặc Al) và kích thước cọc/thân tàu.',
    ],
    surveyReqEn: [
      'Anode layout drawing, alloy type (Zinc or Aluminum), and pile/hull geometry.',
    ],
    tagsVi: ['Lắp đặt anode dưới nước', 'Anode chống ăn mòn', 'Bảo vệ catốt cầu cảng'],
    tagsEn: ['Sacrificial anode installation', 'Underwater cathodic protection'],
    image: MARITIME_IMAGES.anodeCorrosion,
  },
  {
    id: 'thi-cong-duong-ong-ngam',
    groupId: 'thi-cong-cong-trinh-duoi-nuoc',
    slug: 'thi-cong-duong-ong-ngam',
    nameVi: 'Thi công đường ống ngầm',
    nameEn: 'Submerged Pipeline Installation',
    seoTitleVi: 'Thi công đường ống ngầm dưới nước – Lắp đặt & đấu nối | Lặn Nam Dương',
    seoTitleEn: 'Submerged Pipeline Installation | Nam Duong Diving Services',
    metaDescVi:
      'Hỗ trợ lặn thi công đường ống ngầm qua sông, ống xả nước nhà máy, lắp gối đỡ, nối bích dưới nước và neo giữ ống.',
    metaDescEn:
      'Underwater diving support for river-crossing pipelines, industrial outfalls, pipe saddle anchoring, and submerged flange bolting.',
    shortDescVi: 'Hỗ trợ hạ đặt, căn chỉnh tuyến, đấu nối mặt bích dưới nước và lắp đặt đối trọng neo giữ cho các tuyến ống qua sông hoặc ven biển.',
    shortDescEn: 'Underwater guidance, trench alignment, submerged flange bolting, and concrete ballast anchoring for river and coastal pipelines.',
    overviewVi:
      'Thi công tuyến ống cấp nước, ống xả thải công nghiệp hoặc ống công nghệ vượt sông đòi hỏi sự kiểm soát chặt chẽ tại khâu hạ thủy, kiểm tra rãnh đào và đấu nối dưới nước nhằm tránh xoắn vặn hoặc xói lở tuyến ống.',
    overviewEn:
      'Installing water intake, industrial outfall, or river-crossing pipelines requires close underwater supervision during trench inspection, sinkage alignment, and flange coupling to prevent overstressing or scour.',
    casesVi: [
      'Lắp đặt đường ống HDPE hoặc ống thép bọc qua lòng sông, kênh rạch.',
      'Đấu nối mặt bích dưới nước và gắn gối đỡ đối trọng bê tông.',
      'Kiểm tra độ ngập sâu và chèn lấp bảo vệ tuyến ống sau khi đánh chìm.',
    ],
    casesEn: [
      'Submerged HDPE or coated steel pipeline crossings across rivers and canals.',
      'Underwater flange assembly and concrete saddle weight installation.',
      'Post-lay trench depth verification and protective backfill checks.',
    ],
    scopeVi: [
      'Kiểm tra rãnh đào dưới đáy sông/biển trước khi hạ ống.',
      'Theo dõi quá trình đánh chìm ống, tháo phao và xử lý điểm vướng.',
      'Siết bu lông mặt bích, lắp kẹp bảo vệ và quay phim hoàn công tuyến ống.',
    ],
    scopeEn: [
      'Pre-lay trench bottom profile and debris inspection.',
      'Monitoring controlled pipe sinking, float removal, and hang-up clearing.',
      'Submerged flange torqueing, clamp fitting, and as-laid video recording.',
    ],
    processVi: [
      'Khảo sát địa hình lòng dẫn và chiều dài tuyến ống.',
      'Phối hợp với đội kéo hạ ống trên bờ/sà lan theo từng phân đoạn.',
      'Thợ lặn kiểm tra độ tiếp xúc đáy, lắp gối néo và đấu nối bích.',
      'Kiểm tra toàn tuyến và bàn giao tư liệu nghiệm thu.',
    ],
    processEn: [
      'Survey crossing bathymetry and full pipeline corridor.',
      'Coordinate with topside winches and barges during lowering phases.',
      'Verify seabed contact, install anchors, and bolt submerged joints.',
      'Inspect entire submerged run and hand over visual records.',
    ],
    pricingFactorsVi: [
      'Đường kính ống, chiều dài tuyến ngập nước và loại vật liệu (HDPE/thép).',
      'Tốc độ dòng chảy, độ sâu rãnh đào và số lượng mặt bích cần đấu nối.',
    ],
    pricingFactorsEn: [
      'Pipe diameter, submerged crossing length, and material (HDPE/steel).',
      'Water current, trench depth, and number of underwater flange joints.',
    ],
    surveyReqVi: [
      'Hồ sơ thiết kế tuyến ống, mặt cắt ngang lòng sông/biển và tiến độ kéo ống.',
    ],
    surveyReqEn: [
      'Pipeline route design, seabed cross-sections, and pull/sink schedule.',
    ],
    tagsVi: ['Thi công đường ống ngầm', 'Đấu nối ống dưới nước', 'Lắp đặt ống qua sông'],
    tagsEn: ['Submerged pipeline installation', 'Underwater flange bolting'],
    image: MARITIME_IMAGES.subseaPipeline,
  },
  {
    id: 'sua-chua-ket-cau-duoi-nuoc',
    groupId: 'thi-cong-cong-trinh-duoi-nuoc',
    slug: 'sua-chua-ket-cau-duoi-nuoc',
    nameVi: 'Sửa chữa kết cấu dưới nước',
    nameEn: 'Underwater Structural Repair',
    seoTitleVi: 'Sửa chữa kết cấu dưới nước – Gia cố bê tông & thép | Lặn Nam Dương',
    seoTitleEn: 'Underwater Structural Repair | Nam Duong Diving Services',
    metaDescVi:
      'Sửa chữa kết cấu dưới nước: xử lý nứt vỡ bê tông, bọc áo bảo vệ cọc, bơm keo/vữa chuyên dụng dưới nước và gia cố kết cấu thép.',
    metaDescEn:
      'Underwater structural repairs including epoxy/grout concrete patching, pile jacketing, and steel member reinforcement.',
    shortDescVi: 'Khắc phục hư hỏng bê tông, xói rỗng chân móng, bọc bảo vệ cọc và gia cố kết cấu thép ngập nước mà không cần tháo dỡ toàn bộ.',
    shortDescEn: 'Remediation of spalled concrete, foundation undermining, pile jacketing, and submerged steel member reinforcement.',
    overviewVi:
      'Các hư hỏng cục bộ ở phần ngập nước nếu được xử lý sớm sẽ giúp kéo dài tuổi thọ công trình và hạn chế gián đoạn vận hành. Nam Dương thực hiện sửa chữa theo biện pháp kỹ thuật phù hợp vật liệu bê tông hoặc thép hiện hữu.',
    overviewEn:
      'Timely repair of localized underwater damage preserves structural life and minimizes operational downtime. We execute repair techniques matched to existing reinforced concrete or marine steel.',
    casesVi: [
      'Bọc áo bảo vệ (pile jacket) và bơm vữa chống rửa trôi cho cọc bị ăn mòn.',
      'Trám vá khe nứt bê tông, xử lý xói hở chân kè bằng bao vữa dưới nước.',
      'Thay thế bu lông neo, bản mã hoặc thanh giằng thép bị hư hỏng.',
    ],
    casesEn: [
      'Installing protective pile jackets and pumping non-shrink underwater grout.',
      'Sealing concrete spalls and filling revetment scour voids with grout bags.',
      'Replacing corroded anchor bolts, splice plates, or steel braces.',
    ],
    scopeVi: [
      'Đánh giá phạm vi hư hỏng và làm sạch bề mặt trước khi thi công sửa chữa.',
      'Lắp đặt khuôn bọc/ván khuôn kín và thi công vật liệu tương thích dưới nước.',
      'Kiểm tra độ hoàn thiện bề mặt sau khi vật liệu đóng rắn.',
    ],
    scopeEn: [
      'Mapping defect limits and hydro/mechanical surface preparation.',
      'Installing containment forms/jackets and placing underwater repair compounds.',
      'Post-cure visual and tactile inspection of repaired zones.',
    ],
    processVi: [
      'Khảo sát chi tiết kích thước vết nứt, hốc rỗng hoặc phần thép yếu.',
      'Thống nhất chủng loại vật tư (keo epoxy dưới nước, vữa không co ngót, thép tấm).',
      'Làm sạch bề mặt bằng máy phun áp lực hoặc bàn chải thủy lực.',
      'Thi công sửa chữa và nghiệm thu hình ảnh trước – trong – sau sửa chữa.',
    ],
    processEn: [
      'Measure crack dimensions, voids, or section-loss areas.',
      'Approve repair materials (underwater epoxy, non-shrink grout, steel plates).',
      'Clean substrate using hydraulic brushes or high-pressure water jetting.',
      'Execute repair and deliver before/during/after photographic records.',
    ],
    pricingFactorsVi: [
      'Mức độ hư hỏng, số lượng điểm sửa chữa và vật liệu kỹ thuật sử dụng.',
      'Điều kiện dòng chảy và yêu cầu lắp đặt ván khuôn phụ trợ.',
    ],
    pricingFactorsEn: [
      'Damage severity, repair count, and specified marine repair compounds.',
      'Hydrodynamic conditions and auxiliary formwork needs.',
    ],
    surveyReqVi: [
      'Mô tả vị trí hư hỏng (nếu đã có kết quả khảo sát) hoặc đặt lịch khảo sát ban đầu.',
    ],
    surveyReqEn: [
      'Description of known defects or request for an initial diagnostic survey.',
    ],
    tagsVi: ['Sửa chữa kết cấu dưới nước', 'Bọc cọc cầu cảng', 'Xử lý xói lở dưới nước'],
    tagsEn: ['Underwater structural repair', 'Marine pile jacketing'],
    image: MARITIME_IMAGES.portHarbor,
  },

  // GROUP 03: DỊCH VỤ TÀU BIỂN (4)
  {
    id: 'kiem-tra-than-vo-tau',
    groupId: 'dich-vu-tau-bien',
    slug: 'kiem-tra-than-vo-tau',
    nameVi: 'Kiểm tra thân vỏ tàu',
    nameEn: 'Underwater Hull Inspection',
    seoTitleVi: 'Kiểm tra thân vỏ tàu dưới nước – Đánh giá phần chìm | Lặn Nam Dương',
    seoTitleEn: 'Underwater Ship Hull Inspection | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn kiểm tra thân vỏ tàu dưới nước: kiểm tra tôn vỏ, hộp thông biển, chân vịt, bánh lái, anode và ghi hình CCTV trực tiếp.',
    metaDescEn:
      'In-water hull inspection for shell plating, sea chests, propellers, rudders, and anodes with live topside CCTV monitoring.',
    shortDescVi: 'Kiểm tra trực quan và ghi hình toàn bộ phần chìm thân vỏ tàu, lưới lọc thông biển, bánh lái và khe hở trục chân vịt khi tàu neo đậu.',
    shortDescEn: 'Visual and CCTV inspection of submerged hull plating, sea chest gratings, rudder clearances, and stern seals while afloat.',
    overviewVi:
      'Kiểm tra thân vỏ tàu dưới nước giúp thuyền trưởng và bộ phận kỹ thuật của chủ tàu nắm rõ tình trạng lớp sơn chống hà, mức độ sinh vật bám, biến dạng móp méo sau va chạm hoặc hiện tượng rò rỉ mà không cần chờ lên ụ.',
    overviewEn:
      'In-water hull inspection allows masters and technical superintendents to verify anti-fouling coating condition, biofouling levels, grounding/contact indents, and stern seal integrity without immediate dry-docking.',
    casesVi: [
      'Kiểm tra thân tàu trước khi mua bán, thuê tàu hoặc định kỳ vận hành.',
      'Kiểm tra khẩn cấp sau khi tàu chạm đáy, va quệt cầu cảng hoặc nghi ngờ vướng vật lạ.',
      'Kiểm tra tình trạng lưới chắn hộp thông biển (sea chest) và anode bảo vệ.',
    ],
    casesEn: [
      'Pre-purchase, charter-delivery, or routine operational hull checks.',
      'Emergency inspection after suspected grounding, berth contact, or entanglement.',
      'Sea chest strainer condition and sacrificial anode depletion review.',
    ],
    scopeVi: [
      'Quay phim và chụp ảnh có hệ thống từ mũi đến lái, mạn trái, mạn phải và đáy bằng.',
      'Kiểm tra vạch mớn nước, vây giảm lắc, hộp thông biển, bánh lái và chân vịt.',
      'Cung cấp file video CCTV kèm báo cáo mô tả chi tiết cho thuyền trưởng/kỹ sư tàu.',
    ],
    scopeEn: [
      'Systematic video/photo sweeps from bow to stern, port, starboard, and flat bottom.',
      'Inspection of draft marks, bilge keels, sea chests, rudder, and propeller.',
      'Delivery of CCTV footage and written observation summary to vessel crew.',
    ],
    processVi: [
      'Tiếp nhận thông tin tàu (chiều dài, mớn nước, vị trí neo đậu hoặc cầu cảng).',
      'Thống nhất quy trình cô lập máy chính, chân vịt mũi và bơm hút nước biển trên tàu.',
      'Thực hiện lặn kiểm tra kết hợp màn hình truyền hình ảnh trực tiếp lên boong.',
      'Bàn giao ngay USB/file video và biên bản kiểm tra cho đại diện tàu.',
    ],
    processEn: [
      'Collect vessel particulars (LOA, draft, anchorage or berth position).',
      'Execute vessel isolation checklist (main engine, thrusters, sea intakes locked out).',
      'Perform diver inspection with real-time monitor feed on deck or bridge.',
      'Hand over video files and inspection summary to vessel representative.',
    ],
    pricingFactorsVi: [
      'Kích thước tàu (chiều dài, chiều rộng, mớn nước) và phạm vi hạng mục kiểm tra.',
      'Khu vực tàu neo đậu (tại cầu cảng hay ngoài khu neo đậu phải thuê xuồng tiếp cận).',
      'Thời điểm làm việc (ban ngày/ban đêm) và tầm nhìn nước tại khu neo.',
    ],
    pricingFactorsEn: [
      'Vessel dimensions (LOA, beam, draft) and inspection checklist scope.',
      'Berth vs. offshore anchorage location (launch boat mobilization).',
      'Day/night working window and local water visibility.',
    ],
    surveyReqVi: [
      'Thông số tàu (GA plan / Docking plan nếu có) và vị trí neo đậu dự kiến.',
      'Xác nhận thời gian tàu dừng máy và được phép lặn từ cảng vụ/đại lý tàu.',
    ],
    surveyReqEn: [
      'Vessel GA/docking plan (if available) and berth/anchorage coordinates.',
      'Confirmation of engine immobilization and port clearance for diving ops.',
    ],
    tagsVi: ['Kiểm tra thân vỏ tàu', 'Kiểm tra tàu dưới nước', 'In-water hull survey'],
    tagsEn: ['Underwater hull inspection', 'Sea chest inspection'],
    image: MARITIME_IMAGES.shipHullPropeller,
  },
  {
    id: 've-sinh-than-vo-tau',
    groupId: 'dich-vu-tau-bien',
    slug: 've-sinh-than-vo-tau',
    nameVi: 'Vệ sinh thân vỏ tàu',
    nameEn: 'Underwater Hull Cleaning',
    seoTitleVi: 'Vệ sinh thân vỏ tàu dưới nước – Làm sạch hà bám | Lặn Nam Dương',
    seoTitleEn: 'Underwater Ship Hull Cleaning | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn vệ sinh thân vỏ tàu, cạo hà bám, rong rêu đáy tàu và làm sạch lưới thông biển giúp giảm lực cản và tiết kiệm nhiên liệu.',
    metaDescEn:
      'Underwater vessel hull cleaning to remove barnacles, marine algae, and sea chest fouling, reducing hydrodynamic drag and fuel consumption.',
    shortDescVi: 'Loại bỏ rong rêu, hàu hà bám trên tôn vỏ tàu và lưới chắn hộp thông biển bằng thiết bị thủy lực phù hợp nhằm bảo vệ lớp sơn chống hà.',
    shortDescEn: 'Removing marine algae and barnacles from hull plating and sea chest grids using brush tools matched to anti-fouling coatings.',
    overviewVi:
      'Sinh vật biển và hàu hà tích tụ trên thân vỏ làm tăng đáng kể lực cản thủy động, khiến tàu tiêu tốn nhiều nhiên liệu hơn và làm tắc nghẽn cửa hút nước làm mát máy. Vệ sinh thân vỏ định kỳ dưới nước giúp khôi phục độ trơn bề mặt vỏ tàu khi tàu đang chờ làm hàng.',
    overviewEn:
      'Biofouling accumulation sharply increases hull drag, raising fuel burn and restricting cooling-water intake flow. Scheduled in-water hull cleaning restores hull smoothness during cargo operations or laybys.',
    casesVi: [
      'Tàu neo đậu lâu ngày bị rong rêu hoặc hàu hà bám dày phần mớn nước và đáy.',
      'Nhiệt độ nước làm mát động cơ tăng cao do lưới lọc thông biển bị bít tắc.',
      'Chuẩn bị bề mặt sạch trước khi thực hiện kiểm tra kỹ thuật hoặc sơn dặm.',
    ],
    casesEn: [
      'Vessels experiencing heavy slime, weed, or calcareous growth after idle periods.',
      'Restricted sea chest intake flow causing elevated engine cooling temperatures.',
      'Pre-cleaning ahead of underwater inspection or maintenance.',
    ],
    scopeVi: [
      'Làm sạch phần mạn đứng, boong hông, đáy bằng (tùy mức độ tiếp cận) và bánh lái.',
      'Tháo/mở vệ sinh lưới chắn hộp thông biển (nếu kết cấu cho phép) hoặc chải sạch bên ngoài.',
      'Ghi hình đối chiếu tình trạng vỏ tàu trước và sau khi vệ sinh.',
    ],
    scopeEn: [
      'Cleaning vertical sides, bilge keels, flat bottom (where accessible), and rudder.',
      'Clearing sea chest gratings externally or internally where bolted access allows.',
      'Before-and-after underwater video comparison for client verification.',
    ],
    processVi: [
      'Kiểm tra sơ bộ mức độ bám bẩn và chủng loại sơn phủ trên thân tàu.',
      'Lựa chọn đầu chổi mềm hoặc đầu cạo chuyên dụng phù hợp nhằm hạn chế trầy xước sơn.',
      'Triển khai vệ sinh theo từng khu vực từ mũi về lái.',
      'Quay video nghiệm thu bề mặt sạch và xác nhận hoàn thành với tàu.',
    ],
    processEn: [
      'Assess fouling severity (slime, soft weed, or hard shell) and coating type.',
      'Select soft nylon or specialized brushes to minimize coating abrasion.',
      'Execute systematic cleaning passes from bow to stern.',
      'Record post-cleaning verification video and sign off completion.',
    ],
    pricingFactorsVi: [
      'Diện tích bề mặt ngâm nước của tàu và mức độ dày của lớp hàu hà.',
      'Vùng biển/cảng thực hiện (quy định địa phương về vệ sinh thân vỏ tại cảng).',
      'Thời gian tàu lưu cảng cho phép thi công liên tục hay chia ca.',
    ],
    pricingFactorsEn: [
      'Wetted surface area and fouling density (soft vs. heavy calcareous growth).',
      'Local port authority regulations governing in-water hull cleaning.',
      'Port stay window and shift allocation.',
    ],
    surveyReqVi: [
      'Kích thước tàu, tình trạng sơn chống hà hiện tại và thời gian tàu cập cảng/neo đậu.',
      'Xác nhận chấp thuận quy định môi trường/cảng vụ tại khu vực làm việc.',
    ],
    surveyReqEn: [
      'Vessel dimensions, coating specs, and port/anchorage stay schedule.',
      'Port authority environmental clearance for in-water cleaning.',
    ],
    tagsVi: ['Vệ sinh thân vỏ tàu', 'Cạo hà đáy tàu', 'Làm sạch sea chest'],
    tagsEn: ['Underwater hull cleaning', 'Marine fouling removal'],
    image: MARITIME_IMAGES.shipHullPropeller,
  },
  {
    id: 'danh-bong-chan-vit-tau',
    groupId: 'dich-vu-tau-bien',
    slug: 'danh-bong-chan-vit-tau',
    nameVi: 'Đánh bóng chân vịt',
    nameEn: 'Underwater Propeller Polishing',
    seoTitleVi: 'Đánh bóng chân vịt tàu biển dưới nước | Lặn Nam Dương',
    seoTitleEn: 'Underwater Propeller Polishing | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn đánh bóng chân vịt tàu biển dưới nước giúp loại bỏ hà bám, giảm rung động và cải thiện hiệu suất đẩy của tàu.',
    metaDescEn:
      'Underwater propeller polishing to remove marine fouling from bronze blades, reduce cavitation noise, and restore propulsion efficiency.',
    shortDescVi: 'Làm sạch cặn vôi, hà bám và đánh bóng bề mặt cánh chân vịt đồng dưới nước nhằm giảm ma sát quay và cải thiện lực đẩy.',
    shortDescEn: 'Removing calcareous deposits and polishing bronze propeller blades underwater to reduce rotational drag and improve thrust.',
    overviewVi:
      'Chỉ một lớp bám mỏng trên cánh chân vịt cũng làm giảm đáng kể hiệu suất đẩy và tăng tiêu hao nhiên liệu. Đánh bóng chân vịt định kỳ bằng máy thủy lực dưới nước là giải pháp tiết kiệm chi phí hơn nhiều so với việc đưa tàu lên ụ.',
    overviewEn:
      'Even slight marine fouling on propeller blades noticeably degrades propulsion efficiency and raises fuel burn. Regular in-water hydraulic polishing restores smooth blade finish without dry-docking.',
    casesVi: [
      'Tàu có dấu hiệu giảm tốc độ hành trình hoặc tăng tải động cơ chính.',
      'Tàu chuẩn bị chạy thử nghiệm hoặc sau thời gian neo chờ hàng dài ngày.',
      'Kết hợp cùng dịch vụ vệ sinh thân vỏ và kiểm tra đuôi tàu.',
    ],
    casesEn: [
      'Vessels noticing speed drop or increased main engine load.',
      'Pre-sea-trial preparation or post-layup propulsion recovery.',
      'Combined with hull cleaning and stern-gear inspection.',
    ],
    scopeVi: [
      'Làm sạch thô toàn bộ lớp hà bám và mảng bám vôi trên mặt hút, mặt đẩy và bầu chân vịt.',
      'Đánh bóng nhiều cấp độ mịn bằng đĩa mài chuyên dụng dưới nước.',
      'Kiểm tra trực quan mép cánh, phát hiện sứt mẻ và quay video trước – sau.',
    ],
    scopeEn: [
      'Initial removal of barnacles and scale from pressure/suction faces and hub.',
      'Multi-stage underwater hydraulic polishing using fine marine abrasive pads.',
      'Visual check of blade edges for nicks/bending with before-and-after video.',
    ],
    processVi: [
      'Yêu cầu buồng máy khóa trục chân vịt (Turning Gear Engaged & Tag Out).',
      'Quay phim tình trạng ban đầu của từng cánh chân vịt.',
      'Làm sạch lớp bám cứng, sau đó đánh bóng mịn lần lượt từng cánh.',
      'Quay video nghiệm thu độ bóng bề mặt và bàn giao lại cho thuyền trưởng.',
    ],
    processEn: [
      'Confirm engine room shaft lock (turning gear engaged & tagged out).',
      'Record initial condition of every propeller blade.',
      'Remove hard fouling followed by staged fine polishing per blade.',
      'Record post-polishing finish video and hand over to ship master.',
    ],
    pricingFactorsVi: [
      'Đường kính chân vịt, số cánh (3, 4 hoặc 5 cánh) và chân vịt biến bước/cố định.',
      'Mức độ bám vôi/hà hiện tại trên bề mặt đồng.',
    ],
    pricingFactorsEn: [
      'Propeller diameter, blade count, and fixed vs. controllable pitch design.',
      'Severity of calcareous scale and marine growth.',
    ],
    surveyReqVi: [
      'Đường kính chân vịt (nếu có trong hồ sơ tàu) và thời gian tàu dừng trục.',
    ],
    surveyReqEn: [
      'Propeller diameter from ship particulars and shaft immobilization window.',
    ],
    tagsVi: ['Đánh bóng chân vịt', 'Đánh bóng chân vịt dưới nước', 'Propeller polishing'],
    tagsEn: ['Propeller polishing', 'In-water propeller maintenance'],
    image: MARITIME_IMAGES.propellerPolishing,
  },
  {
    id: 'kiem-tra-sua-chua-tau-duoi-nuoc',
    groupId: 'dich-vu-tau-bien',
    slug: 'kiem-tra-sua-chua-tau-duoi-nuoc',
    nameVi: 'Kiểm tra, sửa chữa tàu dưới nước',
    nameEn: 'Underwater Ship Repair & Troubleshooting',
    seoTitleVi: 'Kiểm tra và sửa chữa tàu dưới nước khi neo đậu | Lặn Nam Dương',
    seoTitleEn: 'Underwater Ship Repair & Troubleshooting | Nam Duong Diving Services',
    metaDescVi:
      'Hỗ trợ kiểm tra, xử lý sự cố tàu dưới nước: gỡ lưới/cáp cuốn chân vịt, bịt lỗ thông biển phục vụ thay van, xử lý rò rỉ tạm thời.',
    metaDescEn:
      'Afloat underwater ship troubleshooting: fouled propeller clearing, sea chest blanking for valve overhaul, and temporary hull sealing.',
    shortDescVi: 'Xử lý kịp thời các sự cố thường gặp dưới mớn nước như cắt gỡ lưới/cáp cuốn chân vịt, lắp nút bịt hộp thông biển để sửa van và vá tạm vết thủng nhỏ.',
    shortDescEn: 'Prompt resolution of submerged vessel issues including rope/net clearing, sea chest blanking for valve repair, and temporary hull patching.',
    overviewVi:
      'Sự cố cuốn dây neo, lưới đánh cá vào trục chân vịt hoặc rò rỉ van thông biển có thể làm tàu mất khả năng điều động ngay tại khu neo. Đội thợ lặn Nam Dương hỗ trợ kiểm tra hiện trạng và thực hiện biện pháp khắc phục phù hợp để tàu tiếp tục hành trình hoặc di chuyển an toàn về ụ sửa chữa.',
    overviewEn:
      'Rope or fishing-net entanglement on propeller shafts, or leaking sea valves, can immobilize a vessel at anchorage. Our divers assess the issue and execute safe underwater interventions so the vessel can resume passage or proceed to dry dock.',
    casesVi: [
      'Cắt gỡ lưới đánh cá, dây thừng, cáp thép cuốn vào chân vịt hoặc ống bao trục.',
      'Lắp tấm bịt kín ngoài mạn (blanking) hộp thông biển để thợ máy trên tàu thay van.',
      'Đóng nêm gỗ/cao su hoặc hàn vá tạm vết rò rỉ nhỏ ở tôn vỏ dưới nước.',
    ],
    casesEn: [
      'Cutting fishing nets, mooring lines, or wire ropes fouled around propeller/stern tube.',
      'Installing external cofferdams/blanks over sea chests for internal valve overhaul.',
      'Temporary plugging or underwater patch sealing of minor hull leaks.',
    ],
    scopeVi: [
      'Khảo sát xác định nguyên nhân sự cố và mức độ hư hỏng phớt làm kín trục (nếu cuốn dây).',
      'Thực hiện cắt gỡ bằng dao thủy lực/dụng cụ chuyên dụng mà không làm xước phớt cao su.',
      'Gia công và lắp đặt tấm bịt kín ngoài vỏ tàu theo kích thước thực tế hộp thông biển.',
    ],
    scopeEn: [
      'Assess entanglement severity and check stern-tube rope guard/seal integrity.',
      'Clear debris carefully without nicking shaft seal lips.',
      'Fabricate and fit rubber-gasketed blanking plates over sea inlets.',
    ],
    processVi: [
      'Tiếp nhận mô tả sự cố và kích thước sơ bộ từ thuyền trưởng/máy trưởng.',
      'Chuẩn bị dụng cụ cắt gỡ hoặc đo đạc lắp tấm bịt cao su dưới nước.',
      'Thợ lặn thao tác, đồng thời máy trưởng kiểm tra độ kín bên trong buồng máy.',
      'Quay phim xác nhận trục/cửa hút thông thoáng và bàn giao biên bản.',
    ],
    processEn: [
      'Receive fault description and measurements from Master/Chief Engineer.',
      'Prepare cutting gear or custom blanking plates and gaskets.',
      'Execute diver task while engine crew verifies internal watertight seal.',
      'Record final clear-propeller/sealed-inlet video and sign handover.',
    ],
    pricingFactorsVi: [
      'Tính chất sự cố (gỡ dây cuốn đơn giản hay gia công tấm bịt kín phức tạp).',
      'Vị trí tàu neo đậu, độ sâu mớn nước và thời tiết sóng gió ngoài khu neo.',
    ],
    pricingFactorsEn: [
      'Intervention complexity (line clearing vs. custom blanking plate fabrication).',
      'Vessel anchorage distance, working draft, and sea state.',
    ],
    surveyReqVi: [
      'Bản vẽ hộp thông biển (nếu cần bịt van) hoặc mô tả loại dây/lưới bị cuốn.',
      'Xác nhận khóa máy chính và có xuồng hỗ trợ đưa đón thợ lặn (nếu neo xa bờ).',
    ],
    surveyReqEn: [
      'Sea chest grid dimensions (if blanking) or fouling material description.',
      'Main engine lockout confirmation and launch transport details.',
    ],
    tagsVi: ['Sửa chữa tàu dưới nước', 'Gỡ lưới chân vịt', 'Bịt hộp thông biển'],
    tagsEn: ['Underwater ship repair', 'Propeller rope clearing'],
    image: MARITIME_IMAGES.shipHullPropeller,
  },

  // GROUP 04: DỊCH VỤ TRỤC VỚT (4)
  {
    id: 'truc-vot-phuong-tien',
    groupId: 'dich-vu-truc-vot',
    slug: 'truc-vot-phuong-tien',
    nameVi: 'Trục vớt phương tiện',
    nameEn: 'Vessel & Craft Salvage',
    seoTitleVi: 'Dịch vụ lặn trục vớt tàu thuyền, sà lan chìm | Lặn Nam Dương',
    seoTitleEn: 'Marine Vessel Salvage Services | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ khảo sát và lập phương án trục vớt tàu thuyền, sà lan, ca nô bị chìm hoặc mắc cạn trên sông và vùng biển ven bờ.',
    metaDescEn:
      'Marine salvage surveys and recovery operations for sunken boats, barges, and commercial craft in rivers and coastal waters.',
    shortDescVi: 'Tổ chức khảo sát hiện trạng tàu chìm, tính toán lực nổi – thiết bị nâng hạ và triển khai trục vớt tàu thuyền, sà lan an toàn.',
    shortDescEn: 'Sunken hull surveys, buoyancy and crane-lift calculations, and coordinated salvage operations for vessels and barges.',
    overviewVi:
      'Trục vớt tàu thuyền bị chìm hoặc mắc cạn là nghiệp vụ tổng hợp đòi hỏi đánh giá chính xác tư thế nằm của vỏ tàu, lượng bùn cát bồi lắng, phương án bịt kín khoang để bơm hút hoặc luồn cáp nâng bằng cần cẩu/phao nổi.',
    overviewEn:
      'Salvaging a sunken vessel or barge demands accurate underwater assessment of hull attitude, silt accumulation, compartment patching for dewatering, and safe rigging for crane or pontoon lift.',
    casesVi: [
      'Trục vớt sà lan, tàu hàng nhỏ, tàu cá hoặc ca nô bị chìm tại bến hoặc luồng sông.',
      'Giải cứu phương tiện bị mắc cạn hoặc nghiêng lật do sự cố hàng hóa.',
      'Thu hồi xác tàu đắm gây cản trở giao thông thủy theo phương án được duyệt.',
    ],
    casesEn: [
      'Raising sunken barges, small cargo vessels, fishing boats, or workboats.',
      'Refloating grounded or listed marine craft.',
      'Wreck removal clearing navigable channels under approved salvage plans.',
    ],
    scopeVi: [
      'Lặn khảo sát toàn bộ thân tàu chìm, đánh dấu lỗ thủng và kiểm tra nguy cơ tràn dầu.',
      'Luồn cáp nâng qua gầm tàu, bịt lỗ thủng và bố trí máy bơm hút nước.',
      'Phối hợp sà lan cẩu, phao nổi nâng tàu lên mặt nước và lai dắt về vị trí an toàn.',
    ],
    scopeEn: [
      'Full underwater wreck survey, breach mapping, and fuel-containment checks.',
      'Passing lifting slings under hull, patching breaches, and staging dewatering pumps.',
      'Coordinating crane barges/lift bags to refloat and tow to safe berth.',
    ],
    processVi: [
      'Khảo sát hiện trường dưới nước và làm việc với cơ quan cảng vụ/chủ phương tiện.',
      'Lập phương án trục vớt chi tiết, dự trù cẩu/phao và biện pháp phòng ngừa ô nhiễm.',
      'Thợ lặn luồn cáp, bịt kín và gắn thiết bị nâng theo tính toán tải trọng.',
      'Nâng hạ, bơm hút làm nổi và bàn giao phương tiện tại bến neo.',
    ],
    processEn: [
      'Conduct underwater wreck survey and coordinate with port authorities/owners.',
      'Draft detailed salvage & pollution-prevention method statement.',
      'Diver rigging, hull patching, and lift gear hook-up per load calculations.',
      'Controlled lift, dewatering, and handover at designated safe berth.',
    ],
    pricingFactorsVi: [
      'Trọng tải phương tiện, độ sâu chìm, khối lượng hàng hóa/bùn đất bên trong.',
      'Khoảng cách đến bờ, điều kiện dòng chảy và thiết bị cẩu/sà lan cần thuê ngoài.',
    ],
    pricingFactorsEn: [
      'Vessel displacement, sinking depth, and internal cargo/silt weight.',
      'Distance offshore, current speed, and crane barge mobilization.',
    ],
    surveyReqVi: [
      'Kích thước, tải trọng phương tiện, tọa độ vị trí chìm và tình trạng nhiên liệu trên tàu.',
      'Thông tin pháp lý chủ sở hữu và chấp thuận phương án từ cơ quan quản lý đường thủy.',
    ],
    surveyReqEn: [
      'Vessel dimensions, tonnage, sinking coordinates, and onboard fuel status.',
      'Ownership authorization and waterway authority salvage permit.',
    ],
    tagsVi: ['Trục vớt phương tiện', 'Trục vớt tàu chìm', 'Trục vớt sà lan'],
    tagsEn: ['Vessel salvage', 'Sunken barge recovery'],
    image: MARITIME_IMAGES.marineSalvage,
  },
  {
    id: 'truc-vot-thiet-bi',
    groupId: 'dich-vu-truc-vot',
    slug: 'truc-vot-thiet-bi',
    nameVi: 'Trục vớt thiết bị',
    nameEn: 'Submerged Equipment Recovery',
    seoTitleVi: 'Trục vớt thiết bị, máy móc rơi dưới nước | Lặn Nam Dương',
    seoTitleEn: 'Submerged Equipment Recovery | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn tìm kiếm và trục vớt thiết bị, neo tàu, máy móc, container hoặc phụ tùng rơi xuống sông, bến cảng và biển.',
    metaDescEn:
      'Underwater search and recovery of dropped anchors, machinery, containers, and industrial equipment in rivers, ports, and coastal zones.',
    shortDescVi: 'Tìm kiếm định vị và móc cáp thu hồi mỏ neo, máy móc, cấu kiện hoặc hàng hóa rơi xuống nước tại khu vực cảng biển và công trường.',
    shortDescEn: 'Locating and rigging dropped ship anchors, heavy machinery, rigging gear, or cargo fallen into harbors and rivers.',
    overviewVi:
      'Trong quá trình bốc xếp tại cảng hoặc thi công trên sà lan, các thiết bị có giá trị lớn như mỏ neo, xích neo, máy bơm, mô-tơ hoặc cấu kiện thép có thể rơi xuống đáy. Thợ lặn Nam Dương triển khai tìm kiếm theo tuyến dây dẫn và móc cáp trục vớt lên bờ.',
    overviewEn:
      'During port stevedoring or barge construction, high-value assets such as anchors, chains, pumps, or steel components can drop overboard. Our divers execute controlled pattern searches and rig safe recovery lifts.',
    casesVi: [
      'Tìm kiếm và trục vớt mỏ neo, xích neo tàu bị đứt rơi tại khu neo đậu.',
      'Trục vớt máy móc thi công, xe cơ giới, máy phát hoặc ống thép rơi tại bến cảng.',
      'Thu hồi thiết bị đo đạc hoặc dụng cụ công nghiệp chìm dưới lòng sông.',
    ],
    casesEn: [
      'Locating and recovering parted ship anchors and mooring chains.',
      'Recovering dropped construction equipment, pumps, or steel beams at berths.',
      'Retrieving submerged industrial tools and monitoring instruments.',
    ],
    scopeVi: [
      'Lặn tìm kiếm có hệ thống quanh tọa độ điểm rơi (sử dụng dây quét bán kính).',
      'Xới hút bùn cục bộ (nếu thiết bị lún bùn) để tìm điểm móc ma ní an toàn.',
      'Móc cáp nâng hoặc gắn túi khí nâng để đưa thiết bị lên mặt nước.',
    ],
    scopeEn: [
      'Systematic jackstay or circular pattern search around drop coordinates.',
      'Localized silt jetting if the object is embedded to expose lifting eyes.',
      'Attaching certified slings or lift bags for controlled recovery.',
    ],
    processVi: [
      'Xác định tọa độ gần đúng và trọng lượng, kích thước thiết bị bị rơi.',
      'Phân vùng tìm kiếm theo dòng chảy trôi dạt.',
      'Khi phát hiện thiết bị, kiểm tra góc nằm và gắn cáp chịu lực.',
      'Nâng thiết bị lên tàu/cầu cảng và bàn giao cho đơn vị chủ quản.',
    ],
    processEn: [
      'Confirm drop coordinates, item weight, and approximate dimensions.',
      'Establish search grid accounting for tidal drift.',
      'Inspect object orientation upon location and secure rigging slings.',
      'Hoist safely onto deck or quay and hand over to owner.',
    ],
    pricingFactorsVi: [
      'Độ rộng vùng cần tìm kiếm, độ sâu và mức độ lún bùn của vật thể.',
      'Trọng lượng thiết bị (quyết định dùng túi khí nâng hay cần huy động cẩu).',
    ],
    pricingFactorsEn: [
      'Search radius size, depth, and seabed mud burial.',
      'Object weight dictating lift bags vs. crane mobilization.',
    ],
    surveyReqVi: [
      'Tọa độ hoặc mốc vị trí rơi, hình ảnh mẫu thiết bị tương tự và trọng lượng ước tính.',
    ],
    surveyReqEn: [
      'Last known drop position, reference photo of item, and estimated weight.',
    ],
    tagsVi: ['Trục vớt thiết bị dưới nước', 'Vớt mỏ neo tàu', 'Tìm kiếm dưới nước'],
    tagsEn: ['Equipment recovery diving', 'Anchor recovery'],
    image: MARITIME_IMAGES.salvageLiftbags,
  },
  {
    id: 'truc-vot-vat-can-duoi-nuoc',
    groupId: 'dich-vu-truc-vot',
    slug: 'truc-vot-vat-can-duoi-nuoc',
    nameVi: 'Trục vớt vật cản dưới nước',
    nameEn: 'Underwater Obstacle Removal',
    seoTitleVi: 'Trục vớt và thanh thải vật cản dưới nước | Lặn Nam Dương',
    seoTitleEn: 'Underwater Obstacle & Debris Removal | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn khảo sát, cắt tháo và trục vớt vật cản dưới nước: cọc gãy, khối bê tông, cáp thép cũ gây cản trở luồng tàu hoặc thi công.',
    metaDescEn:
      'Underwater survey, cutting, and removal of submerged obstacles such as broken piles, concrete blocks, and old steel cables blocking channels or piling.',
    shortDescVi: 'Giải phóng cọc cũ gãy ngầm, khối bê tông, thân cây lớn hoặc rác công nghiệp cản trở khu vực quay trở tàu và mặt bằng thi công.',
    shortDescEn: 'Clearing broken submerged piles, concrete debris, sunken logs, and heavy scrap obstructing vessel turning basins or construction sites.',
    overviewVi:
      'Vật cản ngầm là nguyên nhân trực tiếp gây hư hỏng mũi khoan cọc nhồi, cong vênh cừ thép hoặc va chạm chân vịt tàu khi ra vào bến. Nam Dương kết hợp khảo sát, cắt chia nhỏ (nếu cần) và trục vớt đưa vật cản lên bờ xử lý.',
    overviewEn:
      'Submerged obstructions damage piling augers, bend sheet piles, and foul ship propellers at berth approaches. We locate, section-cut where required, and hoist debris clear of the project zone.',
    casesVi: [
      'Thanh thải đầu cọc bê tông/cọc thép gãy ngầm trước khi thi công cầu cảng mới.',
      'Dọn dẹp cáp thép, xích cũ và khối đá/bê tông tại vùng nước trước bến.',
      'Giải phóng vật cản mắc kẹt tại cửa cống thủy lợi hoặc hố bơm.',
    ],
    casesEn: [
      'Removing broken old concrete or steel piles ahead of new marine piling.',
      'Clearing discarded wire ropes, chains, and debris from berth pockets.',
      'Removing heavy obstructions jammed at sluice gates or pump intakes.',
    ],
    scopeVi: [
      'Định vị từng vật cản và đánh giá kích thước, liên kết với nền đất.',
      'Cắt tách kết cấu quá khổ bằng thiết bị cắt thủy lực hoặc cắt nhiệt dưới nước.',
      'Móc cáp cẩu đưa toàn bộ vật cản lên sà lan tập kết.',
    ],
    scopeEn: [
      'Locate each obstacle and assess its embedment and size.',
      'Cut oversized structures underwater into manageable lift sections.',
      'Rig and hoist all cleared debris onto disposal barge.',
    ],
    processVi: [
      'Rà soát khu vực theo tuyến mặt bằng được chủ đầu tư khoanh vùng.',
      'Báo cáo số lượng, chủng loại vật cản phát hiện để chốt phương án xử lý.',
      'Tiến hành cắt/móc cáp và cẩu thu hồi từng vật cản.',
      'Lặn kiểm tra lại mặt bằng sạch sau thanh thải để bàn giao.',
    ],
    processEn: [
      'Sweep the designated project footprint systematically.',
      'Log obstacle count and dimensions to confirm removal plan.',
      'Cut/rig and hoist each obstruction out of the water.',
      'Perform final verification sweep to certify clear seabed.',
    ],
    pricingFactorsVi: [
      'Số lượng vật cản, vật liệu (gỗ, bê tông, thép) và độ sâu chôn lấp.',
      'Nhu cầu cắt chia nhỏ dưới nước và phương tiện cẩu/vận chuyển thải bỏ.',
    ],
    pricingFactorsEn: [
      'Obstacle count, material (timber, concrete, steel), and mud embedment.',
      'Underwater sectioning needs and barge/crane haulage.',
    ],
    surveyReqVi: [
      'Ranh giới khu vực cần làm sạch và cao độ đáy thiết kế cần đạt.',
    ],
    surveyReqEn: [
      'Site boundary coordinates and target clearance elevation.',
    ],
    tagsVi: ['Xử lý vật cản dưới nước', 'Trục vớt vật cản', 'Thanh thải luồng lạch'],
    tagsEn: ['Underwater obstacle removal', 'Berth pocket clearance'],
    image: MARITIME_IMAGES.industrialDiving,
  },
  {
    id: 'khao-sat-hien-trang-phuc-vu-truc-vot',
    groupId: 'dich-vu-truc-vot',
    slug: 'khao-sat-hien-trang-phuc-vu-truc-vot',
    nameVi: 'Khảo sát hiện trạng phục vụ trục vớt',
    nameEn: 'Pre-Salvage Condition Survey',
    seoTitleVi: 'Khảo sát hiện trạng phục vụ trục vớt tàu & công trình | Lặn Nam Dương',
    seoTitleEn: 'Pre-Salvage Underwater Survey | Nam Duong Diving Services',
    metaDescVi:
      'Lặn khảo sát đo đạc hiện trạng tàu đắm hoặc vật chìm để lập phương án kỹ thuật và dự toán chi phí trục vớt chính xác.',
    metaDescEn:
      'Dedicated underwater reconnaissance of sunken vessels or debris to build accurate salvage engineering plans and cost estimates.',
    shortDescVi: 'Đánh giá tư thế nằm, mức độ hư hỏng, lỗ thủng và độ lún bùn của tàu/thiết bị chìm làm cơ sở lập phương án trục vớt.',
    shortDescEn: 'Assessing wreck attitude, hull breaches, mud suction depth, and rigging points as the basis for salvage engineering.',
    overviewVi:
      'Không thể lập dự toán trục vớt chính xác khi chưa biết tàu chìm đang nằm nghiêng bao nhiêu độ, đáy sông lún bùn ra sao hoặc khoang nào bị rách. Khảo sát hiện trạng phục vụ trục vớt là bước đầu tiên giúp chủ phương tiện có phương án khả thi và kiểm soát rủi ro.',
    overviewEn:
      'Reliable salvage planning is impossible without knowing the wreck angle, mud penetration, and compartment damage. Our pre-salvage survey gives owners and insurers factual data to build a feasible recovery plan.',
    casesVi: [
      'Đánh giá tàu/sà lan vừa bị chìm để trình phương án trục vớt cho cảng vụ.',
      'Kiểm tra mức độ nguyên vẹn của hàng hóa và két nhiên liệu trên tàu đắm.',
      'Xác định điểm móc cáp nâng và chiều dài cáp cần thiết trước khi điều cẩu.',
    ],
    casesEn: [
      'Rapid wreck assessment to submit salvage plans to port authorities.',
      'Inspecting cargo state and fuel tank vent/valve closures on sunken hulls.',
      'Measuring sling paths and rigging geometry prior to crane mobilization.',
    ],
    scopeVi: [
      'Đo góc nghiêng dọc/ngang, cao độ đỉnh tàu và độ sâu đáy quanh xác tàu.',
      'Kiểm tra các vết rách tôn vỏ, cửa hầm hàng và van thông két dầu.',
      'Ghi hình CCTV và vẽ sơ đồ hiện trạng phục vụ thiết kế trục vớt.',
    ],
    scopeEn: [
      'Measure list/trim angles, highest wreck point, and surrounding seabed depth.',
      'Inspect hull fractures, hatch covers, and fuel tank valve integrity.',
      'Record CCTV footage and produce schematic wreck condition drawings.',
    ],
    processVi: [
      'Định vị vị trí xác tàu/vật chìm và thiết lập phao cảnh báo an toàn.',
      'Thợ lặn tiếp cận theo dây dẫn, đo đạc và quay phim toàn bộ chu vi.',
      'Phân tích dữ liệu hiện trường cùng kỹ sư trục vớt.',
      'Bàn giao báo cáo hiện trạng và đề xuất sơ bộ các phương án trục vớt khả thi.',
    ],
    processEn: [
      'Pinpoint wreck position and deploy surface warning buoys.',
      'Conduct perimeter dive inspection with measurement and video.',
      'Analyze field measurements with salvage engineers.',
      'Deliver condition report and preliminary salvage options.',
    ],
    pricingFactorsVi: [
      'Độ sâu, dòng chảy tại hiện trường và mức độ phức tạp tiếp cận bên trong khoang.',
      'Thời gian huy động di chuyển đến vị trí tàu chìm.',
    ],
    pricingFactorsEn: [
      'Water depth, current velocity, and internal penetration constraints.',
      'Transit distance to the wreck location.',
    ],
    surveyReqVi: [
      'Vị trí tọa độ, thông số kích thước ban đầu của phương tiện/vật bị chìm.',
    ],
    surveyReqEn: [
      'Wreck coordinates and basic dimensions/specifications of the sunken asset.',
    ],
    tagsVi: ['Khảo sát phục vụ trục vớt', 'Khảo sát tàu chìm', 'Chi phí trục vớt tàu chìm'],
    tagsEn: ['Pre-salvage survey', 'Wreck condition inspection'],
    image: MARITIME_IMAGES.marineSalvage,
  },

  // GROUP 05: DỊCH VỤ CẢNG BIỂN (4)
  {
    id: 'khao-sat-ket-cau-cau-cang',
    groupId: 'dich-vu-cang-bien',
    slug: 'khao-sat-ket-cau-cau-cang',
    nameVi: 'Khảo sát kết cấu cầu cảng',
    nameEn: 'Port & Jetty Structure Survey',
    seoTitleVi: 'Khảo sát kết cấu cầu cảng dưới nước | Lặn Nam Dương',
    seoTitleEn: 'Port & Jetty Underwater Survey | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn khảo sát kết cấu cầu cảng: kiểm tra dầm mũ, bản mặt dưới cầu, kè gầm bến, đệm va và hiện tượng xói lở trước bến.',
    metaDescEn:
      'Underwater inspection of port piers, soffits, under-wharf slopes, fenders, and berth-pocket scour for maritime terminals.',
    shortDescVi: 'Kiểm tra hiện trạng dầm, bản bê tông mặt dưới, mái kè gầm cầu cảng và mức độ xói lở địa hình đáy khu vực neo đậu tàu.',
    shortDescEn: 'Evaluating under-deck concrete beams, revetment slopes beneath wharves, and berth-front scour conditions.',
    overviewVi:
      'Hoạt động cập cầu của tàu tải trọng lớn và dòng chảy chân vịt liên tục tạo áp lực lên kết cấu cầu cảng và nền đất trước bến. Khảo sát định kỳ giúp ban quản lý cảng kiểm soát an toàn khai thác bến.',
    overviewEn:
      'Vessel berthing impacts and propeller wash continuously stress pier structures and berth slopes. Periodic underwater surveys help port operators maintain safe terminal operations.',
    casesVi: [
      'Kiểm tra định kỳ cầu cảng tổng hợp, cảng container và bến chuyên dùng.',
      'Đánh giá kết cấu cầu cảng sau sự cố tàu va chạm mạnh vào bến.',
      'Khảo sát hiện trạng trước khi nạo vét trước bến hoặc nâng cấp tải trọng cầu.',
    ],
    casesEn: [
      'Periodic structural audits for general cargo, container, and bulk terminals.',
      'Post-berthing-incident structural inspection of piers and dolphins.',
      'Baseline surveys prior to berth dredging or wharf capacity upgrades.',
    ],
    scopeVi: [
      'Kiểm tra tình trạng nứt, bong tróc bê tông hoặc lộ thép ở mặt dưới dầm và đài cọc.',
      'Đo mức độ xói lở mái kè đá hộc/bêtông dưới gầm cầu cảng.',
      'Lập sơ đồ vị trí các điểm bất thường kèm hình ảnh và video chi tiết.',
    ],
    scopeEn: [
      'Inspect concrete cracking, spalling, or exposed rebar on soffits and pile caps.',
      'Check armor-rock slope stability and scour under the wharf deck.',
      'Map defect coordinates with annotated photos and video files.',
    ],
    processVi: [
      'Thu thập bản vẽ mặt bằng hàng cọc và phối hợp lịch trống cầu bến với điều độ cảng.',
      'Phân tuyến khảo sát theo từng phân đoạn hàng cọc (Bent/Pier).',
      'Thợ lặn ghi nhận và quay video truyền trực tiếp lên bàn giám sát.',
      'Bàn giao báo cáo tổng hợp tình trạng cầu cảng cho ban quản lý.',
    ],
    processEn: [
      'Review pile-bent layouts and coordinate berth downtime with port dispatch.',
      'Organize dive sweeps systematically by pier bent numbers.',
      'Record observations and live topside video along each span.',
      'Deliver consolidated structural inspection report to port management.',
    ],
    pricingFactorsVi: [
      'Chiều dài cầu cảng (mét dài) và số lượng phân đoạn hàng cọc cần khảo sát.',
      'Lịch trống tàu cập bến cho phép thao tác ban ngày hay ngoài giờ.',
    ],
    pricingFactorsEn: [
      'Quay length (linear meters) and number of pile bents.',
      'Berth vessel schedule dictating daytime or off-peak dive windows.',
    ],
    surveyReqVi: [
      'Bản vẽ mặt bằng cầu cảng và lịch tàu dự kiến tại cầu bến cần kiểm tra.',
    ],
    surveyReqEn: [
      'Jetty layout plan and projected vessel berthing schedule.',
    ],
    tagsVi: ['Khảo sát cầu cảng', 'Kiểm tra cầu cảng', 'Dịch vụ cảng biển'],
    tagsEn: ['Jetty structure survey', 'Port underwater inspection'],
    image: MARITIME_IMAGES.portHarbor,
  },
  {
    id: 'kiem-tra-he-thong-coc',
    groupId: 'dich-vu-cang-bien',
    slug: 'kiem-tra-he-thong-coc',
    nameVi: 'Kiểm tra hệ thống cọc',
    nameEn: 'Port Pile Inspection',
    seoTitleVi: 'Kiểm tra hệ thống cọc thép & bê tông cầu cảng | Lặn Nam Dương',
    seoTitleEn: 'Marine Pile Underwater Inspection | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn kiểm tra hệ thống cọc ống thép, cọc bê tông ly tâm, cọc cừ cảng biển: đánh giá ăn mòn, nứt vỡ và đo độ dày thép.',
    metaDescEn:
      'Underwater inspection of steel pipe piles, spun concrete piles, and sheet-pile quay walls for corrosion, cracks, and ultrasonic thickness.',
    shortDescVi: 'Kiểm tra toàn diện từng cây cọc thép hoặc bê tông từ vùng dao động mực nước xuống sát đáy bùn, kết hợp đo chiều dày còn lại (nếu yêu cầu).',
    shortDescEn: 'Point-by-point inspection of steel and concrete piles from splash zone to mudline, including ultrasonic wall thickness checks.',
    overviewVi:
      'Hệ thống cọc là bộ phận chịu lực chính của cầu cảng nhưng phần lớn chiều dài nằm dưới mực nước và chịu ăn mòn mạnh nhất ở vùng triều – vùng ngập nước. Kiểm tra chi tiết từng hàng cọc giúp phát hiện sớm vị trí rỉ thủng hoặc nứt gãy.',
    overviewEn:
      'Piles form the primary load-bearing backbone of any wharf, with the highest corrosion and mechanical wear occurring in splash and submerged zones. Individual pile checks detect early section loss or structural cracks.',
    casesVi: [
      'Kiểm tra ăn mòn cọc ống thép, lớp bọc chống ăn mòn và anode gắn trên cọc.',
      'Kiểm tra vết nứt vòng, sứt mẻ bê tông trên cọc bê tông cốt thép.',
      'Đo kiểm chiều dày thành thép cọc bằng đầu đo siêu âm dưới nước.',
    ],
    casesEn: [
      'Assessing corrosion, protective wraps, and anodes on steel pipe piles.',
      'Inspecting circumferential cracking or spalling on concrete piles.',
      'Ultrasonic thickness gauging on submerged steel pile walls.',
    ],
    scopeVi: [
      'Cạo sạch lớp hàu hà theo vành đai tại các cao độ chuẩn (trên, giữa, sát đáy).',
      'Đo chu vi/độ sâu rỗ ăn mòn hoặc đo chiều dày thép tại điểm quy định.',
      'Đánh mã số từng cọc trên hồ sơ quay chụp để tiện theo dõi qua các năm.',
    ],
    scopeEn: [
      'Circumferential marine-growth cleaning at upper, mid, and mudline elevations.',
      'Pitting depth gauging or ultrasonic wall thickness reading at marked bands.',
      'Indexing every pile ID in video/photo logs for year-on-year tracking.',
    ],
    processVi: [
      'Thống nhất sơ đồ đánh số hàng cọc (ví dụ: Hàng A–D, Cọc 1–30).',
      'Làm sạch băng đai kiểm tra và thực hiện đo đạc, quay video từng cọc.',
      'Tổng hợp bảng dữ liệu từng cọc (mã cọc, cao độ, tình trạng, số đo).',
      'Bàn giao báo cáo và tư vấn sơ bộ hạng mục cần bảo trì hoặc bọc cọc.',
    ],
    processEn: [
      'Confirm pile grid numbering (e.g., Row A–D, Pile 1–30).',
      'Clean inspection bands and execute measurements and video per pile.',
      'Compile structured data table (pile ID, elevation, condition, readings).',
      'Deliver report with preliminary maintenance or jacketing notes.',
    ],
    pricingFactorsVi: [
      'Tổng số lượng cọc, đường kính/tiết diện cọc và độ dày lớp hàu bám.',
      'Số điểm đo siêu âm trên mỗi cây cọc và chiều sâu nước tại chân cọc.',
    ],
    pricingFactorsEn: [
      'Total pile count, pile diameter, and density of marine biofouling.',
      'Number of ultrasonic readings per pile and water depth.',
    ],
    surveyReqVi: [
      'Mặt bằng định vị cọc (Piling plan) và loại kết cấu cọc (thép hay bê tông).',
    ],
    surveyReqEn: [
      'Piling layout plan and pile structural type (steel pipe, H-pile, or concrete).',
    ],
    tagsVi: ['Kiểm tra hệ thống cọc', 'Đo chiều dày cọc thép', 'Kiểm tra cọc cầu cảng'],
    tagsEn: ['Port pile inspection', 'Submerged pile thickness survey'],
    image: MARITIME_IMAGES.portHarbor,
  },
  {
    id: 'bao-duong-phao-va-xich-neo',
    groupId: 'dich-vu-cang-bien',
    slug: 'bao-duong-phao-va-xich-neo',
    nameVi: 'Bảo dưỡng phao và xích neo',
    nameEn: 'Buoy & Mooring Chain Maintenance',
    seoTitleVi: 'Bảo dưỡng phao tiêu, phao neo và xích neo dưới nước | Lặn Nam Dương',
    seoTitleEn: 'Buoy & Mooring Chain Maintenance | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn kiểm tra, đo độ mòn mắt xích, thay ma ní, vệ sinh phao và bảo dưỡng hệ thống neo đậu phao tiêu, phao buộc tàu.',
    metaDescEn:
      'Underwater inspection, chain link wear measurement, shackle replacement, and maintenance for navigation buoys and mooring systems.',
    shortDescVi: 'Kiểm tra độ mòn xích neo, ma ní, khớp xoay (swivel), rùa neo dưới đáy biển và vệ sinh làm sạch thân phao neo đậu.',
    shortDescEn: 'Checking chain link wear, shackles, swivels, and seabed sinkers plus cleaning hull growth on navigation and mooring buoys.',
    overviewVi:
      'Hệ thống phao báo hiệu luồng và phao buộc tàu làm việc liên tục dưới tác động của sóng gió và thủy triều khiến các mắt xích và ma ní dễ bị mài mòn tại điểm tiếp xúc. Kiểm tra định kỳ dưới nước giúp phát hiện kịp thời vị trí mòn quá giới hạn trước khi xảy ra sự cố trôi phao.',
    overviewEn:
      'Navigation and mooring buoys experience continuous cyclic motion from waves and tides, accelerating wear at chain links, swivels, and shackles. Periodic diver inspection prevents unexpected mooring failure and buoy drift.',
    casesVi: [
      'Kiểm tra độ mòn đường kính mắt xích neo và độ rơ khớp xoay dưới nước.',
      'Thay thế ma ní, chốt an toàn hoặc bổ sung anode gắn trên phao thép.',
      'Cạo hà bám phần chìm của phao neo và kiểm tra vị trí rùa neo đáy biển.',
    ],
    casesEn: [
      'Calipers measurement of chain link diameter wear and swivel play.',
      'Replacing worn shackles, split pins, or depleted anodes on steel buoys.',
      'Cleaning underwater fouling on buoy bodies and verifying sinker block posture.',
    ],
    scopeVi: [
      'Lặn kiểm tra dọc tuyến xích từ đáy phao đến rùa neo dưới đáy.',
      'Làm sạch và đo kích thước các mắt xích tại vùng mài mòn lớn nhất.',
      'Thay thế phụ kiện nối dưới nước hoặc phối hợp tàu cẩu kéo xích bảo dưỡng.',
    ],
    scopeEn: [
      'Follow mooring chain from buoy underside down to seabed sinker block.',
      'Clean and caliper-measure links in high-wear touch-down zones.',
      'Replace submerged shackles or assist crane barge during chain recovery.',
    ],
    processVi: [
      'Tiếp nhận tọa độ các phao và thông số kích thước xích/rùa neo.',
      'Lặn kiểm tra theo từng phao, đo đường kính xích và ghi hình cận cảnh.',
      'Thay ma ní/anode hoặc đánh dấu đoạn xích cần thay thế trên mặt nước.',
      'Bàn giao hồ sơ kiểm tra kèm số đo thực tế từng vị trí phao.',
    ],
    processEn: [
      'Collect buoy coordinates and mooring chain specifications.',
      'Dive along each mooring riser, caliper-check links, and film joints.',
      'Swap worn shackles/anodes or tag chain sections for topside replacement.',
      'Deliver buoy-by-buoy inspection log with measured link diameters.',
    ],
    pricingFactorsVi: [
      'Số lượng phao, độ sâu mực nước và khoảng cách di chuyển từ bờ đến tuyến phao.',
      'Khối lượng phụ kiện (ma ní, xích, anode) cần thay thế thực tế.',
    ],
    pricingFactorsEn: [
      'Number of buoys, water depth, and offshore transit distance.',
      'Quantity of shackles, chain segments, or anodes replaced.',
    ],
    surveyReqVi: [
      'Danh sách vị trí phao, bản vẽ hệ thống neo và kích thước xích đang sử dụng.',
    ],
    surveyReqEn: [
      'Buoy coordinate list, mooring schematic, and nominal chain diameter.',
    ],
    tagsVi: ['Bảo dưỡng phao neo', 'Kiểm tra xích neo dưới nước', 'Phao báo hiệu hàng hải'],
    tagsEn: ['Buoy maintenance', 'Mooring chain inspection'],
    image: MARITIME_IMAGES.buoyMooring,
  },
  {
    id: 'sua-chua-cong-trinh-cang',
    groupId: 'dich-vu-cang-bien',
    slug: 'sua-chua-cong-trinh-cang',
    nameVi: 'Sửa chữa công trình cảng',
    nameEn: 'Port Infrastructure Repair',
    seoTitleVi: 'Sửa chữa công trình cảng biển dưới nước | Lặn Nam Dương',
    seoTitleEn: 'Port Infrastructure Underwater Repair | Nam Duong Diving Services',
    metaDescVi:
      'Thi công sửa chữa công trình cảng biển dưới nước: xử lý cọc hư hỏng, lắp đệm va tàu, hàn gia cố thang cảng và gia cố chân kè.',
    metaDescEn:
      'Underwater repair of port facilities: damaged pile remediation, fender mounting, ladder replacement, and berth-apron stabilization.',
    shortDescVi: 'Khắc phục hư hỏng cọc cầu cảng, thay thế phụ kiện bến tàu (đệm va, thang lên xuống, bích neo) và gia cố chân kè bảo vệ.',
    shortDescEn: 'Repairing damaged wharf piles, replacing submerged fender hardware and ladders, and reinforcing berth revetments.',
    overviewVi:
      'Trong quá trình khai thác cảng, các va chạm tàu hoặc tác động ăn mòn lâu năm gây hư hỏng cục bộ ở đệm va, hệ thống thang bến, thanh giằng và cọc cảng. Việc sửa chữa nhanh chóng tại chỗ giúp bến cảng duy trì năng lực tiếp nhận tàu an toàn.',
    overviewEn:
      'Berthing impacts and long-term marine corrosion cause localized damage to fenders, quay ladders, pile bracing, and revetments. Targeted underwater repairs restore safe terminal capacity without extended berth closures.',
    casesVi: [
      'Thay thế xích treo đệm va, bu lông liên kết đệm cao su bị đứt dưới mực nước.',
      'Gia cố hoặc thay mới thang thép lên xuống bến cảng vùng ngập nước.',
      'Bọc bảo vệ cọc cảng, chèn bao vữa xử lý hố xói chân tường kè.',
    ],
    casesEn: [
      'Replacing parted fender chains and submerged rubber-fender anchor bolts.',
      'Reinforcing or replacing corroded steel berth ladders below waterline.',
      'Jacketing eroded piles and placing grout bags into quay-wall scour pockets.',
    ],
    scopeVi: [
      'Khảo sát chi tiết hạng mục hư hỏng và đo đạc kích thước chế tạo phụ kiện.',
      'Gia công trước kết cấu trên bờ để rút ngắn thời gian thao tác dưới nước.',
      'Lắp đặt, hàn hoặc bơm vữa gia cố dưới nước và nghiệm thu hoàn thành.',
    ],
    scopeEn: [
      'Detailed defect measurement for accurate topside pre-fabrication.',
      'Pre-fabricating brackets and hardware on shore to speed underwater work.',
      'Submerged installation, welding, or grouting followed by inspection.',
    ],
    processVi: [
      'Khảo sát hiện trạng và chốt bản vẽ chi tiết sửa chữa với kỹ sư cảng.',
      'Chuẩn bị vật tư, thiết bị và xin phép thi công khu vực cầu bến.',
      'Triển khai lắp đặt/sửa chữa trong khung giờ không có tàu cập.',
      'Nghiệm thu hình ảnh hoàn thiện và bàn giao đưa bến vào khai thác.',
    ],
    processEn: [
      'Survey damage and agree repair details with port engineering team.',
      'Prepare materials and obtain berth work permit.',
      'Execute underwater repair during scheduled berth windows.',
      'Complete visual sign-off and return berth to service.',
    ],
    pricingFactorsVi: [
      'Loại hạng mục sửa chữa, yêu cầu vật tư thép không gỉ/vữa biển đi kèm.',
      'Thời lượng thi công và điều kiện sóng gió, dòng chảy tại cầu bến.',
    ],
    pricingFactorsEn: [
      'Scope of repair and marine-grade hardware/grout material costs.',
      'Execution hours and local wave/current conditions.',
    ],
    surveyReqVi: [
      'Mô tả vị trí hạng mục hư hỏng tại cầu cảng và lịch trống bến dự kiến.',
    ],
    surveyReqEn: [
      'Location of damaged berth hardware and available maintenance window.',
    ],
    tagsVi: ['Sửa chữa công trình cảng', 'Thay đệm va cầu cảng', 'Gia cố cầu cảng'],
    tagsEn: ['Port repair', 'Fender chain replacement'],
    image: MARITIME_IMAGES.portHarbor,
  },

  // GROUP 06: DỊCH VỤ DẦU KHÍ VÀ NĂNG LƯỢNG (4)
  {
    id: 'khao-sat-cong-trinh-ngoai-khoi',
    groupId: 'dich-vu-dau-khi-va-nang-luong',
    slug: 'khao-sat-cong-trinh-ngoai-khoi',
    nameVi: 'Khảo sát công trình ngoài khơi',
    nameEn: 'Offshore Structure Survey',
    seoTitleVi: 'Lặn khảo sát công trình ngoài khơi – Đánh giá kết cấu biển | Lặn Nam Dương',
    seoTitleEn: 'Offshore Structure Underwater Survey | Nam Duong Diving Services',
    metaDescVi:
      'Hỗ trợ lặn khảo sát kết cấu công trình ngoài khơi, kiểm tra chân đế, ống đứng (riser), anode và mức độ hà bám theo phương án được duyệt.',
    metaDescEn:
      'Commercial diving survey support for offshore structures, jacket members, risers, sacrificial anodes, and marine growth profiling.',
    shortDescVi: 'Hỗ trợ khảo sát trực quan kết cấu ngập nước vùng ven bờ và ngoài khơi, đo độ dày sinh vật bám và kiểm tra tình trạng anode.',
    shortDescEn: 'Visual inspection of submerged offshore structural members, marine growth thickness profiling, and sacrificial anode checks.',
    overviewVi:
      'Công trình ngoài khơi vận hành trong điều kiện sóng gió khắc nghiệt cần được theo dõi độ dày lớp sinh vật bám, tình trạng mối hàn nút ống và hệ thống bảo vệ catốt. Nam Dương sẵn sàng trao đổi năng lực nhân sự và phương án phối hợp cho các hạng mục phù hợp.',
    overviewEn:
      'Offshore structures operate under demanding marine loads and require periodic monitoring of marine growth thickness, structural nodes, and cathodic protection. We coordinate staffing and technical procedures aligned with operator requirements.',
    casesVi: [
      'Khảo sát độ dày lớp hà bám trên ống chân đế và ống đứng vùng nước nông/trung bình.',
      'Kiểm tra ngoại quan mối nối ống đứng, kẹp ống và anode bảo vệ.',
      'Ghi hình CCTV phục vụ đánh giá kỹ thuật của nhà thầu chính.',
    ],
    casesEn: [
      'Measuring marine growth thickness on shallow/mid-water jacket legs and risers.',
      'Visual checks of riser clamps, J-tubes, and sacrificial anodes.',
      'Providing live topside CCTV documentation for operator engineers.',
    ],
    scopeVi: [
      'Thực hiện theo quy trình an toàn ngoài khơi và chỉ dẫn kỹ thuật của tổng thầu/chủ đầu tư.',
      'Đo kích thước lớp hà, kiểm tra ngoại quan kết cấu và ghi hình.',
      'Báo cáo đầy đủ các thông số thu thập được sau mỗi ca lặn.',
    ],
    scopeEn: [
      'Operating strictly under operator offshore safety and dive procedures.',
      'Marine growth gauging, visual member checks, and video logging.',
      'Submitting structured post-dive inspection logs.',
    ],
    processVi: [
      'Tiếp nhận yêu cầu kỹ thuật, độ sâu làm việc và yêu cầu chứng chỉ/hồ sơ dự án.',
      'Đánh giá khả năng đáp ứng thiết bị, tàu hỗ trợ và lập biện pháp an toàn.',
      'Phối hợp triển khai theo lịch trình tàu dịch vụ ngoài khơi.',
      'Bàn giao dữ liệu quay chụp và biên bản hiện trường.',
    ],
    processEn: [
      'Review project scope, working depth, and offshore compliance criteria.',
      'Verify diving equipment spread, support vessel compatibility, and JSA.',
      'Deploy aligned with offshore marine logistics window.',
      'Hand over recorded footage and field inspection logs.',
    ],
    pricingFactorsVi: [
      'Độ sâu thao tác, loại khí thở yêu cầu và thời gian tàu dịch vụ ngoài khơi.',
      'Các yêu cầu kiểm định thiết bị và quy trình an toàn đặc thù của chủ đầu tư.',
    ],
    pricingFactorsEn: [
      'Working depth, breathing gas specification, and offshore vessel days.',
      'Client-specific equipment audit and safety compliance protocols.',
    ],
    surveyReqVi: [
      'Tài liệu phạm vi công việc (SOW), độ sâu mục tiêu và điều kiện tàu hỗ trợ.',
    ],
    surveyReqEn: [
      'Project Scope of Work (SOW), target depth, and diving platform availability.',
    ],
    tagsVi: ['Khảo sát công trình ngoài khơi', 'Lặn ngoài khơi', 'Offshore diving survey'],
    tagsEn: ['Offshore survey diving', 'Jacket inspection'],
    image: MARITIME_IMAGES.offshoreEnergy,
  },
  {
    id: 'kiem-tra-duong-ong-duoi-bien',
    groupId: 'dich-vu-dau-khi-va-nang-luong',
    slug: 'kiem-tra-duong-ong-duoi-bien',
    nameVi: 'Kiểm tra đường ống dưới biển',
    nameEn: 'Subsea Pipeline Inspection',
    seoTitleVi: 'Kiểm tra đường ống dưới biển vùng ven bờ & ngoài khơi | Lặn Nam Dương',
    seoTitleEn: 'Subsea Pipeline Underwater Inspection | Nam Duong Diving Services',
    metaDescVi:
      'Dịch vụ lặn kiểm tra đường ống dưới biển, ống dẫn sản phẩm gần bờ, vùng tiếp bờ (shore approach), phát hiện hẫng đáy và hư hỏng lớp bọc.',
    metaDescEn:
      'Underwater inspection of nearshore and subsea pipelines, shore approaches, free-span detection, and concrete weight-coating checks.',
    shortDescVi: 'Kiểm tra tuyến ống dẫn biển khu vực tiếp bờ và vùng nước phù hợp để phát hiện hẫng đáy (free span), xói lở hoặc hư hỏng lớp bọc bảo vệ.',
    shortDescEn: 'Inspecting shore-approach and shallow-water subsea pipelines for free spans, seabed scour, and coating damage.',
    overviewVi:
      'Đoạn đường ống tiếp bờ và vùng nước nông thường chịu tác động mạnh của sóng vỡ và biến động bãi cát, dễ phát sinh đoạn hẫng đáy hoặc va chạm từ neo tàu. Kiểm tra trực tiếp bằng thợ lặn giúp xác định chính xác chiều dài đoạn hẫng và tình trạng anode vòng.',
    overviewEn:
      'Shore-approach and shallow subsea pipelines face strong wave action and shifting seabed sediment, increasing risk of free spans or anchor drag damage. Diver inspection measures span lengths and bracelet anode condition accurately.',
    casesVi: [
      'Kiểm tra định kỳ tuyến ống dẫn nhiên liệu/nước làm mát vùng tiếp bờ.',
      'Xác minh bất thường phát hiện từ kết quả đo sonar quét sườn (Side Scan Sonar).',
      'Kiểm tra độ kín và trạng thái bao bảo vệ, gối đỡ tuyến ống dưới biển.',
    ],
    casesEn: [
      'Periodic checks of shore-approach fuel or cooling pipelines.',
      'Ground-truthing anomalies detected by side-scan or multibeam sonar.',
      'Inspecting pipeline protection mattresses, clamps, and bracelet anodes.',
    ],
    scopeVi: [
      'Đo chiều cao và chiều dài đoạn ống bị hẫng đáy (free span).',
      'Kiểm tra vết nứt lớp bê tông gia tải, tình trạng ăn mòn và anode vòng.',
      'Ghi hình toàn bộ điểm kiểm tra kèm tọa độ định vị trên mặt nước.',
    ],
    scopeEn: [
      'Measure free-span gap height and unsupported length.',
      'Inspect concrete weight coating integrity and bracelet anodes.',
      'Record geotagged video of anomalies alongside topside survey positioning.',
    ],
    processVi: [
      'Nhận tọa độ tuyến ống (KP) và bản đồ điểm cần xác minh.',
      'Thả phao đánh dấu điểm lặn và phối hợp tàu hỗ trợ giữ vị trí.',
      'Thợ lặn kiểm tra dọc theo ống, đo kích thước và mô tả qua hệ thống liên lạc.',
      'Bàn giao video, ảnh chụp và số liệu đo đạc theo từng điểm KP.',
    ],
    processEn: [
      'Receive pipeline alignment coordinates (KP list) and target anomalies.',
      'Deploy marker buoys and position dive support vessel.',
      'Diver tracks pipeline, measures spans/defects, and logs via comms.',
      'Deliver KP-indexed video, stills, and measurement sheets.',
    ],
    pricingFactorsVi: [
      'Độ dài tuyến ống cần kiểm tra, độ sâu mực nước và khoảng cách ngoài khơi.',
      'Điều kiện sóng, dòng chảy và thời gian chờ cửa sổ thời tiết.',
    ],
    pricingFactorsEn: [
      'Pipeline inspection length, water depth, and distance from shore.',
      'Swell/current conditions and weather-standby provisions.',
    ],
    surveyReqVi: [
      'Tọa độ tuyến ống, chiều sâu thiết kế và mục đích kiểm tra cụ thể.',
    ],
    surveyReqEn: [
      'Pipeline KP coordinates, water depth profile, and inspection objectives.',
    ],
    tagsVi: ['Kiểm tra đường ống dưới biển', 'Đường ống tiếp bờ', 'Subsea pipeline inspection'],
    tagsEn: ['Subsea pipeline inspection', 'Free-span survey'],
    image: MARITIME_IMAGES.subseaPipeline,
  },
  {
    id: 'ho-tro-bao-tri-cong-trinh-dau-khi',
    groupId: 'dich-vu-dau-khi-va-nang-luong',
    slug: 'ho-tro-bao-tri-cong-trinh-dau-khi',
    nameVi: 'Hỗ trợ bảo trì công trình dầu khí',
    nameEn: 'Oil & Gas Facility Maintenance Support',
    seoTitleVi: 'Hỗ trợ lặn bảo trì công trình dầu khí & bến xuất nhập | Lặn Nam Dương',
    seoTitleEn: 'Oil & Gas Underwater Maintenance Support | Nam Duong Diving Services',
    metaDescVi:
      'Cung cấp giải pháp lặn hỗ trợ bảo trì phao SPM, bến xuất nhập xăng dầu, làm sạch hà bám kết cấu và kiểm tra hệ thống neo.',
    metaDescEn:
      'Underwater maintenance support for marine oil terminals, SPM buoys, marine fouling removal, and mooring hardware checks.',
    shortDescVi: 'Hỗ trợ các hạng mục bảo dưỡng dưới nước tại bến cảng dầu khí, phao neo tàu dầu (SPM/CBM) và kết cấu phụ trợ ngoài khơi theo quy trình an toàn.',
    shortDescEn: 'Underwater upkeep support for oil terminal jetties, mooring buoys, and auxiliary offshore structures under strict safety controls.',
    overviewVi:
      'Các bến xuất nhập xăng dầu, kho cảng hóa chất và hệ thống phao neo ngoài khơi yêu cầu bảo trì định kỳ hệ thống neo, làm sạch hà bám vùng triều và thay thế anode để duy trì vận hành liên tục và an toàn phòng chống sự cố.',
    overviewEn:
      'Marine petroleum terminals, chemical berths, and offshore mooring buoys require scheduled mooring checks, splash-zone cleaning, and cathodic anode upkeep to ensure safe continuous terminal operations.',
    casesVi: [
      'Làm sạch hà bám trên kết cấu cọc bến xuất nhập dầu và trụ neo (dolphin).',
      'Kiểm tra và hỗ trợ thay thế ma ní, xích neo phao buộc tàu chở dầu.',
      'Kiểm tra ngoại quan ống mềm dưới nước tại khu vực bến phao.',
    ],
    casesEn: [
      'Marine growth cleaning on oil jetty piles and mooring dolphins.',
      'Inspecting and assisting replacement of mooring shackles and buoy chains.',
      'Visual checks of submerged hoses at marine terminal buoys.',
    ],
    scopeVi: [
      'Thực hiện tuân thủ giấy phép làm việc (PTW) và quy định an toàn phòng cháy tại cảng dầu.',
      'Làm sạch sinh vật biển, đo kiểm phụ kiện neo và lắp đặt anode bổ sung.',
      'Phối hợp nhịp nhàng với đội bảo trì mặt nước của đơn vị vận hành.',
    ],
    scopeEn: [
      'Strict adherence to Permit-to-Work (PTW) and terminal HSE rules.',
      'Biofouling removal, mooring hardware gauging, and anode replacement.',
      'Seamless coordination with client topside maintenance teams.',
    ],
    processVi: [
      'Đánh giá rủi ro (JSA/HIRA) và thống nhất quy trình an toàn với bộ phận HSE.',
      'Kiểm tra thiết bị lặn và phân công giám sát an toàn độc lập.',
      'Triển khai bảo trì từng hạng mục theo đúng phạm vi đã cấp phép.',
      'Nghiệm thu hiện trường và hoàn tất hồ sơ đóng giấy phép làm việc.',
    ],
    processEn: [
      'Complete JSA/HIRA review and HSE alignment with terminal safety team.',
      'Inspect dive spread and designate safety standby supervision.',
      'Execute authorized maintenance tasks under active PTW.',
      'Conduct field sign-off and close out work permits.',
    ],
    pricingFactorsVi: [
      'Yêu cầu hồ sơ HSE đặc thù, vị trí bến/phao và số ngày công tác.',
      'Chủng loại vật tư bảo trì (anode, ma ní, dây cáp) trong phạm vi cung cấp.',
    ],
    pricingFactorsEn: [
      'Terminal HSE compliance requirements, offshore distance, and work duration.',
      'Included maintenance consumables and hardware.',
    ],
    surveyReqVi: [
      'Yêu cầu HSE của công trình, phạm vi hạng mục cần bảo trì và lịch dừng xuất nhập hàng.',
    ],
    surveyReqEn: [
      'Site HSE standards, maintenance task list, and terminal non-loading window.',
    ],
    tagsVi: ['Bảo trì công trình dầu khí', 'Bảo trì bến xuất nhập dầu', 'Phao neo SPM'],
    tagsEn: ['Oil & gas maintenance diving', 'Marine oil terminal support'],
    image: MARITIME_IMAGES.offshoreEnergy,
  },
  {
    id: 'ho-tro-cong-trinh-dien-gio-ngoai-khoi',
    groupId: 'dich-vu-dau-khi-va-nang-luong',
    slug: 'ho-tro-cong-trinh-dien-gio-ngoai-khoi',
    nameVi: 'Hỗ trợ công trình điện gió ngoài khơi',
    nameEn: 'Offshore Wind Energy Support',
    seoTitleVi: 'Lặn hỗ trợ công trình điện gió gần bờ & ngoài khơi | Lặn Nam Dương',
    seoTitleEn: 'Offshore Wind Underwater Support | Nam Duong Diving Services',
    metaDescVi:
      'Hỗ trợ lặn khảo sát móng trụ điện gió, kiểm tra xói lở đá bảo vệ chân trụ, ống dẫn cáp (J-tube) và làm sạch kết cấu vùng ngập nước.',
    metaDescEn:
      'Diving support for nearshore and offshore wind turbines: foundation scour checks, rock-armor inspection, J-tube surveys, and anode checks.',
    shortDescVi: 'Hỗ trợ khảo sát chân móng trụ điện gió vùng nước cạn/ngoài khơi, kiểm tra lớp đá chống xói, ống bảo vệ cáp ngầm (J-tube) và anode.',
    shortDescEn: 'Underwater surveys for wind turbine foundations, scour-protection rock layers, cable J-tubes, and cathodic protection.',
    overviewVi:
      'Các dự án điện gió gần bờ và ngoài khơi tại Việt Nam đòi hỏi theo dõi thường xuyên tình trạng xói lở quanh móng cọc đơn/chân đế, kiểm tra ống dẫn cáp ngầm và mức độ ăn mòn kết cấu. Lặn Nam Dương cung cấp giải pháp khảo sát và hỗ trợ bảo trì phù hợp điều kiện thủy văn từng vùng biển.',
    overviewEn:
      'Nearshore and offshore wind projects in Vietnam require ongoing monitoring of foundation scour protection, subsea cable entry J-tubes, and structural corrosion. We offer survey and maintenance support adapted to regional sea conditions.',
    casesVi: [
      'Kiểm tra sự dịch chuyển của lớp đá bảo vệ chống xói quanh chân trụ turbine.',
      'Khảo sát điểm cáp ngầm đi vào ống bảo vệ (J-tube / I-tube) và đệm bảo vệ cáp.',
      'Làm sạch hà bám khu vực thang cập tàu (boat landing) và kiểm tra anode.',
    ],
    casesEn: [
      'Inspecting rock-armor scour protection around monopile or jacket foundations.',
      'Surveying subsea cable J-tube/I-tube entry points and bend restrictors.',
      'Cleaning marine fouling on boat-landing ladders and checking anodes.',
    ],
    scopeVi: [
      'Quay phim kiểm tra trực quan chân trụ, khu vực cầu thang cập tàu và tuyến cáp gần trụ.',
      'Đo đạc sơ bộ chiều sâu hố xói hoặc khoảng hở cáp (nếu tiếp cận an toàn).',
      'Thay thế anode hoặc lắp đặt kẹp bảo vệ theo chỉ định kỹ thuật.',
    ],
    scopeEn: [
      'Video inspection of foundation bases, boat landings, and cable touch-down zones.',
      'Measuring localized scour pockets or exposed cable sections.',
      'Anode replacement or clamp installation per engineering specification.',
    ],
    processVi: [
      'Phối hợp lập kế hoạch tiếp cận trụ theo khung gió/sóng an toàn.',
      'Kiểm tra cô lập điện hoặc vùng an toàn hàng hải quanh turbine.',
      'Thực hiện lặn khảo sát/bảo trì kết hợp ghi hình truyền trực tiếp lên tàu.',
      'Bàn giao báo cáo theo mã số từng trụ turbine cho đơn vị vận hành.',
    ],
    processEn: [
      'Plan turbine access around safe wave and wind weather windows.',
      'Verify electrical/marine safety exclusion zones around the WTG.',
      'Conduct underwater survey or upkeep with topside live video.',
      'Deliver turbine-indexed reports to wind farm O&M team.',
    ],
    pricingFactorsVi: [
      'Số lượng trụ điện gió, khoảng cách ra khơi và chế độ tàu chở đội lặn.',
      'Điều kiện thời tiết gió mùa ảnh hưởng đến số ngày triển khai thực tế.',
    ],
    pricingFactorsEn: [
      'Number of turbine foundations, offshore distance, and CTV/support vessel logistics.',
      'Seasonal monsoon sea-state windows affecting field days.',
    ],
    surveyReqVi: [
      'Tọa độ các trụ turbine, độ sâu nước và quy định an toàn vận hành (O&M HSE) của dự án.',
    ],
    surveyReqEn: [
      'Turbine coordinates, bathymetry, and wind-farm O&M HSE procedures.',
    ],
    tagsVi: ['Hỗ trợ điện gió ngoài khơi', 'Kiểm tra móng trụ điện gió', 'Khảo sát cáp ngầm'],
    tagsEn: ['Offshore wind diving', 'Turbine foundation inspection'],
    image: MARITIME_IMAGES.offshoreEnergy,
  },
];

export function getServicesByGroup(groupId: string): ServiceDetail[] {
  return SERVICES.filter((s) => s.groupId === groupId);
}

export function getGroupById(groupId: string): ServiceGroup | undefined {
  return SERVICE_GROUPS.find((g) => g.id === groupId || g.slug === groupId);
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug || s.id === slug);
}
