import { COMPANY_INFO } from '../data/company';
import {
  AUDIT_REPORT_ITEMS,
  FAQ_ITEMS,
  HERO_SLIDES,
  NEWS_ARTICLES,
  SEO_TAGS,
} from '../data/content';
import { CURATED_SERVICE_REGION_PAGES, LOCATIONS } from '../data/locations';
import { SERVICE_GROUPS, SERVICES } from '../data/services';

/**
 * Pure TypeScript ZIP builder (Store mode, zero external dependencies)
 */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntry {
  path: string;
  content: string;
}

export function buildZipBlob(entries: ZipEntry[]): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.path);
    const dataBytes = encoder.encode(entry.content);
    const crc = crc32(dataBytes);

    // Local file header (30 bytes + name)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 flag
    lv.setUint16(8, 0, true); // compression: store
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    // Central directory header (46 bytes + name)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const blobParts: BlobPart[] = [...localParts, ...centralParts, eocd].map(
    (u8) => u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength) as ArrayBuffer,
  );
  return new Blob(blobParts, { type: 'application/zip' });
}

export function generateStandaloneCss(): string {
  return `:root{--deep-ocean:#062443;--marine-blue:#034C81;--ocean-blue:#008DC4;--cyan:#06B6D4;--ice-blue:#EAF6FC;--white:#FFFFFF;--ink:#1E3A5F;--muted:#4B6584}
*{box-sizing:border-box}html{scroll-behavior:smooth;font-family:'Be Vietnam Pro',system-ui,sans-serif;color:var(--deep-ocean);background:var(--white);overflow-x:clip}
body{margin:0;line-height:1.6;overflow-x:clip}a{color:inherit;text-decoration:none}
.container{max-width:1240px;margin:0 auto;padding:0 16px}
.topbar{background:var(--deep-ocean);color:#fff;font-size:12px;padding:8px 0}
.topbar .row{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center}
.header{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-bottom:1px solid rgba(3,76,129,.12)}
.header .row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 0;flex-wrap:wrap}
.nav{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;font-weight:600}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 16px;border-radius:8px;font-weight:600;font-size:13px;border:0;cursor:pointer;transition:.2s}
.btn-primary{background:var(--ocean-blue);color:#fff}.btn-primary:hover{background:var(--marine-blue)}
.btn-outline{background:#fff;color:var(--marine-blue);border:1px solid var(--ocean-blue)}
.hero{background:linear-gradient(135deg,#062443 0%,#034C81 60%,#008DC4 100%);color:#fff;padding:56px 0}
.hero h1{font-size:clamp(1.65rem,3.5vw,2.85rem);line-height:1.15;margin:8px 0 14px}
.section{padding:52px 0}.section-ice{background:var(--ice-blue)}.section-dark{background:var(--deep-ocean);color:#fff}
.grid{display:grid;gap:20px}.grid-3{grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}.grid-2{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.card{background:#fff;border:1px solid rgba(3,76,129,.14);border-radius:14px;padding:20px;transition:.2s}
.card:hover{border-color:var(--cyan);box-shadow:0 12px 28px -12px rgba(0,141,196,.25)}
.badge-demo{font-size:11px;font-weight:700;color:var(--ocean-blue)}
.tab-bar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.tab-btn{padding:8px 14px;border-radius:8px;border:1px solid rgba(3,76,129,.18);background:#fff;color:var(--deep-ocean);font-size:12px;font-weight:600;cursor:pointer}
.tab-btn.active{background:var(--marine-blue);color:#fff;border-color:var(--marine-blue)}
input,select,textarea{width:100%;padding:10px 12px;border:1px solid rgba(3,76,129,.22);border-radius:8px;font-size:14px;font-family:inherit}
.faq-item{background:#fff;border:1px solid rgba(3,76,129,.12);border-radius:12px;margin-bottom:10px;overflow:hidden}
.faq-q{width:100%;text-align:left;background:none;border:0;padding:15px;font-weight:700;color:var(--deep-ocean);cursor:pointer;display:flex;justify-content:space-between;gap:12px}
.faq-a{padding:0 15px 15px;color:var(--ink);font-size:14px;display:none}.faq-item.open .faq-a{display:block}
.table-wrap{overflow-x:auto;border:1px solid rgba(3,76,129,.15);border-radius:12px;background:#fff}
table{width:100%;border-collapse:collapse;font-size:12px;text-align:left}
th,td{padding:10px 12px;border-bottom:1px solid rgba(3,76,129,.1);vertical-align:top}
thead{background:var(--deep-ocean);color:#fff}
.modal-backdrop{position:fixed;inset:0;background:rgba(6,36,67,.72);display:none;align-items:center;justify-content:center;padding:16px;z-index:60}
.modal-backdrop.open{display:flex}
.modal-box{background:#fff;color:var(--deep-ocean);max-width:740px;width:100%;max-height:88vh;overflow-y:auto;border-radius:16px;padding:24px;position:relative}
.footer{background:var(--deep-ocean);color:#EAF6FC;padding:48px 0 28px;font-size:13px}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}`;
}

export function generateStandaloneHtml(inlineAssets = true): string {
  const slidesJson = JSON.stringify(
    HERO_SLIDES.map((s) => ({ titleVi: s.titleVi, titleEn: s.titleEn, descVi: s.descVi, descEn: s.descEn })),
  );
  const servicesDataJson = JSON.stringify(
    SERVICES.map((s) => ({
      slug: s.slug,
      groupId: s.groupId,
      nameVi: s.nameVi,
      nameEn: s.nameEn,
      overviewVi: s.overviewVi,
      overviewEn: s.overviewEn,
      scopeVi: s.scopeVi,
      processVi: s.processVi,
      pricingFactorsVi: s.pricingFactorsVi,
    })),
  );

  const groupsHtml = SERVICE_GROUPS.map((g) => {
    const items = SERVICES.filter((s) => s.groupId === g.id)
      .map(
        (s) =>
          `<li style="margin-bottom:4px"><a href="#dich-vu" onclick="openServiceDetail('${s.slug}');return false;" style="color:var(--marine-blue);font-weight:600">${s.nameVi} →</a></li>`,
      )
      .join('');
    return `<article class="card" data-group="${g.id}">
      <div class="badge-demo">Nhóm ${g.order}</div>
      <h3 style="margin:6px 0">${g.nameVi}</h3>
      <p style="font-size:13px;color:var(--muted)">${g.shortDescVi}</p>
      <ul style="padding-left:18px;font-size:13px;margin:12px 0">${items}</ul>
      <a class="btn btn-outline" href="#dat-lich">Đặt lịch tư vấn</a>
    </article>`;
  }).join('');

  const regionsHtml = LOCATIONS.map(
    (l) => `<article class="card" style="background:rgba(255,255,255,0.08);border-color:rgba(6,182,212,0.3);color:#fff">
      <h3 style="margin:0 0 6px">${l.nameVi}</h3>
      <p style="font-size:13px;opacity:.9;margin:0">${l.demandVi}</p>
      <p style="font-size:11px;color:#06B6D4;margin:8px 0 0">${l.scopeNoteVi}</p>
    </article>`,
  ).join('');

  const tagsHtml = SEO_TAGS.map(
    (tg) =>
      `<a href="#dich-vu" onclick="filterServicesByGroup('${tg.serviceGroupId}');return false;" style="padding:6px 12px;border-radius:8px;background:#fff;border:1px solid rgba(3,76,129,.16);font-size:12px;font-weight:600"># ${tg.name}</a>`,
  ).join('');

  const faqHtml = FAQ_ITEMS.map(
    (f, i) => `<div class="faq-item${i === 0 ? ' open' : ''}" data-faq-text="${(f.questionVi + ' ' + f.answerVi).toLowerCase().replace(/"/g, '&quot;')}">
      <button type="button" class="faq-q" onclick="this.parentElement.classList.toggle('open')">
        <span>${String(f.id).padStart(2, '0')}. ${f.questionVi}</span><span>+</span>
      </button>
      <div class="faq-a">${f.answerVi}</div>
    </div>`,
  ).join('');

  const auditRowsHtml = AUDIT_REPORT_ITEMS.map(
    (row) => `<tr>
      <td><strong>${String(row.id).padStart(2, '0')}</strong></td>
      <td><strong>${row.featureVi}</strong><br/><span style="font-size:11px;color:var(--marine-blue)">${
      row.mode === 'real' ? '● Hoạt động thực tế' : row.mode === 'hybrid' ? '◐ Chờ CMS/API' : '○ Mô phỏng Demo'
    }</span></td>
      <td>${row.statusVi}</td>
      <td>${row.issueFoundVi}</td>
      <td>${row.fixAppliedVi}</td>
      <td>${row.backendNeededVi}</td>
    </tr>`,
  ).join('');

  const styleBlock = inlineAssets
    ? `<style>${generateStandaloneCss()}</style>`
    : `<link rel="stylesheet" href="assets/css/style.css" />`;

  const scriptBlock = inlineAssets
    ? `<script>${generateStandaloneJs(slidesJson, servicesDataJson)}</script>`
    : `<script src="assets/js/app.js"></script>`;

  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lặn Nam Dương – Dịch Vụ Lặn Công Nghiệp &amp; Trục Vớt Tàu Thuyền</title>
  <meta name="description" content="${COMPANY_INFO.overviewVi}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&display=swap" rel="stylesheet" />
  ${styleBlock}
</head>
<body>
  <div class="topbar">
    <div class="container row">
      <div>Hotline: <a href="${COMPANY_INFO.hotlineHref}" style="color:#06B6D4;font-weight:700">${COMPANY_INFO.hotline}</a> · ${COMPANY_INFO.address}</div>
      <div><a href="${COMPANY_INFO.zaloUrl}" target="_blank" rel="noopener">Zalo</a> · <button type="button" onclick="toggleDemoLang()" style="background:#008DC4;color:#fff;border:0;padding:3px 10px;border-radius:4px;cursor:pointer;font-weight:600">VI / EN</button></div>
    </div>
  </div>
  <header class="header">
    <div class="container row">
      <a href="#top" style="font-weight:800;font-size:18px;color:var(--deep-ocean)">LẶN NAM DƯƠNG</a>
      <nav class="nav">
        <a href="#gioi-thieu">Giới thiệu</a>
        <a href="#dich-vu">Dịch vụ (6·24)</a>
        <a href="#khu-vuc">Khu vực</a>
        <a href="#qa">Q&amp;A</a>
        <a href="#kiem-tra-he-thong">Báo cáo QA</a>
        <a href="#dat-lich">Đặt lịch tư vấn</a>
      </nav>
      <a class="btn btn-primary" href="${COMPANY_INFO.hotlineHref}">Gọi ${COMPANY_INFO.hotline}</a>
    </div>
  </header>
  <main id="top">
    <section class="hero">
      <div class="container">
        <div style="color:#06B6D4;font-size:13px;font-weight:700">${COMPANY_INFO.brandNameEn}</div>
        <h1 id="heroTitle">${HERO_SLIDES[0].titleVi}</h1>
        <p id="heroDesc" style="max-width:720px;opacity:.92">${HERO_SLIDES[0].descVi}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
          <a class="btn btn-primary" href="#dat-lich">Đặt lịch tư vấn</a>
          <button type="button" class="btn btn-outline" onclick="nextHeroSlide()">Chuyển Slide tiếp theo →</button>
        </div>
      </div>
    </section>

    <section id="gioi-thieu" class="section">
      <div class="container grid grid-2">
        <div>
          <h2>${COMPANY_INFO.legalName}</h2>
          <p>${COMPANY_INFO.overviewVi}</p>
          <p style="color:var(--muted)">${COMPANY_INFO.directionVi}</p>
        </div>
        <div class="card" style="background:var(--ice-blue)">
          <div><strong>Mã số thuế:</strong> ${COMPANY_INFO.taxId}</div>
          <div><strong>Người đại diện:</strong> ${COMPANY_INFO.representative}</div>
          <div><strong>Địa chỉ:</strong> ${COMPANY_INFO.address}</div>
          <div><strong>Hotline:</strong> <a href="${COMPANY_INFO.hotlineHref}">${COMPANY_INFO.hotline}</a></div>
        </div>
      </div>
    </section>

    <section id="dich-vu" class="section section-ice">
      <div class="container">
        <h2>6 Nhóm Dịch Vụ Chính &amp; 24 Dịch Vụ Chi Tiết</h2>
        <div class="tab-bar" id="groupFilterBar">
          <button type="button" class="tab-btn active" onclick="filterServicesByGroup('all', this)">Tất cả (6 nhóm)</button>
          ${SERVICE_GROUPS.map(
            (g) =>
              `<button type="button" class="tab-btn" onclick="filterServicesByGroup('${g.id}', this)">${g.order}. ${g.nameVi}</button>`,
          ).join('')}
        </div>
        <div class="grid grid-3" id="servicesGrid">${groupsHtml}</div>
      </div>
    </section>

    <section id="khu-vuc" class="section section-dark">
      <div class="container">
        <h2>Khu Vực Định Hướng Phục Vụ (Local SEO)</h2>
        <div class="grid grid-3">${regionsHtml}</div>
        <div style="margin-top:28px">
          <div style="font-size:13px;font-weight:700;color:#06B6D4;margin-bottom:10px">Tags SEO chuyên ngành:</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;color:var(--deep-ocean)">${tagsHtml}</div>
        </div>
      </div>
    </section>

    <section id="dat-lich" class="section">
      <div class="container">
        <h2>Đặt Lịch Tư Vấn (Bản Demo Offline)</h2>
        <p style="font-size:13px;color:var(--marine-blue);background:var(--ice-blue);padding:12px;border-radius:8px">
          Chế độ HTML Demo: Dữ liệu chỉ lưu tạm trên trình duyệt (LocalStorage), chưa gửi đến máy chủ doanh nghiệp. Để trao đổi thực tế, vui lòng gọi ${COMPANY_INFO.hotline}.
        </p>
        <form onsubmit="submitDemoForm(event)" class="card grid grid-2">
          <input id="dName" placeholder="Họ và tên *" required />
          <input id="dPhone" placeholder="Số điện thoại *" required />
          <input id="dEmail" type="email" placeholder="Email" />
          <select id="dService">
            <option value="">-- Chọn dịch vụ quan tâm --</option>
            ${SERVICES.map((s) => `<option value="${s.nameVi}">${s.nameVi}</option>`).join('')}
          </select>
          <textarea id="dDesc" placeholder="Mô tả nhu cầu khảo sát / thi công..." style="grid-column:1/-1"></textarea>
          <button type="submit" class="btn btn-primary">GỬI YÊU CẦU TƯ VẤN</button>
          <div id="dResult" style="font-size:13px;font-weight:600;color:var(--marine-blue)"></div>
        </form>
      </div>
    </section>

    <section id="qa" class="section section-ice">
      <div class="container">
        <h2>Câu Hỏi Thường Gặp (15 Q&amp;A)</h2>
        <input id="faqFilterInput" type="search" placeholder="Tìm nhanh câu hỏi kỹ thuật..." oninput="filterFaq(this.value)" style="margin-bottom:14px;background:#fff" />
        <div id="faqList">${faqHtml}</div>
      </div>
    </section>

    <section id="kiem-tra-he-thong" class="section">
      <div class="container">
        <h2>Bảng Báo Cáo Kiểm Tra Hệ Thống &amp; Phân Biệt Thực Tế / Mô Phỏng</h2>
        <p style="font-size:13px;color:var(--muted)">Danh mục đối chiếu tính năng hoạt động thực tế trên trình duyệt và hạng mục cần kết nối Backend khi xuất bản chính thức.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Tên chức năng</th>
                <th>Trạng thái</th>
                <th>Lỗi phát hiện</th>
                <th>Nội dung đã sửa</th>
                <th>Hạng mục cần kết nối Backend</th>
              </tr>
            </thead>
            <tbody>${auditRowsHtml}</tbody>
          </table>
        </div>
      </div>
    </section>
  </main>

  <div id="srvModal" class="modal-backdrop" onclick="if(event.target===this)closeServiceModal()">
    <div class="modal-box">
      <button type="button" onclick="closeServiceModal()" style="position:absolute;top:14px;right:14px;border:0;background:var(--ice-blue);padding:6px 10px;border-radius:6px;cursor:pointer;font-weight:700">Đóng ✕</button>
      <div id="srvModalBody"></div>
    </div>
  </div>

  <footer class="footer">
    <div class="container">
      <strong>${COMPANY_INFO.legalName}</strong> · MST: ${COMPANY_INFO.taxId} · Người đại diện: ${COMPANY_INFO.representative}<br/>
      Địa chỉ: ${COMPANY_INFO.address} · Hotline: ${COMPANY_INFO.hotline}<br/>
      © <span id="yr"></span> ${COMPANY_INFO.brandName}.
    </div>
  </footer>
  ${scriptBlock}
</body>
</html>`;
}

function generateStandaloneJs(slidesJson: string, servicesDataJson: string): string {
  return `const SLIDES=${slidesJson};const SRVS=${servicesDataJson};let idx=0,lang='vi';
document.getElementById('yr').textContent=new Date().getFullYear();
function renderSlide(){const s=SLIDES[idx];document.getElementById('heroTitle').textContent=lang==='vi'?s.titleVi:s.titleEn;document.getElementById('heroDesc').textContent=lang==='vi'?s.descVi:s.descEn;}
function nextHeroSlide(){idx=(idx+1)%SLIDES.length;renderSlide();}
function toggleDemoLang(){lang=lang==='vi'?'en':'vi';renderSlide();}
function filterServicesByGroup(gid,btn){document.querySelectorAll('#servicesGrid article').forEach(function(el){el.style.display=(gid==='all'||el.dataset.group===gid)?'block':'none';});if(btn){document.querySelectorAll('#groupFilterBar .tab-btn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');}}
function filterFaq(q){const kw=(q||'').trim().toLowerCase();document.querySelectorAll('#faqList .faq-item').forEach(function(el){const txt=el.dataset.faqText||'';el.style.display=(!kw||txt.indexOf(kw)!==-1)?'block':'none';});}
function openServiceDetail(slug){const s=SRVS.find(function(x){return x.slug===slug;});if(!s)return;const body=document.getElementById('srvModalBody');body.innerHTML='<h3 style="margin-top:0;color:#062443">'+s.nameVi+'</h3><p style="font-size:14px;color:#1E3A5F">'+s.overviewVi+'</p><h4 style="margin-bottom:6px;color:#034C81">Phạm vi công việc</h4><ul style="font-size:13px;padding-left:18px">'+s.scopeVi.map(function(i){return '<li>'+i+'</li>';}).join('')+'</ul><h4 style="margin-bottom:6px;color:#034C81">Quy trình thực hiện</h4><ol style="font-size:13px;padding-left:18px">'+s.processVi.map(function(i){return '<li>'+i+'</li>';}).join('')+'</ol><p style="font-size:12px;color:#4B6584"><em>Lưu ý: Báo giá và tiến độ chính thức xác nhận sau khảo sát thực tế.</em></p><a class="btn btn-primary" href="#dat-lich" onclick="closeServiceModal()">Đặt lịch khảo sát hạng mục này</a>';document.getElementById('srvModal').classList.add('open');}
function closeServiceModal(){document.getElementById('srvModal').classList.remove('open');}
function submitDemoForm(e){e.preventDefault();const n=document.getElementById('dName').value.trim(),p=document.getElementById('dPhone').value.trim();if(!n||p.replace(/[\\s.-]/g,'').length<9){document.getElementById('dResult').textContent='Vui lòng nhập họ tên và số điện thoại hợp lệ (tối thiểu 9 số).';return;}const code='ND-DEMO-'+Math.floor(1000+Math.random()*9000);try{const arr=JSON.parse(localStorage.getItem('nd_demo_consultations_v1')||'[]');arr.unshift({requestId:code,fullName:n,phone:p,service:document.getElementById('dService').value,createdAt:new Date().toISOString()});localStorage.setItem('nd_demo_consultations_v1',JSON.stringify(arr));}catch(err){}document.getElementById('dResult').textContent='Đã lưu mã '+code+' trên trình duyệt (Chưa gửi đến doanh nghiệp). Vui lòng gọi 0788424243.';}`;
}

export function buildSourceBundleZip(): Blob {
  const slidesJson = JSON.stringify(
    HERO_SLIDES.map((s) => ({ titleVi: s.titleVi, titleEn: s.titleEn, descVi: s.descVi, descEn: s.descEn })),
  );
  const servicesDataJson = JSON.stringify(
    SERVICES.map((s) => ({
      slug: s.slug,
      groupId: s.groupId,
      nameVi: s.nameVi,
      nameEn: s.nameEn,
      overviewVi: s.overviewVi,
      overviewEn: s.overviewEn,
      scopeVi: s.scopeVi,
      processVi: s.processVi,
      pricingFactorsVi: s.pricingFactorsVi,
    })),
  );

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Thay thế https://example.com bằng tên miền chính thức trước khi xuất bản -->
  <url><loc>https://example.com/</loc></url>
  <url><loc>https://example.com/gioi-thieu/</loc></url>
  <url><loc>https://example.com/dich-vu/</loc></url>
${SERVICE_GROUPS.map((g) => `  <url><loc>https://example.com/dich-vu/${g.slug}/</loc></url>`).join('\n')}
${SERVICES.map((s) => `  <url><loc>https://example.com/dich-vu/${s.slug}/</loc></url>`).join('\n')}
${LOCATIONS.map((l) => `  <url><loc>https://example.com/khu-vuc/${l.slug}/</loc></url>`).join('\n')}
${CURATED_SERVICE_REGION_PAGES.map((r) => `  <url><loc>https://example.com/dich-vu/${r.serviceSlug}/${r.locationSlug}/</loc></url>`).join('\n')}
${SEO_TAGS.map((tg) => `  <url><loc>https://example.com/tags/${tg.slug}/</loc></url>`).join('\n')}
  <url><loc>https://example.com/du-an/</loc></url>
  <url><loc>https://example.com/tin-tuc/</loc></url>
  <url><loc>https://example.com/cau-hoi-thuong-gap/</loc></url>
  <url><loc>https://example.com/dat-lich-tu-van/</loc></url>
  <url><loc>https://example.com/lien-he/</loc></url>
  <url><loc>https://example.com/kiem-tra-he-thong/</loc></url>
</urlset>`;

  const robotsTxt = `User-agent: *
Allow: /
# Cập nhật đường dẫn Sitemap theo tên miền chính thức:
# Sitemap: https://your-domain.vn/sitemap.xml
`;

  const notFoundHtml = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 – Không tìm thấy trang | Lặn Nam Dương</title><link rel="stylesheet" href="assets/css/style.css"></head><body class="section"><div class="container"><h1>404 – Không tìm thấy nội dung</h1><p>Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển hướng.</p><a class="btn btn-primary" href="index.html">Về Trang chủ</a></div></body></html>`;

  const auditMarkdownRows = AUDIT_REPORT_ITEMS.map(
    (r) =>
      `| ${r.id} | ${r.featureVi} | ${r.statusVi} | ${r.issueFoundVi} | ${r.fixAppliedVi} | ${r.backendNeededVi} |`,
  ).join('\n');

  const readmeMd = `# LẶN NAM DƯƠNG – GÓI MÃ NGUỒN DEMO OCEAN BLUE PREMIUM 2027

## Thông tin doanh nghiệp
- **Tên công ty:** ${COMPANY_INFO.legalName} (${COMPANY_INFO.brandNameEn})
- **Mã số thuế:** ${COMPANY_INFO.taxId}
- **Người đại diện:** ${COMPANY_INFO.representative}
- **Địa chỉ:** ${COMPANY_INFO.address}
- **Hotline / Zalo:** ${COMPANY_INFO.hotline}

## Cấu trúc thư mục xuất ra
- \`index.html\`: Trang chủ demo hoàn chỉnh chạy trực tiếp bằng Chrome, Safari, Edge, Firefox (tích hợp Vanilla JS lọc 6·24 dịch vụ, xem chi tiết dịch vụ, lọc FAQ, lưu LocalStorage và bảng QA Audit).
- \`index-standalone.html\`: Phiên bản nhúng gọn toàn bộ CSS/JS vào một file duy nhất.
- \`assets/css/style.css\`: Hệ thống biến CSS Ocean Blue Premium (#062443, #034C81, #008DC4, #06B6D4, #EAF6FC).
- \`assets/js/app.js\`: Logic Vanilla JS slideshow, chuyển ngôn ngữ, lọc dịch vụ/FAQ, modal chi tiết dịch vụ và lưu LocalStorage.
- \`assets/data/catalog.json\`: Dữ liệu 6 nhóm dịch vụ, 24 dịch vụ chi tiết, 9 khu vực, Tags SEO, 15 Q&A và bảng kiểm tra QA.
- \`sitemap.xml\`, \`robots.txt\`, \`404.html\`: Hạ tầng Technical SEO chuẩn bị cho Hosting thực tế.

## Báo cáo kiểm tra chức năng & Backend cần kết nối
| # | Tên chức năng | Trạng thái | Lỗi phát hiện | Nội dung đã sửa | Hạng mục cần kết nối Backend |
|---|---|---|---|---|---|
${auditMarkdownRows}

## Hướng dẫn triển khai Hosting & SSL
1. Trỏ tên miền về Hosting (Cloudflare / Nginx / Apache).
2. Kích hoạt chứng chỉ SSL miễn phí (Let's Encrypt hoặc Cloudflare Full Strict).
3. Bật chuyển hướng bắt buộc HTTP -> HTTPS và non-www/www đồng nhất trên máy chủ.
4. Thay thế URL mẫu \`https://example.com\` trong \`sitemap.xml\` và \`robots.txt\` bằng tên miền chính thức.
5. Khi kết nối Backend thực tế (API hoặc Database), thay thế hàm lưu \`localStorage\` trong biểu mẫu tư vấn bằng API POST có xác thực, CAPTCHA & chống spam.
`;

  const entries: ZipEntry[] = [
    { path: 'index.html', content: generateStandaloneHtml(false) },
    { path: 'index-standalone.html', content: generateStandaloneHtml(true) },
    { path: 'assets/css/style.css', content: generateStandaloneCss() },
    { path: 'assets/js/app.js', content: generateStandaloneJs(slidesJson, servicesDataJson) },
    {
      path: 'assets/data/catalog.json',
      content: JSON.stringify(
        {
          company: COMPANY_INFO,
          serviceGroups: SERVICE_GROUPS,
          services: SERVICES,
          locations: LOCATIONS,
          curatedServiceRegionPages: CURATED_SERVICE_REGION_PAGES,
          news: NEWS_ARTICLES,
          seoTags: SEO_TAGS,
          faq: FAQ_ITEMS,
          auditReport: AUDIT_REPORT_ITEMS,
        },
        null,
        2,
      ),
    },
    { path: '404.html', content: notFoundHtml },
    { path: 'sitemap.xml', content: sitemapXml },
    { path: 'robots.txt', content: robotsTxt },
    { path: 'README.md', content: readmeMd },
  ];

  return buildZipBlob(entries);
}
