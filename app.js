/* CHỨC NĂNG WEBSITE
   Thường chỉ cần sửa content.js và styles.css.
   File này xử lý đổi ngôn ngữ và sổ tay lưu trên trình duyệt. */
const WORDS = {
  vi: {
    skip:"Đến nội dung", home:"Trang chủ", workspace:"Không gian cá nhân", contact:"Liên hệ",
    viewCV:"Xem CV", explore:"Mở không gian cá nhân", illustration:"Minh họa kỹ thuật — không phải dự án thực tế.",
    profile:"HỒ SƠ CHUYÊN MÔN", download:"Mở CV (PDF)", noCV:"Chưa có file CV PDF.",
    archive:"THIẾT KẾ / LƯU TRỮ", publicProjects:"Dự án công khai", notebook:"Sổ tay trên thiết bị này",
    export:"Xuất bản sao JSON", localNote:"Dự án lưu trong trình duyệt này, không tải lên GitHub và không đồng bộ giữa các máy. Hãy xuất bản sao định kỳ. Đây không phải kho lưu trữ có mật khẩu; tránh lưu dữ liệu mật.",
    title:"Tên dự án", description:"Mô tả / ghi chú", url:"Đường dẫn tài liệu (không bắt buộc)", save:"Lưu dự án", cancel:"Hủy sửa",
    import:"Khôi phục từ bản sao JSON", connect:"Kết nối & trao đổi", contactNote:"Thông tin liên hệ sẽ được cập nhật. Theo dõi tôi trên GitHub.",
    footer:"Thiết kế từ từng chi tiết.", emptyPublic:"Chưa có dự án công khai. Nội dung sẽ được cập nhật.",
    emptyLocal:"Chưa có dự án trên thiết bị này.", open:"Mở tài liệu", edit:"Sửa", remove:"Xóa",
    confirmDelete:"Xóa dự án này? Hãy xuất bản sao trước nếu bạn muốn giữ lại.", saved:"Đã lưu trên thiết bị này.",
    storageError:"Không lưu được. Bộ nhớ trình duyệt có thể đã đầy hoặc bị chặn. Hãy xuất bản sao trước khi rời trang.",
    invalidURL:"Chỉ chấp nhận đường dẫn http:// hoặc https://.", invalidBackup:"File không đúng định dạng hoặc quá lớn (tối đa 2 MB).",
    imported:"Đã thêm các dự án từ bản sao.", exported:"Đã xuất bản sao.", corrupt:"Không đọc được dữ liệu đã lưu. Hãy xuất bản sao dữ liệu gốc trước khi lưu lại.",
    editing:"Đang sửa dự án.", language:"Switch to English", restore:"Thêm các dự án từ file sao lưu vào sổ tay hiện tại?"
  },
  en: {
    skip:"Skip to content", home:"Home", workspace:"Personal space", contact:"Contact",
    viewCV:"View CV", explore:"Open personal space", illustration:"Engineering illustration — not a real project.",
    profile:"PROFESSIONAL PROFILE", download:"Open CV (PDF)", noCV:"No CV PDF added yet.",
    archive:"DESIGN / ARCHIVE", publicProjects:"Public projects", notebook:"Notebook on this device",
    export:"Export JSON backup", localNote:"Projects are saved in this browser, not uploaded to GitHub or synced across devices. Export backups regularly. This is not password-protected storage; avoid confidential data.",
    title:"Project title", description:"Description / notes", url:"Document URL (optional)", save:"Save project", cancel:"Cancel edit",
    import:"Restore a JSON backup", connect:"Connect & discuss", contactNote:"Contact information will be added. Follow my updates on GitHub.",
    footer:"Design starts with the details.", emptyPublic:"No public projects yet. Updates coming soon.",
    emptyLocal:"No projects on this device yet.", open:"Open document", edit:"Edit", remove:"Delete",
    confirmDelete:"Delete this project? Export a backup first if you want to keep it.", saved:"Saved on this device.",
    storageError:"Could not save. Browser storage may be full or blocked. Export a backup before leaving this page.",
    invalidURL:"Only http:// or https:// links are accepted.", invalidBackup:"Invalid backup format or file too large (maximum 2 MB).",
    imported:"Backup projects added.", exported:"Backup exported.", corrupt:"Saved data could not be read. Export the original data before saving again.",
    editing:"Editing project.", language:"Chuyển sang Tiếng Việt", restore:"Add projects from this backup to the current notebook?"
  }
};
const $ = id => document.getElementById(id);
const STORAGE_KEY = "nam-mechanical-projects-v1";
let language = "vi";
let projects = [];
let editingId = null;
let damagedData = null;
try { language = localStorage.getItem("nam-language") === "en" ? "en" : "vi"; } catch {}
const t = key => WORDS[language][key];
const translated = value => typeof value === "string" ? value : value[language];
const notify = text => { $("message").textContent = text; };

// Chặn đường dẫn có thể chạy mã. Nội dung người dùng luôn hiển thị bằng textContent.
function safeURL(value) {
  if (!value) return "";
  try {
    const url = new URL(value, location.href);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
}
function validProject(p) {
  return p && typeof p.title === "string" && p.title.trim().length > 0 && p.title.length <= 120 &&
    typeof p.description === "string" && p.description.length <= 5000 &&
    typeof p.url === "string" && p.url.length <= 2000 && (!p.url || !!safeURL(p.url));
}
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || !parsed.every(validProject)) throw new Error();
      projects = parsed.map((p, i) => ({ ...p, id: String(i) + "-" + Date.now() }));
    } catch { damagedData = raw; }
  }
} catch { /* Trình duyệt chặn lưu trữ: vẫn cho soạn và xuất bản sao. */ }

// Chỉ cập nhật giao diện sau khi lưu thành công để tránh báo lưu nhầm.
function persist(next) {
  if (damagedData !== null) { notify(t("corrupt")); return false; }
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); projects = next; return true; }
  catch { notify(t("storageError")); return false; }
}
function makeCard(project, local) {
  const card = document.createElement("article");
  card.className = "card";
  const title = document.createElement("h3");
  title.textContent = local ? project.title : translated(project.title);
  const description = document.createElement("p");
  description.textContent = local ? project.description : translated(project.description);
  card.append(title, description);
  const url = safeURL(project.url);
  if (url) {
    const link = document.createElement("a");
    link.href = url; link.textContent = t("open"); link.target = "_blank"; link.rel = "noopener noreferrer";
    card.append(link);
  }
  if (local) {
    const actions = document.createElement("div");
    actions.className = "actions";
    const edit = document.createElement("button");
    edit.textContent = t("edit"); edit.type = "button"; edit.className = "secondary";
    edit.onclick = () => {
      editingId = project.id;
      $("project-title").value = project.title;
      $("project-description").value = project.description;
      $("project-url").value = project.url;
      $("cancel").hidden = false;
      $("project-title").focus(); notify(t("editing"));
    };
    const remove = document.createElement("button");
    remove.textContent = t("remove"); remove.type = "button"; remove.className = "secondary";
    remove.onclick = () => {
      if (confirm(t("confirmDelete")) && persist(projects.filter(p => p.id !== project.id))) {
        if (editingId === project.id) resetForm();
        renderProjects();
      }
    };
    actions.append(edit, remove); card.append(actions);
  }
  return card;
}
function renderProjects() {
  for (const [id, items, local] of [
    ["public-projects", PROFILE.projects, false], ["local-projects", projects, true]
  ]) {
    const area = $(id); area.replaceChildren();
    if (!items.length) { const p = document.createElement("p"); p.textContent = t(local ? "emptyLocal" : "emptyPublic"); area.append(p); }
    items.forEach(p => area.append(makeCard(p, local)));
  }
}
function render() {
  document.documentElement.lang = language;
  document.title = PROFILE.name + " | " + translated(PROFILE.role);
  document.querySelector('meta[name="description"]').content = PROFILE.name + " — " + translated(PROFILE.role);
  document.querySelectorAll("[data-text]").forEach(el => { el.textContent = t(el.dataset.text); });
  $("language").textContent = language === "vi" ? "EN" : "VI";
  $("language").setAttribute("aria-label", t("language"));
  $("name").textContent = PROFILE.name;
  $("role").textContent = translated(PROFILE.role);
  $("intro").textContent = translated(PROFILE.intro);
  $("about").textContent = translated(PROFILE.about);
  $("drawing-title").textContent = t("illustration");
  const cvURL = safeURL(PROFILE.cvFile);
  $("cv-download").hidden = !cvURL; $("cv-missing").hidden = !!cvURL;
  if (cvURL) { $("cv-download").href = cvURL; }
  $("cv-cards").replaceChildren();
  PROFILE.cv.forEach(item => $("cv-cards").append(makeCard({ title:item.title, description:item.text }, false)));
  renderProjects();
  if (damagedData !== null) notify(t("corrupt"));
}
function resetForm() { editingId = null; $("project-form").reset(); $("cancel").hidden = true; }
$("language").onclick = () => {
  language = language === "vi" ? "en" : "vi";
  try { localStorage.setItem("nam-language", language); } catch {}
  notify(""); render();
};
$("project-form").onsubmit = event => {
  event.preventDefault();
  const url = $("project-url").value.trim();
  if (url && !safeURL(url)) return notify(t("invalidURL"));
  const project = {
    id: editingId || crypto.randomUUID(),
    title: $("project-title").value.trim(),
    description: $("project-description").value.trim(), url
  };
  if (!validProject(project)) return;
  const next = editingId ? projects.map(p => p.id === editingId ? project : p) : [...projects, project];
  if (persist(next)) { resetForm(); renderProjects(); notify(t("saved")); }
};
$("cancel").onclick = () => { resetForm(); notify(""); };
$("export").onclick = () => {
  const data = damagedData !== null ? damagedData : JSON.stringify({ version:1, projects }, null, 2);
  const url = URL.createObjectURL(new Blob([data], { type:"application/json" }));
  const a = document.createElement("a");
  a.href = url; a.download = "nam-projects-" + new Date().toISOString().slice(0,10) + ".json"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000); notify(t("exported"));
};
$("import").onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    if (file.size > 2 * 1024 * 1024) throw new Error();
    const data = JSON.parse(await file.text());
    if (data.version !== 1 || !Array.isArray(data.projects) || !data.projects.every(validProject)) throw new Error();
    if (confirm(t("restore"))) {
      const next = [...projects, ...data.projects.map(p => ({ title:p.title, description:p.description, url:p.url, id:crypto.randomUUID() }))];
      if (persist(next)) { renderProjects(); notify(t("imported")); }
    }
  } catch { notify(t("invalidBackup")); }
  event.target.value = "";
};
$("year").textContent = new Date().getFullYear();
render();
