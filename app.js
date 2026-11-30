/* CHỨC NĂNG CHUNG CHO 3 TRANG
   Sửa chữ trong content.js, đổi màu trong styles.css.
   JavaScript chỉ dịch chữ và hiển thị CV / dự án trên đúng trang. */
const WORDS = {
  vi: {
    skip:"Đến nội dung", home:"Trang chủ", workspace:"Không gian cá nhân", contact:"Liên hệ",
    viewCV:"Xem CV", explore:"Mở không gian cá nhân", illustration:"Minh họa kỹ thuật — không phải dự án thực tế.",
    profile:"HỒ SƠ CHUYÊN MÔN", download:"Tải CV (PDF)", openPDF:"Mở PDF riêng", pdfHint:"Nếu thiết bị không hiển thị PDF bên dưới, hãy chọn “Mở PDF riêng” hoặc “Tải CV”.", pdfFallback:"Trình duyệt này không hỗ trợ xem PDF trực tiếp.", phone:"Số điện thoại", comingSoon:"Sẽ cập nhật", noCV:"Chưa có file CV PDF.",
    archive:"THIẾT KẾ / LƯU TRỮ", publicProjects:"Dự án công khai", 
     
        
     connect:"Kết nối & trao đổi", contactNote:"Thông tin liên hệ sẽ được cập nhật. Theo dõi tôi trên GitHub.",
    footer:"Thiết kế từ từng chi tiết.", emptyPublic:"Chưa có dự án công khai. Nội dung sẽ được cập nhật.",
     open:"Mở tài liệu",  
     
    
     
      
     language:"Switch to English", 
  },
  en: {
    skip:"Skip to content", home:"Home", workspace:"Personal space", contact:"Contact",
    viewCV:"View CV", explore:"Open personal space", illustration:"Engineering illustration — not a real project.",
    profile:"PROFESSIONAL PROFILE", download:"Download CV (PDF)", openPDF:"Open PDF in a new tab", pdfHint:"If the PDF is not displayed below, open it in a new tab or download the file.", pdfFallback:"This browser does not support inline PDF viewing.", phone:"Phone", comingSoon:"Coming soon", noCV:"No CV PDF added yet.",
    archive:"DESIGN / ARCHIVE", publicProjects:"Public projects", 
     
        
     connect:"Connect & discuss", contactNote:"Contact information will be added. Follow my updates on GitHub.",
    footer:"Design starts with the details.", emptyPublic:"No public projects yet. Updates coming soon.",
     open:"Open document",  
     
    
     
      
     language:"Chuyển sang Tiếng Việt", 
  }
};

const $ = id => document.getElementById(id);
let language = "vi";
try { language = localStorage.getItem("nam-language") === "en" ? "en" : "vi"; } catch {}
const t = key => WORDS[language][key];
const translated = value => typeof value === "string" ? value : value[language];

// Chỉ cho phép mở liên kết web, không chạy mã từ đường dẫn.
function safeURL(value) {
  if (!value) return "";
  try {
    const url = new URL(value, location.href);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
}
function makeCard(project) {
  const card = document.createElement("article");
  card.className = "card";
  const title = document.createElement("h3");
  title.textContent = translated(project.title);
  const description = document.createElement("p");
  description.textContent = translated(project.description);
  card.append(title, description);
  const url = safeURL(project.url);
  if (url) {
    const link = document.createElement("a");
    link.href = url; link.textContent = t("open");
    link.target = "_blank"; link.rel = "noopener noreferrer";
    card.append(link);
  }
  return card;
}
// Mỗi trang chỉ có một số mục; bỏ qua mục không có trên trang hiện tại.
function setText(id, text) { if ($(id)) $(id).textContent = text; }
function render() {
  document.documentElement.lang = language;
  const page = location.pathname.split("/").pop() || "index.html";
  const pageTitle = page === "cv.html" ? "CV" : page === "projects.html" ? t("workspace") : translated(PROFILE.role);
  document.title = translated(PROFILE.name) + " | " + pageTitle;
  document.querySelector('meta[name="description"]').content = translated(PROFILE.name) + " — " + pageTitle;
  document.querySelectorAll("[data-text]").forEach(el => { el.textContent = t(el.dataset.text); });
  $("language").textContent = language === "vi" ? "EN" : "VI";
  $("language").setAttribute("aria-label", t("language"));
  setText("name", translated(PROFILE.name));
  setText("role", translated(PROFILE.role));
  setText("intro", translated(PROFILE.intro));
  setText("about", translated(PROFILE.about));
  setText("drawing-title", t("illustration"));
  if ($("cv-viewer")) {
    const url = safeURL(PROFILE.cvFile);
    $("cv-download").href = url;
    $("cv-open").href = url;
    // Không tải lại PDF mỗi lần đổi ngôn ngữ nếu đường dẫn không thay đổi.
    if ($("cv-viewer").data !== url) $("cv-viewer").data = url;
    $("cv-viewer").setAttribute("aria-label", language === "vi" ? "Xem CV PDF" : "CV PDF viewer");
  }
  if ($("public-projects")) {
    const area = $("public-projects");
    area.replaceChildren();
    if (!PROFILE.projects.length) {
      const p = document.createElement("p");
      p.textContent = t("emptyPublic"); area.append(p);
    }
    PROFILE.projects.forEach(p => area.append(makeCard(p)));
  }
  // Đánh dấu trang đang xem. Các liên kết là file HTML thật, tải trang mới khi bấm.
  document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
$("language").onclick = () => {
  language = language === "vi" ? "en" : "vi";
  try { localStorage.setItem("nam-language", language); } catch {}
  render();
};
$("year").textContent = new Date().getFullYear();
render();
