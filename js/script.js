/**
 * Accounting Training Academy — Main Application Module (GitHub Permanent Storage + AR/EN)
 * Public visitors load shared catalog metadata from data/library.json and files directly
 * from the GitHub Pages repository. Owner edits/uploads/deletes commit straight to GitHub
 * via the GitHub Contents API using a repository-scoped Personal Access Token.
 */

import {
  GITHUB_OWNER,
  GITHUB_REPO,
  LIBRARY_DATA_PATH,
  UPLOADS_BASE_DIR,
} from "./github-config.js";

const root = document.documentElement;
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

/* --------------------------------------------------------------------------
   1. Dynamic Copyright Year
   -------------------------------------------------------------------------- */
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   2. Dark / Light Theme Toggle (Dark Mode Default)
   -------------------------------------------------------------------------- */
const themeToggle = document.getElementById("theme-toggle");
const THEME_STORAGE_KEY = "kae-portfolio-theme";

function applyTheme(theme) {
  const normalized = theme === "light" ? "light" : "dark";
  root.setAttribute("data-theme", normalized);

  if (themeToggle) {
    const isLight = normalized === "light";
    const labelEl = themeToggle.querySelector(".theme-label");
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    if (labelEl) {
      labelEl.textContent = isLight ? "Dark" : "Light";
    }
  }
}

function getStoredTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : "dark";
  } catch (_) {
    return "dark";
  }
}

applyTheme(getStoredTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (_) {
      // Ignore storage errors in restricted browsing contexts
    }
  });
}

/* --------------------------------------------------------------------------
   3. Arabic Default & EN / AR Language Toggle
   -------------------------------------------------------------------------- */
const LANG_STORAGE_KEY = "ata-site-lang";
const langToggleBtn = document.getElementById("lang-toggle");

const I18N_UI = {
  ar: {
    nav_home: "الرئيسية",
    nav_about: "من أنا",
    nav_skills: "المهارات",
    nav_training: "التدريب",
    nav_projects: "المشاريع",
    nav_articles: "المقالات",
    badge_new: "جديد",
    nav_media: "مكتبة الوسائط",
    nav_experience: "الخبرات",
    nav_services: "الخدمات",
    nav_contact: "تواصل معي",
    btn_explore_sections: "استكشف الاقسام",
    btn_close_menu: "إغلاق",
    btn_members_portal: "دخول الأعضاء",
    btn_back_home: "العودة للرئيسية",
    eyebrow_pdf_section: "مكتبة ملفات PDF المتخصصة",
    btn_owner_login_short: "دخول المالك لإدارة القسم",
    owner_section_pill: "شريط رفع ملفات PDF للمالك (بدون حد لعدد الملفات)",
    owner_section_note:
      "يمكنك رفع ملف PDF واحد أو عشرات الملفات دفعة واحدة من جهازك أو استيرادها من Google Drive لتُحفظ في تخزين الموقع وتظهر لجميع الزوار.",
    lbl_pdf_title: "عنوان الملف (اختياري عند رفع عدة ملفات)",
    lbl_pdf_desc: "وصف مختصر",
    lbl_pdf_files: "اختيار ملفات PDF من جهازك (PDF فقط - عدد غير محدود)",
    lbl_drive_links: "أو روابط Google Drive لملفات PDF (رابط في كل سطر)",
    btn_upload_pdfs: "رفع ونشر ملفات PDF للقسم",
    btn_cancel_replace: "إلغاء الاستبدال",
    btn_owner_logout: "تسجيل خروج المالك",
    contact_eyebrow: "تواصل مباشر واحترافي",
    contact_subtitle: "منظومة تواصل مباشرة ومتكاملة للاستشارات المحاسبية والمراجعة، برامج التدريب العملي، وطلبات المواد العلمية.",
    contact_status_badge: "متاح حالياً للاستشارات والتدريب المحاسبي • الرد السريع مباشرة",
    contact_channels_title: "قنوات التواصل المباشرة",
    contact_intro: "مقر العمل: محافظة قنا، جمهورية مصر العربية — تواصل مباشرة عبر واتساب، الاتصال الهاتفي، البريد الإلكتروني، أو منصات التواصل أدناه.",
    contact_lbl_whatsapp: "واتساب واتصال مباشر",
    contact_whatsapp_chat: "محادثة واتساب فورية",
    contact_call_now: "اتصال هاتفي",
    contact_copy_phone: "نسخ الرقم",
    contact_lbl_email: "البريد الإلكتروني الرسمي",
    contact_send_email_direct: "إرسال بريد مباشر",
    contact_copy_email: "نسخ البريد",
    contact_lbl_location: "المقر الجغرافي",
    contact_location_val: "محافظة قنا، جمهورية مصر العربية",
    contact_social_title: "الحسابات والمنصات الرسمية",
    contact_form_title: "أرسل رسالتك مباشرة",
    contact_form_badge: "توصيل فوري ومنسّق",
    contact_topics_label: "اختر نوع الاستفسار لتجهيز الرسالة تلقائياً:",
    topic_consulting: "استشارة محاسبية ومراجعة",
    topic_training: "التدريب المحاسبي العملي",
    topic_materials: "طلب مادة علمية / PDF",
    topic_collaboration: "تعاون مهني / وظائف",
    lbl_full_name: "الاسم الكامل *",
    ph_full_name: "اكتب اسمك الكامل",
    lbl_phone_opt: "رقم الهاتف / الواتساب (اختياري)",
    ph_phone_opt: "مثال: 010xxxxxxxx",
    lbl_email_addr: "البريد الإلكتروني *",
    ph_email_addr: "you@example.com",
    lbl_subject: "موضوع الرسالة *",
    ph_subject: "استفسار محاسبي أو تدريب عملي",
    lbl_message: "تفاصيل الرسالة *",
    ph_message: "اكتب رسالتك أو استفسارك هنا ليصل مباشرة إلى الأستاذ خالد عبد الواحد...",
    lbl_send_channel: "اختر وسيلة الإرسال المفضلة:",
    channel_whatsapp: "إرسال فوري عبر واتساب (الأسرع)",
    channel_email: "إرسال عبر البريد الإلكتروني",
    btn_send_now: "إرسال الرسالة الآن",
    btn_copy_message: "نسخ نص الرسالة",
    receipt_title: "تم تجهيز رسالتك وفتح نافذة الإرسال!",
    receipt_sub: "إذا لم تفتح النافذة تلقائياً في متصفحك، يمكنك الإرسال أو النسخ مباشرة من الأزرار التالية:",
    receipt_open_wa: "إرسال عبر واتساب",
    receipt_open_mail: "إرسال عبر البريد",
    receipt_copy_btn: "نسخ الرسالة",
    receipt_new_msg: "رسالة جديدة",
    float_call: "اتصال هاتفي: 01001128864",
    float_email: "مراسلة عبر البريد الإلكتروني",
    float_form: "نموذج الاستفسار السريع",
    float_quick_toggle: "المزيد",
    btn_owner_reply_shortcut: "الرد على رسائل الزوار",
    btn_owner_articles_shortcut: "+ إضافة / إدارة المقالات",
    articles_eyebrow: "مقالات ودراسات متخصصة",
    articles_subtitle: "مقالات تطبيقية وبحثية متجددة في المحاسبة والمراجعة والمواد المالية والموضوعات العامة متاحة للقراءة والتحميل المباشر لجميع الزوار.",
    owner_art_pill: "لوحة المالك: كتابة أو رفع مقالات (نص مباشر أو ملفات PDF متعددة)",
    owner_art_note: "يمكنك كتابة مقال مباشرة داخل الموقع أو رفع ملف PDF واحد أو عدة ملفات معاً (ويُؤخذ العنوان تلقائياً من اسم الملف)، لتظهر للزوار على الكمبيوتر والهاتف.",
    lbl_art_category: "قسم المقال *",
    lbl_art_title: "عنوان المقال (يُؤخذ من اسم الملف تلقائياً عند رفع PDF)",
    ph_art_title: "اكتب عنوان المقال أو اتركه فارغاً لاستخدام اسم ملف PDF",
    lbl_art_body: "نص المقال أو ملخصه (مطلوب عند كتابة مقال بدون ملف PDF)",
    ph_art_body: "اكتب محتوى المقال الكامل هنا أو أضف نبذة مختصرة للمقال المرفوع...",
    lbl_art_pdf: "أو اختر ملف PDF واحد أو عدة ملفات PDF من جهازك",
    btn_publish_article: "نشر المقال / رفع المقالات",
    art_cat_all: "الكل",
    art_cat_accounting: "المحاسبة",
    art_cat_auditing: "المراجعة",
    art_cat_financial: "المواد المالية",
    art_cat_general: "عامة",
    ph_art_search: "ابحث بعنوان المقال...",
    btn_download_article: "تحميل المقال",
    receipt_ref_label: "رقم متابعة الرد:",
    my_reply_alert_title: "وصلَك رد جديد من الأستاذ / خالد عبد الواحد على رسالتك!",
    replies_board_title: "لوحة الردود والاستشارات ومتابعة رسالتك",
    replies_board_sub: "تظهر هنا الردود الرسمية للأستاذ خالد عبد الواحد على استفسارات الزوار، كما يمكنك متابعة الرد برقم المتابعة عند فتح الموقع من أي جهاز.",
    ph_lookup_ref: "أدخل رقم المتابعة (مثال: KAE-XXXXXX)",
    btn_lookup_reply: "عرض الرد",
    public_replies_heading: "الاستشارات والردود المنشورة للجميع",
    ph_search_replies: "ابحث في الأسئلة والردود المنشورة...",
    owner_inq_pill: "إدارة الرد على رسائل الزوار (خاص بالمالك فقط)",
    owner_inq_title: "اكتب ردك على رسالة الزائر ليظهر له عند فتح الموقع",
    owner_inq_note: "بعد قراءة رسالة الزائر على واتساب أو البريد، يمكنك لصقها بضغطة واحدة ثم كتابة ردك ونشره إما للجميع أو برقم المتابعة الخاص بالزائر فقط.",
    btn_parse_wa: "تعبئة تلقائية من الرسالة المنسوخة",
    btn_manual_paste_box: "لصق نص الرسالة يدوياً",
    ph_raw_paste: "الصق هنا نص رسالة واتساب أو البريد التي وصلتك ثم اضغط استخراج البيانات...",
    btn_extract_paste: "استخراج البيانات للحقول",
    lbl_inq_ref: "رقم متابعة الزائر (Ref Code)",
    btn_gen_ref: "توليد رقم",
    lbl_inq_name: "اسم الزائر / السائل",
    ph_inq_name: "مثال: أ. محمد علي",
    lbl_inq_topic: "موضوع الاستفسار",
    ph_inq_topic: "استشارة محاسبية / طلب مادة علمية",
    lbl_inq_visibility: "نطاق ظهور الرد على الموقع",
    opt_vis_public: "عام (يظهر في لوحة الردود للجميع + إشعار الزائر)",
    opt_vis_private: "خاص بالزائر (يظهر لصاحب رقم المتابعة فقط)",
    lbl_inq_question: "نص سؤال / رسالة الزائر",
    ph_inq_question: "اكتب ملخص رسالة أو سؤال الزائر هنا...",
    lbl_inq_reply: "رد المالك (الأستاذ / خالد عبد الواحد)",
    ph_inq_reply: "اكتب ردك التفصيلي ليظهر للزائر عند فتح الموقع...",
    btn_publish_reply: "حفظ ونشر الرد للزائر على الموقع",
    btn_cancel_edit_reply: "إلغاء التعديل",
    owner_saved_replies_title: "سجل الردود المنشورة (تعديل / حذف)",
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_training: "Training",
    nav_projects: "Projects",
    nav_articles: "Articles",
    badge_new: "NEW",
    nav_media: "Media Hub",
    nav_experience: "Experience",
    nav_services: "Services",
    nav_contact: "Contact",
    btn_explore_sections: "Explore Sections",
    btn_close_menu: "Close",
    btn_members_portal: "Members Portal",
    btn_back_home: "Back to Home",
    eyebrow_pdf_section: "Specialized PDF Library",
    btn_owner_login_short: "Owner Login to Manage Section",
    owner_section_pill: "Owner Multi-PDF Upload Bar (Unlimited Files)",
    owner_section_note:
      "Upload one or dozens of PDF files at once from your computer or import from Google Drive directly into your GitHub repository so all visitors can view and download them.",
    lbl_pdf_title: "File Title (Optional for batch upload)",
    lbl_pdf_desc: "Short Description",
    lbl_pdf_files: "Choose PDF Files from Computer (PDF Only - Unlimited)",
    lbl_drive_links: "Or Paste Google Drive PDF Links (One per line)",
    btn_upload_pdfs: "Upload & Publish PDF Files",
    btn_cancel_replace: "Cancel Replace",
    btn_owner_logout: "Owner Sign Out",
    contact_eyebrow: "Direct & Professional Contact",
    contact_subtitle: "Connect directly for accounting & auditing inquiries, practical training programs, or study material requests.",
    contact_status_badge: "Available for Accounting Inquiries & Training • Fast Direct Reply",
    contact_channels_title: "Direct Contact Channels",
    contact_intro: "Based in Qena Governorate, Arab Republic of Egypt. Reach out via WhatsApp, phone call, official email, or social channels below.",
    contact_lbl_whatsapp: "WhatsApp & Direct Call",
    contact_whatsapp_chat: "Chat on WhatsApp",
    contact_call_now: "Call Now",
    contact_copy_phone: "Copy Number",
    contact_lbl_email: "Official Email",
    contact_send_email_direct: "Send Direct Email",
    contact_copy_email: "Copy Email",
    contact_lbl_location: "Location",
    contact_location_val: "Qena Governorate, Arab Republic of Egypt",
    contact_social_title: "Official Profiles",
    contact_form_title: "Send a Direct Message",
    contact_form_badge: "Instant Structured Delivery",
    contact_topics_label: "Choose inquiry type to auto-prepare your message:",
    topic_consulting: "Accounting & Auditing Inquiry",
    topic_training: "Practical Accounting Training",
    topic_materials: "Study Material / PDF Request",
    topic_collaboration: "Collaboration / Career",
    lbl_full_name: "Full Name *",
    ph_full_name: "Enter your full name",
    lbl_phone_opt: "Phone / WhatsApp Number (Optional)",
    ph_phone_opt: "e.g. 010xxxxxxxx",
    lbl_email_addr: "Email Address *",
    ph_email_addr: "you@example.com",
    lbl_subject: "Subject *",
    ph_subject: "Accounting inquiry or practical training",
    lbl_message: "Message Details *",
    ph_message: "Write your inquiry here to reach Khaled Abd Elwahed directly...",
    lbl_send_channel: "Preferred delivery channel:",
    channel_whatsapp: "Send Instantly via WhatsApp (Fastest)",
    channel_email: "Send via Email Client",
    btn_send_now: "Send Message Now",
    btn_copy_message: "Copy Message Text",
    receipt_title: "Your message is ready and prepared!",
    receipt_sub: "If the app did not open automatically, use any direct button below:",
    receipt_open_wa: "Send via WhatsApp",
    receipt_open_mail: "Send via Email",
    receipt_copy_btn: "Copy Message",
    receipt_new_msg: "New Message",
    float_call: "Call Now: 01001128864",
    float_email: "Email Us Directly",
    float_form: "Quick Message Form",
    float_quick_toggle: "More",
    btn_owner_reply_shortcut: "Reply to Visitor Messages",
    btn_owner_articles_shortcut: "+ Add / Manage Articles",
    articles_eyebrow: "Specialized Articles & Studies",
    articles_subtitle: "Practical and research articles in Accounting, Auditing, Financial Materials, and General topics — ready to read and download on any device.",
    owner_art_pill: "Owner Panel: Write or Upload Articles (Text or Multiple PDFs)",
    owner_art_note: "Write an article directly or upload one/multiple PDF files (title auto-extracted from filename) to publish immediately for all visitors.",
    lbl_art_category: "Article Category *",
    lbl_art_title: "Article Title (auto-set from PDF filename if omitted)",
    ph_art_title: "Enter article title or leave blank for PDF filename",
    lbl_art_body: "Article Body / Summary (required if publishing without a PDF)",
    ph_art_body: "Write full article content here or add a short summary...",
    lbl_art_pdf: "Or Choose One or Multiple PDF Files",
    btn_publish_article: "Publish Article(s)",
    art_cat_all: "All",
    art_cat_accounting: "Accounting",
    art_cat_auditing: "Auditing",
    art_cat_financial: "Financial Materials",
    art_cat_general: "General",
    ph_art_search: "Search by article title...",
    btn_download_article: "Download Article",
    receipt_ref_label: "Reply Tracking Code:",
    my_reply_alert_title: "New Reply from Khaled Abd Elwahed to your message!",
    replies_board_title: "Official Replies Board & Message Tracking",
    replies_board_sub: "Official answers from Khaled Abd Elwahed appear here for visitors, or track your personal reply with your Ref Code from any device.",
    ph_lookup_ref: "Enter Tracking Code (e.g. KAE-XXXXXX)",
    btn_lookup_reply: "View Reply",
    public_replies_heading: "Published Answers & Inquiries",
    ph_search_replies: "Search published questions & replies...",
    owner_inq_pill: "Owner Visitor Reply Manager (Owner Only)",
    owner_inq_title: "Write & Publish Replies to Visitor Inquiries",
    owner_inq_note: "After reading a visitor message via WhatsApp or Email, paste it in one click, write your reply, and publish it publicly or privately by Ref Code.",
    btn_parse_wa: "Auto-Fill from Copied Message",
    btn_manual_paste_box: "Paste Message Manually",
    ph_raw_paste: "Paste the received WhatsApp or Email message here then click Extract...",
    btn_extract_paste: "Extract Fields",
    lbl_inq_ref: "Visitor Tracking Code (Ref Code)",
    btn_gen_ref: "Generate",
    lbl_inq_name: "Visitor Name",
    ph_inq_name: "e.g. Mohamed Ali",
    lbl_inq_topic: "Inquiry Topic",
    ph_inq_topic: "Accounting inquiry / PDF request",
    lbl_inq_visibility: "Reply Visibility",
    opt_vis_public: "Public (Visible on Replies Board + notifies sender)",
    opt_vis_private: "Private (Visible only to matching Ref Code)",
    lbl_inq_question: "Visitor Question / Message",
    ph_inq_question: "Summarize the visitor question here...",
    lbl_inq_reply: "Owner Reply (Khaled Abd Elwahed)",
    ph_inq_reply: "Write your detailed reply so the visitor sees it on the site...",
    btn_publish_reply: "Save & Publish Reply to Website",
    btn_cancel_edit_reply: "Cancel Edit",
    owner_saved_replies_title: "Published Replies History (Edit / Delete)",
  },
};

const SECTION_HEADINGS_I18N = {
  "#about-heading": { ar: "من أنا والمؤهلات العلمية", en: "About Me" },
  "#skills-heading": { ar: "المهارات المحاسبية والمالية والرقمية", en: "Accounting, Financial & Digital Skills" },
  "#training-heading": { ar: "التدريب والتطوير المحاسبي", en: "Accounting Training & Development" },
  "#projects-heading": { ar: "المشاريع والنماذج التطبيقية", en: "Projects & Professional Work" },
  "#articles-heading": { ar: "قسم المقالات المحاسبية والمالية", en: "Accounting & Financial Articles" },
  "#resources-heading": { ar: "المكتبة العلمية، الصور والفيديوهات", en: "Scientific Library, Photos & Videos" },
  "#experience-heading": { ar: "الخبرات المهنية", en: "Professional Experience" },
  "#services-heading": { ar: "الخدمات المهنية والتدريبية", en: "Professional Services" },
  "#vision-heading": { ar: "الرؤية والرسالة المهنية", en: "My Vision & Professional Mission" },
  "#objective-heading": { ar: "الهدف المهني", en: "Career Objective" },
  "#contact-heading": { ar: "تواصل معي", en: "Contact Me" },
};

let currentLang = "ar";
try {
  const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (savedLang === "en" || savedLang === "ar") currentLang = savedLang;
} catch (_) {
  currentLang = "ar";
}

function t(arText, enText) {
  return currentLang === "en" ? enText : arText;
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ar";
  root.lang = currentLang;
  root.dir = currentLang === "ar" ? "rtl" : "ltr";

  if (langToggleBtn) {
    langToggleBtn.textContent = currentLang === "ar" ? "EN" : "عربي";
    langToggleBtn.setAttribute(
      "aria-label",
      currentLang === "ar" ? "Switch to English" : "التحويل إلى العربية"
    );
  }

  const dict = I18N_UI[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && dict[key]) {
      el.placeholder = dict[key];
    }
  });

  Object.entries(SECTION_HEADINGS_I18N).forEach(([selector, labels]) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = labels[currentLang];
  });

  const heroHeadline = document.querySelector(".hero-headline");
  if (heroHeadline) {
    heroHeadline.textContent =
      currentLang === "ar"
        ? "تحويل المعرفة المحاسبية إلى مهارات عملية وقرارات مالية أدق."
        : "Turning Accounting Knowledge into Practical Skills and Better Financial Decisions.";
  }

  const searchInput = document.getElementById("account-section-search");
  if (searchInput) {
    searchInput.placeholder =
      currentLang === "ar"
        ? "ابحث داخل ملفات PDF في هذا القسم..."
        : "Search PDF files inside this section...";
  }
}

applyLanguage(currentLang);

if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    const next = currentLang === "ar" ? "en" : "ar";
    applyLanguage(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch (_) {
      // Ignore storage restriction
    }
    renderAllViews();
  });
}

/* --------------------------------------------------------------------------
   4. Mobile Navigation Menu & Header 16-Section Dropdown
   -------------------------------------------------------------------------- */
const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const accountsDropdown = document.getElementById("accounts-dropdown");
const accountsDropdownBtn = document.getElementById("accounts-dropdown-btn");
const mobileAccountsToggle = document.getElementById("mobile-accounts-toggle");
const mobileAccountsList = document.getElementById("mobile-accounts-list");
const exploreHeaderBtn = document.getElementById("explore-sections-header-btn");
const exploreHeroBtn = document.getElementById("explore-sections-hero-btn");
const explorePanel = document.getElementById("explore-sections-panel");
const exploreBackdrop = document.getElementById("explore-sections-backdrop");
const exploreCloseBtn = document.getElementById("explore-sections-close");
const exploreGrid = document.getElementById("explore-sections-grid");

function setExplorePanelOpen(isOpen) {
  if (!explorePanel || !exploreBackdrop) return;
  explorePanel.hidden = !isOpen;
  exploreBackdrop.hidden = !isOpen;
  document.body.style.overflow = isOpen && window.innerWidth < 900 ? "hidden" : "";
  if (exploreHeaderBtn) exploreHeaderBtn.setAttribute("aria-expanded", String(isOpen));
  if (exploreHeroBtn) exploreHeroBtn.setAttribute("aria-expanded", String(isOpen));
}

[exploreHeaderBtn, exploreHeroBtn].forEach((triggerBtn) => {
  if (!triggerBtn) return;
  triggerBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = explorePanel && !explorePanel.hidden;
    setExplorePanelOpen(!isCurrentlyOpen);
  });
});

if (exploreCloseBtn) {
  exploreCloseBtn.addEventListener("click", () => setExplorePanelOpen(false));
}

if (exploreBackdrop) {
  exploreBackdrop.addEventListener("click", () => setExplorePanelOpen(false));
}

if (explorePanel) {
  document.addEventListener("click", (event) => {
    if (explorePanel.hidden) return;
    if (
      explorePanel.contains(event.target) ||
      (exploreHeaderBtn && exploreHeaderBtn.contains(event.target)) ||
      (exploreHeroBtn && exploreHeroBtn.contains(event.target))
    ) {
      return;
    }
    setExplorePanelOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !explorePanel.hidden) {
      setExplorePanelOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (explorePanel && !explorePanel.hidden) {
      document.body.style.overflow = window.innerWidth < 900 ? "hidden" : "";
    }
  });
}

function setMobileMenuOpen(isOpen) {
  if (!navToggle || !mobileMenu) return;
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  mobileMenu.hidden = !isOpen;
}

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const isCurrentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMobileMenuOpen(!isCurrentlyOpen);
  });

  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setMobileMenuOpen(false);
  setExplorePanelOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      setMobileMenuOpen(false);
  setExplorePanelOpen(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900 && !mobileMenu.hidden) {
      setMobileMenuOpen(false);
  setExplorePanelOpen(false);
    }
  });
}

if (accountsDropdown && accountsDropdownBtn) {
  accountsDropdownBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = accountsDropdown.classList.toggle("is-open");
    accountsDropdownBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!accountsDropdown.contains(event.target)) {
      accountsDropdown.classList.remove("is-open");
      accountsDropdownBtn.setAttribute("aria-expanded", "false");
    }
  });
}

if (mobileAccountsToggle && mobileAccountsList) {
  mobileAccountsToggle.addEventListener("click", () => {
    const expanded = mobileAccountsToggle.getAttribute("aria-expanded") === "true";
    mobileAccountsToggle.setAttribute("aria-expanded", String(!expanded));
    mobileAccountsList.hidden = expanded;
  });
}

/* --------------------------------------------------------------------------
   5. Smooth Internal Anchor Scrolling & Back-to-Top
   -------------------------------------------------------------------------- */
const siteHeader = document.getElementById("site-header");
const backToTopBtn = document.getElementById("back-to-top");

function handleScrollUI() {
  const scrollY = window.scrollY || window.pageYOffset;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollY > 16);
  if (backToTopBtn) backToTopBtn.classList.toggle("is-visible", scrollY > 420);
}

window.addEventListener("scroll", handleScrollUI, { passive: true });
handleScrollUI();

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    });
  });
}

/* --------------------------------------------------------------------------
   6. Active Navigation Link Highlighting (Scrollspy)
   -------------------------------------------------------------------------- */
const navLinks = Array.from(document.querySelectorAll(".nav-link[href], .mobile-nav-link[href]"));
const navSectionIds = Array.from(
  new Set(
    navLinks
      .map((link) => link.getAttribute("href"))
      .filter((href) => href && href.startsWith("#"))
      .map((href) => href.slice(1))
  )
);
const trackedSections = navSectionIds.map((id) => document.getElementById(id)).filter(Boolean);

function setActiveNavLink(activeId) {
  navLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("is-active", isMatch);
    if (isMatch) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateActiveSectionOnScroll() {
  if (!trackedSections.length || document.body.classList.contains("is-section-page-active")) return;
  const offset = 130;
  const scrollPos = (window.scrollY || window.pageYOffset) + offset;

  let currentId = trackedSections[0].id;
  for (const section of trackedSections) {
    if (section.offsetTop <= scrollPos) currentId = section.id;
  }

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    currentId = trackedSections[trackedSections.length - 1].id;
  }
  setActiveNavLink(currentId);
}

window.addEventListener("scroll", updateActiveSectionOnScroll, { passive: true });
updateActiveSectionOnScroll();

/* --------------------------------------------------------------------------
   7. Scroll-Based Fade-In Animations & Structural Counters
   -------------------------------------------------------------------------- */
const revealElements = document.querySelectorAll(".reveal");
if (revealElements.length && "IntersectionObserver" in window && !reducedMotionQuery.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("is-visible"));
}

const counterElements = document.querySelectorAll(".counter[data-target]");
function animateCounter(el) {
  const target = Number.parseInt(el.dataset.target || "0", 10);
  if (!Number.isFinite(target) || target <= 0) return;
  if (reducedMotionQuery.matches) {
    el.textContent = String(target);
    return;
  }
  const duration = 700;
  const startTime = performance.now();
  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.max(1, Math.round(eased * target)));
    if (progress < 1) window.requestAnimationFrame(step);
    else el.textContent = String(target);
  }
  window.requestAnimationFrame(step);
}

if (counterElements.length) {
  if ("IntersectionObserver" in window && !reducedMotionQuery.matches) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterElements.forEach((el) => counterObserver.observe(el));
  } else {
    counterElements.forEach((el) => {
      el.textContent = el.dataset.target || el.textContent;
    });
  }
}

/* --------------------------------------------------------------------------
   8. Shared Accessible Modal Manager
   -------------------------------------------------------------------------- */
let activeModal = null;
let lastTriggerEl = null;

function cleanupModalMedia(modalEl) {
  if (!modalEl) return;
  if (modalEl.id === "pdf-modal") {
    const frame = document.getElementById("pdf-viewer-frame");
    if (frame) frame.removeAttribute("src");
  }
  if (modalEl.id === "video-modal") {
    const player = document.getElementById("video-modal-player");
    const embed = document.getElementById("video-modal-embed");
    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
    }
    if (embed) embed.removeAttribute("src");
  }
  if (modalEl.id === "photo-modal") {
    const stage = document.getElementById("photo-modal-stage");
    const zoomBtn = document.getElementById("photo-zoom-btn");
    if (stage) stage.classList.remove("is-zoomed");
    if (zoomBtn) zoomBtn.setAttribute("aria-pressed", "false");
  }
}

function openModal(modalEl, triggerEl) {
  if (!modalEl) return;
  if (activeModal && activeModal !== modalEl) {
    cleanupModalMedia(activeModal);
    activeModal.hidden = true;
  }
  activeModal = modalEl;
  lastTriggerEl = triggerEl || null;
  modalEl.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = modalEl.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modalEl) {
  const target = modalEl || activeModal;
  if (!target || target.hidden) return;
  cleanupModalMedia(target);
  target.hidden = true;
  document.body.style.overflow = "";
  activeModal = null;
  if (lastTriggerEl) {
    lastTriggerEl.focus();
    lastTriggerEl = null;
  }
}

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal(backdrop);
  });
});

document.querySelectorAll("[data-modal-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-modal-close");
    closeModal(document.getElementById(targetId));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeModal) closeModal(activeModal);
});

async function assetExists(url) {
  if (!url || url.startsWith("blob:") || url.startsWith("data:") || /^https?:\/\//i.test(url)) {
    return Boolean(url);
  }
  if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return true;
  try {
    const res = await window.fetch(url, { method: "HEAD" });
    return res.ok;
  } catch (_) {
    return true;
  }
}

function extractYouTubeInfo(rawUrl) {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    let videoId = "";
    if (host === "youtu.be") {
      videoId = parsed.pathname.slice(1).split("/")[0];
    } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/") ||
        parsed.pathname.startsWith("/live/")
      ) {
        videoId = parsed.pathname.split("/")[2] || "";
      } else {
        videoId = parsed.searchParams.get("v") || "";
      }
    }
    if (!videoId || !/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) return null;
    return {
      videoId,
      embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`,
      thumbUrl: `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`,
    };
  } catch (_) {
    return null;
  }
}

function parseGoogleDriveUrl(rawUrl) {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "docs.google.com") {
      const match = parsed.pathname.match(/^\/(document|spreadsheets|presentation)\/d\/([A-Za-z0-9_-]+)/);
      if (match) {
        const docType = match[1];
        const id = match[2];
        const exportFmt = docType === "spreadsheets" ? "xlsx" : docType === "document" ? "docx" : "pdf";
        return {
          isDrive: true,
          fileId: id,
          directFetchUrl: `https://docs.google.com/${docType}/d/${id}/export?format=${exportFmt}`,
          previewUrl: `https://docs.google.com/${docType}/d/${id}/preview`,
          downloadUrl: `https://docs.google.com/${docType}/d/${id}/export?format=${exportFmt}`,
          openUrl: `https://docs.google.com/${docType}/d/${id}/view`,
          imageUrl: `https://drive.google.com/thumbnail?id=${id}&sz=w1600`,
        };
      }
    }
    if (host === "drive.google.com") {
      const match = parsed.pathname.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
      const fileId = (match && match[1]) || parsed.searchParams.get("id");
      if (fileId) {
        return {
          isDrive: true,
          fileId,
          directFetchUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
          previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
          downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
          openUrl: `https://drive.google.com/file/d/${fileId}/view`,
          imageUrl: `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`,
        };
      }
    }
    return null;
  } catch (_) {
    return null;
  }
}

/* --------------------------------------------------------------------------
   9. Project Concept Modal & Social Placeholders
   -------------------------------------------------------------------------- */
const projectModal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalType = document.getElementById("modal-type");
const modalDesc = document.getElementById("modal-desc");
const modalCloseBtn = document.getElementById("modal-close");
const modalDismissBtn = document.getElementById("modal-dismiss");

document.querySelectorAll(".project-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (!projectModal || !modalTitle || !modalType || !modalDesc) return;
    modalTitle.textContent = link.dataset.projectTitle || "Portfolio Concept";
    modalType.textContent = link.dataset.projectType || "Portfolio Concept";
    modalDesc.textContent = link.dataset.projectDesc || "";
    openModal(projectModal, link);
  });
});

if (modalCloseBtn) modalCloseBtn.addEventListener("click", () => closeModal(projectModal));
if (modalDismissBtn) modalDismissBtn.addEventListener("click", () => closeModal(projectModal));

document.querySelectorAll(".social-placeholder").forEach((placeholder) => {
  placeholder.addEventListener("click", (event) => event.preventDefault());
});

/* --------------------------------------------------------------------------
   10. 16 Accounting & Auditing Sections Definition + Built-in Media Folders
   -------------------------------------------------------------------------- */
const ACCOUNT_SECTIONS = [
  { id: "financial-accounting", num: 1, enTitle: "Financial Accounting", arTitle: "المحاسبة المالية" },
  { id: "intermediate-accounting", num: 2, enTitle: "Intermediate Accounting", arTitle: "المحاسبة المتوسطة" },
  { id: "advanced-accounting", num: 3, enTitle: "Advanced Accounting", arTitle: "المحاسبة المتقدمة" },
  { id: "tax-accounting", num: 4, enTitle: "Tax Accounting", arTitle: "المحاسبة الضريبية" },
  { id: "specialized-accounting", num: 5, enTitle: "Specialized Accounting", arTitle: "المحاسبة المتخصصة" },
  { id: "accounting-jobs", num: 6, enTitle: "Accounting Jobs", arTitle: "وظائف المحاسبة" },
  { id: "accounting-interviews", num: 7, enTitle: "Accounting Interviews", arTitle: "مقابلات العمل المحاسبية" },
  { id: "finance-and-accounting", num: 8, enTitle: "Finance and Accounting", arTitle: "التمويل والمحاسبة" },
  { id: "accounting-systems", num: 9, enTitle: "Accounting Systems", arTitle: "النظم المحاسبية" },
  { id: "accounting-dictionaries", num: 10, enTitle: "Accounting Dictionaries", arTitle: "القواميس والمعاجم المحاسبية" },
  { id: "auditing", num: 11, enTitle: "Auditing", arTitle: "المراجعة والتدقيق" },
  { id: "chartered-accountant", num: 12, enTitle: "Chartered Accountant", arTitle: "المحاسب القانوني المعتمد" },
  { id: "accounting-books", num: 13, enTitle: "Accounting Books", arTitle: "الكتب والمراجع المحاسبية" },
  { id: "newly-graduated-library", num: 14, enTitle: "Library for Newly Graduated Accountants", arTitle: "مكتبة المحاسبين حديثي التخرج" },
  { id: "various-files", num: 15, enTitle: "Various Files", arTitle: "ملفات متنوعة" },
  { id: "visitors-files", num: 16, enTitle: "Files for website Visitors", arTitle: "ملفات زوار الموقع" },
];

function renderExploreSectionsGrid() {
  if (!exploreGrid) return;
  exploreGrid.innerHTML = "";
  ACCOUNT_SECTIONS.forEach((sec) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "explore-section-btn";
    btn.dataset.accountSection = sec.id;

    const enSpan = document.createElement("span");
    enSpan.className = "sec-title-en";
    enSpan.textContent = `${sec.num}. ${sec.enTitle}`;

    const arSpan = document.createElement("span");
    arSpan.className = "sec-title-ar";
    arSpan.lang = "ar";
    arSpan.dir = "rtl";
    arSpan.textContent = sec.arTitle;

    btn.append(enSpan, arSpan);
    exploreGrid.appendChild(btn);
  });
}

if (exploreGrid) {
  renderExploreSectionsGrid();
  exploreGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-account-section]");
    if (!btn) return;
    openAccountSection(btn.dataset.accountSection);
  });
}

const DEFAULT_MEDIA_FOLDERS = [
  {
    id: "folder-cv",
    defaultFormat: "pdf",
    category: "Profile Document",
    title: "ملفات السيرة الذاتية والتعريفية | CV & Profile",
    desc: "مجلد يضم السيرة الذاتية والملفات التعريفية لخالد عبد الواحد.",
    isBuiltIn: true,
  },
  {
    id: "folder-cycle",
    defaultFormat: "pdf",
    category: "Training Material",
    title: "مجلد الدورة المحاسبية العملية | Accounting Cycle",
    desc: "مجلد شامل لملفات وشروحات وتطبيقات الدورة المحاسبية العملية.",
    isBuiltIn: true,
  },
  {
    id: "folder-analysis",
    defaultFormat: "pdf",
    category: "Financial Analysis",
    title: "مجلد التحليل المالي والقوائم | Financial Analysis",
    desc: "مجلد مراجع وأدلة تحليل القوائم المالية والنسب المالية.",
    isBuiltIn: true,
  },
  {
    id: "folder-word",
    defaultFormat: "word",
    category: "Word Documents",
    title: "مجلد مستندات Word | Word Documents",
    desc: "مجلد مخصص لملفات Word (.doc / .docx) للعرض والتحميل.",
    isBuiltIn: true,
  },
  {
    id: "folder-excel",
    defaultFormat: "excel",
    category: "Excel Workbooks",
    title: "مجلد ملفات Excel والجداول | Excel Workbooks",
    desc: "مجلد مخصص لملفات Excel (.xls / .xlsx) والنماذج المحاسبية.",
    isBuiltIn: true,
  },
];

// Built-in items fallback used only if data/library.json cannot be fetched (e.g., file:// preview)
const FALLBACK_BUILTIN_ITEMS = [
  {
    id: "builtin-doc-cv",
    title: "السيرة الذاتية — خالد عبد الواحد (CV)",
    description: "ملف السيرة الذاتية والمؤهلات العلمية والخبرات العملية للأستاذ خالد عبد الواحد.",
    sectionGroup: "media_hub",
    sectionId: "folder-cv",
    fileType: "pdf",
    fileName: "khaled-cv.pdf",
    fileSize: 42461,
    mimeType: "application/pdf",
    downloadUrl: "files/khaled-cv.pdf",
    storagePath: "",
    youtubeUrl: "",
    sourceKind: "repo_static",
  },
  {
    id: "builtin-doc-cycle",
    title: "الدليل العملي للدورة المحاسبية (Accounting Cycle Guide)",
    description: "مرجع تطبيقي شامل يشرح خطوات الدورة المحاسبية من قيود اليومية حتى القوائم المالية.",
    sectionGroup: "media_hub",
    sectionId: "folder-cycle",
    fileType: "pdf",
    fileName: "accounting-cycle-guide.pdf.pdf",
    fileSize: 13383855,
    mimeType: "application/pdf",
    downloadUrl: "files/accounting-cycle-guide.pdf.pdf",
    storagePath: "",
    youtubeUrl: "",
    sourceKind: "repo_static",
  },
  {
    id: "builtin-doc-analysis",
    title: "دليل تحليل القوائم المالية (Financial Analysis Guide)",
    description: "دليل عملي لقراءة وتحليل القوائم المالية وحساب النسب المالية وتقييم الأداء.",
    sectionGroup: "media_hub",
    sectionId: "folder-analysis",
    fileType: "pdf",
    fileName: "financial-analysis-guide.pdf.pdf",
    fileSize: 851410,
    mimeType: "application/pdf",
    downloadUrl: "files/financial-analysis-guide.pdf.pdf",
    storagePath: "",
    youtubeUrl: "",
    sourceKind: "repo_static",
  },
];

const FORMAT_META = {
  pdf: { badge: "PDF", label: "PDF Document", iconClass: "" },
  word: { badge: "WORD", label: "Word Document", iconClass: "is-word" },
  excel: { badge: "EXCEL", label: "Excel Workbook", iconClass: "is-excel" },
};

const CATEGORY_LABELS = {
  training: "التدريب العملي | Training",
  workshops: "ورش العمل | Workshops",
  analytics: "الإكسل والتحليل | Analytics",
  "accounting-cycle": "الدورة المحاسبية",
  "financial-analysis": "التحليل المالي",
  youtube: "YouTube",
};

/* --------------------------------------------------------------------------
   11. GitHub Repository Permanent Storage & Owner Token Authentication
   -------------------------------------------------------------------------- */
const GITHUB_TOKEN_LOCAL_KEY = "ata-gh-owner-token";
const GITHUB_TOKEN_SESSION_KEY = "ata-gh-owner-session-token";

let githubToken = "";
let githubBranch = "main";
let ownerAuthenticated = false;

let cloudItems = [...FALLBACK_BUILTIN_ITEMS];
let customFolders = [];
let cloudInquiries = [];
let cloudArticles = [];
const sessionPreviewUrls = new Map();

let activeDocFilter = "all";
let activePhotoFilter = "all";
let activeVideoFilter = "all";
let photoDeleteMode = false;
let videoDeleteMode = false;
let activeFolderModalId = "";
let activeAccountSectionId = "";

const cloudSetupBanner = document.getElementById("firebase-setup-banner");

function showSyncNotice(message) {
  if (!cloudSetupBanner) return;
  cloudSetupBanner.textContent = message;
  cloudSetupBanner.hidden = !message;
}

function getStoredGitHubToken() {
  try {
    return (
      window.sessionStorage.getItem(GITHUB_TOKEN_SESSION_KEY) ||
      window.localStorage.getItem(GITHUB_TOKEN_LOCAL_KEY) ||
      ""
    );
  } catch (_) {
    return "";
  }
}

function saveGitHubToken(token, remember) {
  githubToken = token;
  try {
    window.sessionStorage.setItem(GITHUB_TOKEN_SESSION_KEY, token);
    if (remember) {
      window.localStorage.setItem(GITHUB_TOKEN_LOCAL_KEY, token);
    } else {
      window.localStorage.removeItem(GITHUB_TOKEN_LOCAL_KEY);
    }
  } catch (_) {
    // Ignore storage error
  }
}

function clearGitHubToken() {
  githubToken = "";
  ownerAuthenticated = false;
  try {
    window.sessionStorage.removeItem(GITHUB_TOKEN_SESSION_KEY);
    window.localStorage.removeItem(GITHUB_TOKEN_LOCAL_KEY);
  } catch (_) {
    // Ignore storage error
  }
}

function encodeRepoPath(path) {
  return path
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
}

function utf8ToBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return window.btoa(binary);
}

function base64ToUtf8(base64) {
  const clean = (base64 || "").replace(/\s+/g, "");
  const binary = window.atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const commaIdx = result.indexOf(",");
      resolve(commaIdx !== -1 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(reader.error || new Error("Failed to read file"));
    reader.readAsDataURL(blob);
  });
}

function generateItemId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return `${prefix}-${window.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function resolveViewerUrl(url) {
  if (url && sessionPreviewUrls.has(url)) {
    return sessionPreviewUrls.get(url);
  }
  return url || "";
}

async function githubRequest(url, options = {}) {
  const headers = {
    Accept: "application/vnd.github+json",
    ...(options.headers || {}),
  };
  if (githubToken) {
    headers.Authorization = `Bearer ${githubToken}`;
  }
  return window.fetch(url, { ...options, headers });
}

async function verifyGitHubToken(token) {
  const res = await window.fetch(
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
  if (!res.ok) {
    if (res.status === 401) {
      throw new Error(t("الرمز غير صحيح أو منتهي الصلاحية.", "Invalid or expired GitHub token."));
    }
    throw new Error(
      t(`تعذر الوصول لمستودع GitHub (رمز الخطأ ${res.status}).`, `GitHub check failed (${res.status}).`)
    );
  }
  const repo = await res.json();
  if (!repo.permissions || !repo.permissions.push) {
    throw new Error(
      t(
        "الرمز لا يملك صلاحية الكتابة (Contents: Read and write) على مستودع portfolio.",
        "Token lacks write permission (Contents: Read and write) on repository."
      )
    );
  }
  githubBranch = repo.default_branch || "main";
  return repo;
}

async function getRepoFileFromGitHub(path) {
  const url = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${encodeRepoPath(path)}?ref=${encodeURIComponent(githubBranch)}&t=${Date.now()}`;
  const res = await githubRequest(url, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(t(`خطأ في قراءة ${path} من GitHub (${res.status}).`, `Failed reading ${path} (${res.status}).`));
  }
  return res.json();
}

async function putFileToGitHub(path, base64Content, commitMessage, knownSha) {
  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${encodeRepoPath(path)}`;
  let sha = knownSha;
  if (sha === undefined) {
    const existing = await getRepoFileFromGitHub(path);
    sha = existing ? existing.sha : null;
  }

  const body = {
    message: commitMessage,
    content: base64Content,
    branch: githubBranch,
  };
  if (sha) body.sha = sha;

  let res = await githubRequest(apiUrl, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (res.status === 409) {
    const fresh = await getRepoFileFromGitHub(path);
    if (fresh && fresh.sha) {
      body.sha = fresh.sha;
      res = await githubRequest(apiUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }
  }

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(
      errBody.message || t(`فشل حفظ الملف على GitHub (${res.status}).`, `GitHub upload failed (${res.status}).`)
    );
  }
  return res.json();
}

async function removeFromCloudStorage(storagePath) {
  if (!storagePath || !ownerAuthenticated || !githubToken) return;
  try {
    const existing = await getRepoFileFromGitHub(storagePath);
    if (!existing || !existing.sha) return;
    const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${encodeRepoPath(storagePath)}`;
    await githubRequest(apiUrl, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Remove file ${storagePath}`,
        sha: existing.sha,
        branch: githubBranch,
      }),
    });
  } catch (err) {
    console.error("GitHub file delete error:", err);
  }
}

async function saveLibraryJsonToGitHub(commitMessage) {
  if (!ownerAuthenticated || !githubToken) {
    throw new Error(t("يجب تسجيل الدخول برمز GitHub للمالك أولاً.", "Owner GitHub token required."));
  }
  const payload = {
    customFolders,
    inquiries: cloudInquiries,
    articles: cloudArticles,
    items: cloudItems,
  };
  const base64 = utf8ToBase64(JSON.stringify(payload, null, 2));
  await putFileToGitHub(LIBRARY_DATA_PATH, base64, commitMessage || "Update library catalog");
  showSyncNotice(
    t(
      "تم الحفظ نهائياً في مستودع GitHub! سيظهر التحديث لجميع الزوار تلقائياً خلال 30–60 ثانية بعد تحديث GitHub Pages.",
      "Saved permanently to GitHub! Visitors will see updates automatically within 30–60 seconds as GitHub Pages rebuilds."
    )
  );
}

async function refreshCloudData() {
  try {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      const res = await window.fetch(`${LIBRARY_DATA_PATH}?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.items)) cloudItems = data.items;
        if (Array.isArray(data.customFolders)) {
          customFolders = data.customFolders.map((f) => ({ ...f, isBuiltIn: false }));
        }
        cloudInquiries = Array.isArray(data.inquiries) ? data.inquiries : [];
        cloudArticles = Array.isArray(data.articles) ? data.articles : [];
        renderAllViews();
        return;
      }
    }
    if (githubToken) {
      const repoFile = await getRepoFileFromGitHub(LIBRARY_DATA_PATH);
      if (repoFile && repoFile.content) {
        const data = JSON.parse(base64ToUtf8(repoFile.content));
        if (Array.isArray(data.items)) cloudItems = data.items;
        if (Array.isArray(data.customFolders)) {
          customFolders = data.customFolders.map((f) => ({ ...f, isBuiltIn: false }));
        }
        cloudInquiries = Array.isArray(data.inquiries) ? data.inquiries : [];
        cloudArticles = Array.isArray(data.articles) ? data.articles : [];
      }
    }
  } catch (err) {
    console.warn("Using fallback catalog data:", err);
  }
  renderAllViews();
}

async function initCloudBackend() {
  await refreshCloudData();
  const savedToken = getStoredGitHubToken();
  if (savedToken) {
    try {
      await verifyGitHubToken(savedToken);
      githubToken = savedToken;
      ownerAuthenticated = true;
      await refreshCloudData();
    } catch (_) {
      clearGitHubToken();
    }
  }
  renderAllViews();
}

function getAllFolders() {
  const merged = [...DEFAULT_MEDIA_FOLDERS];
  customFolders.forEach((cf) => {
    if (!merged.some((f) => f.id === cf.id)) merged.push(cf);
  });
  return merged;
}

function getMediaHubDocuments() {
  return cloudItems.filter(
    (item) =>
      item.sectionGroup === "media_hub" &&
      (item.fileType === "pdf" || item.fileType === "word" || item.fileType === "excel")
  );
}

function getMediaHubPhotos() {
  return cloudItems.filter(
    (item) => item.sectionGroup === "media_hub" && item.fileType === "image"
  );
}

function getMediaHubVideos() {
  return cloudItems.filter(
    (item) => item.sectionGroup === "media_hub" && item.fileType === "video"
  );
}

function getAccountSectionPdfs(sectionId) {
  return cloudItems.filter(
    (item) =>
      item.sectionGroup === "accounts_pdf" &&
      item.sectionId === sectionId &&
      item.fileType === "pdf"
  );
}

function sanitizeFilename(name) {
  return (name || "file").replace(/[^a-zA-Z0-9._\-\u0600-\u06FF]/g, "_");
}

function inferMimeType(file, explicitKind) {
  if (file && file.type) return file.type;
  const lower = ((file && file.name) || "").toLowerCase();
  if (lower.endsWith(".pdf") || explicitKind === "pdf") return "application/pdf";
  if (lower.endsWith(".docx"))
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  if (lower.endsWith(".doc") || explicitKind === "word") return "application/msword";
  if (lower.endsWith(".xlsx"))
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  if (lower.endsWith(".xls") || explicitKind === "excel") return "application/vnd.ms-excel";
  if (lower.endsWith(".csv")) return "text/csv";
  if (explicitKind === "image" || explicitKind === "photo") return "image/jpeg";
  if (explicitKind === "video") return "video/mp4";
  return "application/octet-stream";
}

function isPdfFile(fileOrBlob, fileName) {
  const type = (fileOrBlob && fileOrBlob.type) || "";
  const lower = (fileName || (fileOrBlob && fileOrBlob.name) || "").toLowerCase();
  return type === "application/pdf" || lower.endsWith(".pdf");
}

async function uploadBlobToCloudStorage(relativeSubPath, fileOrBlob) {
  if (!ownerAuthenticated || !githubToken) {
    throw new Error(t("يجب تسجيل الدخول برمز GitHub للمالك أولاً.", "Owner GitHub token required."));
  }
  const storagePath = `${UPLOADS_BASE_DIR}/${relativeSubPath}`;
  const base64 = await blobToBase64(fileOrBlob);
  await putFileToGitHub(storagePath, base64, `Upload ${storagePath}`, null);
  const blobUrl = URL.createObjectURL(fileOrBlob);
  sessionPreviewUrls.set(storagePath, blobUrl);
  return { downloadUrl: storagePath, storagePath };
}

async function fetchGoogleDrivePdfBlob(rawUrl) {
  const drive = parseGoogleDriveUrl(rawUrl);
  if (!drive) {
    throw new Error(t("رابط Google Drive غير صالح.", "Invalid Google Drive URL."));
  }

  let response;
  try {
    response = await window.fetch(drive.directFetchUrl, { mode: "cors" });
  } catch (_) {
    throw new Error(
      t(
        `حظرت سياسة CORS في Google Drive قراءة الملف تلقائياً من المتصفح. حمّل الملف عبر الرابط المباشر (${drive.downloadUrl}) ثم ارفعه من جهازك ليُحفظ دائماً في GitHub.`,
        `Google Drive CORS prevented direct browser import. Download the file from (${drive.downloadUrl}) and upload it from your computer.`
      )
    );
  }

  if (!response.ok) {
    throw new Error(t("تعذر تنزيل الملف من Google Drive. تأكد أن مشاركة الملف عامة.", "Failed to fetch file from Google Drive."));
  }

  const blob = await response.blob();
  const contentType = response.headers.get("content-type") || blob.type || "";
  if (contentType.includes("text/html")) {
    throw new Error(
      t(
        `أعاد Google Drive صفحة تأكيد HTML بدلاً من ملف PDF (بسبب قيود Drive). نزّل الملف على جهازك من (${drive.downloadUrl}) ثم ارفعه هنا مباشرة إلى مستودع GitHub.`,
        `Google Drive returned an HTML interstitial page instead of the raw PDF. Download it from (${drive.downloadUrl}) and upload it directly.`
      )
    );
  }

  const pdfBlob =
    blob.type === "application/pdf" ? blob : new Blob([blob], { type: "application/pdf" });
  return {
    blob: pdfBlob,
    fileName: `drive-${drive.fileId}.pdf`,
  };
}

async function deleteCloudItem(item) {
  if (!ownerAuthenticated || !githubToken) {
    openOwnerLoginModal();
    return;
  }
  if (!item) return;

  const confirmed = window.confirm(
    t(`هل أنت متأكد من حذف "${item.title}"؟`, `Are you sure you want to delete "${item.title}"?`)
  );
  if (!confirmed) return;

  if (item.storagePath) {
    await removeFromCloudStorage(item.storagePath);
  }
  cloudItems = cloudItems.filter((entry) => entry.id !== item.id);
  await saveLibraryJsonToGitHub(`Delete item: ${item.title}`);
  renderAllViews();
}

/* --------------------------------------------------------------------------
   12. Document Viewer, Photo Lightbox (with Zoom), and Video Player
   -------------------------------------------------------------------------- */
const pdfModal = document.getElementById("pdf-modal");
const pdfModalBadge = document.getElementById("pdf-modal-badge");
const pdfModalTitle = document.getElementById("pdf-modal-title");
const pdfViewerFrame = document.getElementById("pdf-viewer-frame");
const pdfMissingNotice = document.getElementById("pdf-missing-notice");
const pdfMissingMessage = document.getElementById("pdf-missing-message");
const pdfMissingPath = document.getElementById("pdf-missing-path");
const pdfOpenTab = document.getElementById("pdf-open-tab");
const pdfModalDownload = document.getElementById("pdf-modal-download");
const pdfModalClose = document.getElementById("pdf-modal-close");

function findDocumentById(docId) {
  return cloudItems.find((entry) => entry.id === docId) || null;
}

function isMobilePdfEnvironment() {
  return window.innerWidth < 768 || /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent || "");
}

async function openPdfResource(doc, trigger) {
  if (!doc || !pdfModal || !pdfModalTitle || !pdfViewerFrame) return;

  const fileType = doc.fileType || "pdf";
  const fmt = FORMAT_META[fileType] || FORMAT_META.pdf;
  const rawUrl = resolveViewerUrl(doc.downloadUrl || "");
  const drive = parseGoogleDriveUrl(rawUrl);

  const previewUrl = drive ? drive.previewUrl : rawUrl;
  const downloadUrl = drive ? drive.downloadUrl : rawUrl;
  const openUrl = drive ? drive.openUrl : rawUrl;

  if (fileType === "pdf" && !drive && openUrl && isMobilePdfEnvironment()) {
    const newWin = window.open(openUrl, "_blank", "noopener,noreferrer");
    if (newWin) return;
  }

  if (pdfModalBadge) pdfModalBadge.textContent = `${fmt.badge} Viewer`;
  pdfModalTitle.textContent = doc.title;
  if (pdfOpenTab) pdfOpenTab.setAttribute("href", openUrl || "#");
  if (pdfModalDownload) {
    pdfModalDownload.setAttribute("href", downloadUrl || "#");
    pdfModalDownload.setAttribute("download", doc.fileName || `${doc.title}.${fileType}`);
    pdfModalDownload.textContent = t(`تحميل ${fmt.badge}`, `Download ${fmt.badge}`);
  }
  if (pdfMissingPath) pdfMissingPath.textContent = doc.fileName || rawUrl;

  openModal(pdfModal, trigger);

  if (drive) {
    if (pdfMissingNotice) pdfMissingNotice.hidden = true;
    pdfViewerFrame.hidden = false;
    pdfViewerFrame.setAttribute("src", previewUrl);
    return;
  }

  if (fileType === "word" || fileType === "excel") {
    let absoluteUrl = rawUrl;
    try {
      absoluteUrl = new URL(rawUrl, window.location.href).href;
    } catch (_) {
      absoluteUrl = rawUrl;
    }
    const isPublicHttp = /^https?:\/\//i.test(absoluteUrl) && !/localhost|127\.0\.0\.1/i.test(absoluteUrl);
    if (isPublicHttp) {
      if (pdfMissingNotice) pdfMissingNotice.hidden = true;
      pdfViewerFrame.hidden = false;
      pdfViewerFrame.setAttribute(
        "src",
        `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(absoluteUrl)}`
      );
    } else {
      pdfViewerFrame.hidden = true;
      pdfViewerFrame.removeAttribute("src");
      if (pdfMissingMessage) {
        pdfMissingMessage.innerHTML = t(
          `<strong>${fmt.label}:</strong> المعاينة المباشرة لملفات Office تعمل عند فتح الموقع على GitHub Pages. يمكنك الضغط على <strong>تحميل ${fmt.badge}</strong> بالأسفل.`,
          `<strong>${fmt.label}:</strong> Click <strong>Download ${fmt.badge}</strong> below to open this file.`
        );
      }
      if (pdfMissingNotice) pdfMissingNotice.hidden = false;
    }
    return;
  }

  const exists = await assetExists(rawUrl);
  if (exists && rawUrl) {
    if (pdfMissingNotice) pdfMissingNotice.hidden = true;
    pdfViewerFrame.hidden = false;
    pdfViewerFrame.onerror = () => {
      if (openUrl) window.open(openUrl, "_blank", "noopener,noreferrer");
      pdfViewerFrame.hidden = true;
      if (pdfMissingNotice) pdfMissingNotice.hidden = false;
    };
    pdfViewerFrame.setAttribute("src", previewUrl);
  } else {
    pdfViewerFrame.hidden = true;
    pdfViewerFrame.removeAttribute("src");
    if (pdfMissingMessage) {
      pdfMissingMessage.innerHTML = t(
        `<strong>تعذر عرض الملف:</strong> المسار (<code>${doc.fileName || rawUrl}</code>) غير متاح حالياً.`,
        `<strong>Document Not Found:</strong> File (<code>${doc.fileName || rawUrl}</code>) is unavailable.`
      );
    }
    if (pdfMissingNotice) pdfMissingNotice.hidden = false;
  }
}

async function openDocumentViewer(itemId, trigger) {
  const doc = findDocumentById(itemId);
  if (!doc) return;
  return openPdfResource(doc, trigger);
}

if (pdfModalClose) pdfModalClose.addEventListener("click", () => closeModal(pdfModal));

const photoModal = document.getElementById("photo-modal");
const photoModalStage = document.getElementById("photo-modal-stage");
const photoModalTitle = document.getElementById("photo-modal-title");
const photoModalImg = document.getElementById("photo-modal-img");
const photoModalDesc = document.getElementById("photo-modal-desc");
const photoMissingNotice = document.getElementById("photo-missing-notice");
const photoMissingPath = document.getElementById("photo-missing-path");
const photoZoomBtn = document.getElementById("photo-zoom-btn");
const photoModalDownload = document.getElementById("photo-modal-download");

function togglePhotoZoom() {
  if (!photoModalStage || !photoZoomBtn) return;
  const zoomed = photoModalStage.classList.toggle("is-zoomed");
  photoZoomBtn.setAttribute("aria-pressed", String(zoomed));
  photoZoomBtn.textContent = zoomed
    ? t("تصغير / Fit", "Fit Screen")
    : t("تكبير / Zoom", "Zoom");
}

if (photoZoomBtn) photoZoomBtn.addEventListener("click", togglePhotoZoom);
if (photoModalImg) photoModalImg.addEventListener("click", togglePhotoZoom);

function openPhotoLightbox(photoId, trigger) {
  const photo = cloudItems.find((entry) => entry.id === photoId);
  if (!photo || !photoModal || !photoModalImg) return;

  const drive = parseGoogleDriveUrl(photo.downloadUrl);
  const src = drive ? drive.imageUrl : resolveViewerUrl(photo.downloadUrl);

  if (photoModalTitle) photoModalTitle.textContent = photo.title;
  if (photoModalDesc) photoModalDesc.textContent = photo.description || "";
  if (photoMissingPath) photoMissingPath.textContent = photo.fileName || src;
  if (photoMissingNotice) photoMissingNotice.hidden = true;
  if (photoModalStage) photoModalStage.classList.remove("is-zoomed");
  if (photoZoomBtn) {
    photoZoomBtn.setAttribute("aria-pressed", "false");
    photoZoomBtn.textContent = t("تكبير / Zoom", "Zoom");
  }
  if (photoModalDownload) {
    photoModalDownload.href = src || "#";
    photoModalDownload.setAttribute("download", photo.fileName || "photo.jpg");
  }

  photoModalImg.hidden = false;
  photoModalImg.alt = photo.title;
  photoModalImg.onerror = () => {
    photoModalImg.hidden = true;
    if (photoMissingNotice) photoMissingNotice.hidden = false;
  };
  photoModalImg.src = src;

  openModal(photoModal, trigger);
}

const videoModal = document.getElementById("video-modal");
const videoModalTitle = document.getElementById("video-modal-title");
const videoModalDesc = document.getElementById("video-modal-desc");
const videoPlayer = document.getElementById("video-modal-player");
const videoEmbed = document.getElementById("video-modal-embed");
const videoMissingNotice = document.getElementById("video-missing-notice");
const videoMissingPath = document.getElementById("video-missing-path");
const videoModalDownload = document.getElementById("video-modal-download");

async function openVideoPlayer(videoId, trigger) {
  const video = cloudItems.find((entry) => entry.id === videoId);
  if (!video || !videoModal) return;

  const src = resolveViewerUrl(video.youtubeUrl || video.downloadUrl || "");
  if (videoModalTitle) videoModalTitle.textContent = video.title;
  if (videoModalDesc) videoModalDesc.textContent = video.description || "";
  if (videoMissingPath) videoMissingPath.textContent = video.fileName || src;

  if (videoPlayer) videoPlayer.hidden = true;
  if (videoEmbed) videoEmbed.hidden = true;
  if (videoMissingNotice) videoMissingNotice.hidden = true;

  const ytInfo = extractYouTubeInfo(src);
  if (videoModalDownload) {
    if (ytInfo || !video.downloadUrl) {
      videoModalDownload.hidden = true;
    } else {
      videoModalDownload.hidden = false;
      videoModalDownload.href = video.downloadUrl;
      videoModalDownload.setAttribute("download", video.fileName || "video.mp4");
    }
  }

  openModal(videoModal, trigger);

  if (ytInfo && videoEmbed) {
    videoEmbed.hidden = false;
    videoEmbed.src = ytInfo.embedUrl;
    return;
  }

  if (!src || !videoPlayer) {
    if (videoMissingNotice) videoMissingNotice.hidden = false;
    return;
  }

  videoPlayer.hidden = false;
  videoPlayer.onerror = () => {
    videoPlayer.hidden = true;
    if (videoMissingNotice) videoMissingNotice.hidden = false;
  };
  videoPlayer.src = src;
}

/* --------------------------------------------------------------------------
   13. Dedicated 16-Section PDF Page View + Media Hub Renderers
   -------------------------------------------------------------------------- */
const accountSectionView = document.getElementById("account-section-view");
const accountSectionBack = document.getElementById("account-section-back");
const accountSectionTitle = document.getElementById("account-section-title");
const accountSectionSubtitle = document.getElementById("account-section-subtitle");
const accountSectionCount = document.getElementById("account-section-count");
const accountOwnerUploadBar = document.getElementById("account-owner-upload-bar");
const accountSectionSearch = document.getElementById("account-section-search");
const accountSectionGrid = document.getElementById("account-section-grid");

const accountPdfUploadForm = document.getElementById("account-pdf-upload-form");
const accountEditItemId = document.getElementById("account-edit-item-id");
const accountPdfTitle = document.getElementById("account-pdf-title");
const accountPdfDesc = document.getElementById("account-pdf-desc");
const accountPdfFiles = document.getElementById("account-pdf-files");
const accountFilesSelectionInfo = document.getElementById("account-files-selection-info");
const accountDriveLinks = document.getElementById("account-drive-links");
const accountPdfSubmit = document.getElementById("account-pdf-submit");
const accountCancelReplaceBtn = document.getElementById("account-cancel-replace-btn");
const accountProgressWrap = document.getElementById("account-upload-progress-wrap");
const accountProgressBar = document.getElementById("account-upload-progress-bar");
const accountUploadFeedback = document.getElementById("account-upload-feedback");

function createSvgIcon(pathsMarkup) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = pathsMarkup;
  return svg;
}

function renderAccountSectionPage() {
  if (!accountSectionView || !activeAccountSectionId) return;
  const sec = ACCOUNT_SECTIONS.find((s) => s.id === activeAccountSectionId);
  if (!sec) return;

  if (accountSectionTitle) accountSectionTitle.textContent = `${sec.num}. ${sec.enTitle}`;
  if (accountSectionSubtitle) {
    accountSectionSubtitle.textContent =
      currentLang === "ar"
        ? `قسم ${sec.arTitle} — مكتبة ملفات PDF المتخصصة للعرض والتحميل المباشر لجميع الزوار.`
        : `${sec.arTitle} — Specialized PDF library open for visitors to preview and download.`;
  }
  if (accountOwnerUploadBar) {
    accountOwnerUploadBar.hidden = !ownerAuthenticated;
  }

  document.querySelectorAll(".dropdown-section-btn, .explore-section-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.accountSection === sec.id);
  });

  const allPdfs = getAccountSectionPdfs(sec.id);
  if (accountSectionCount) {
    accountSectionCount.textContent = t(`${allPdfs.length} ملف PDF`, `${allPdfs.length} PDF Files`);
  }

  const query = accountSectionSearch ? accountSectionSearch.value.trim().toLowerCase() : "";
  const filtered = allPdfs.filter(
    (doc) =>
      !query ||
      (doc.title || "").toLowerCase().includes(query) ||
      (doc.description || "").toLowerCase().includes(query) ||
      (doc.fileName || "").toLowerCase().includes(query)
  );

  if (!accountSectionGrid) return;
  accountSectionGrid.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-grid-state";
    empty.textContent = query
      ? t("لا توجد ملفات PDF مطابقة لبحثك في هذا القسم.", "No matching PDF files in this section.")
      : t("لا توجد ملفات PDF مرفوعة في هذا القسم بعد.", "No PDF files uploaded to this section yet.");
    accountSectionGrid.appendChild(empty);
    return;
  }

  filtered.forEach((doc) => {
    const card = document.createElement("article");
    card.className = "pdf-card reveal is-visible";

    const header = document.createElement("div");
    header.className = "pdf-card-header";
    const iconBox = document.createElement("div");
    iconBox.className = "pdf-icon-box";
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(
      createSvgIcon(
        '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="M8 13h8"></path><path d="M8 17h5"></path>'
      )
    );
    const ext = document.createElement("span");
    ext.className = "pdf-ext";
    ext.textContent = "PDF";
    iconBox.appendChild(ext);

    const cat = document.createElement("span");
    cat.className = "pdf-category";
    cat.textContent = sec.enTitle;
    header.append(iconBox, cat);

    const h4 = document.createElement("h4");
    h4.textContent = doc.title;

    const p = document.createElement("p");
    p.textContent = doc.description || t("ملف PDF متاح للمعاينة والتحميل.", "PDF document ready to view and download.");

    const meta = document.createElement("div");
    meta.className = "pdf-meta";
    const span = document.createElement("span");
    const code = document.createElement("code");
    code.textContent = doc.fileName || "document.pdf";
    span.append(t("الملف: ", "File: "), code);
    meta.appendChild(span);

    const actions = document.createElement("div");
    actions.className = "pdf-actions";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-primary doc-view-btn";
    viewBtn.dataset.docId = doc.id;
    viewBtn.textContent = t("معاينة PDF", "Preview PDF");

    const dlBtn = document.createElement("a");
    dlBtn.href = doc.downloadUrl || "#";
    dlBtn.setAttribute("target", "_blank");
    dlBtn.setAttribute("rel", "noopener noreferrer");
    dlBtn.setAttribute("download", doc.fileName || "document.pdf");
    dlBtn.className = "btn btn-secondary pdf-download-btn";
    dlBtn.textContent = t("تحميل PDF", "Download PDF");

    actions.append(viewBtn, dlBtn);
    card.append(header, h4, p, meta, actions);

    if (ownerAuthenticated) {
      const ownerBar = document.createElement("div");
      ownerBar.className = "owner-card-actions";

      const replaceBtn = document.createElement("button");
      replaceBtn.type = "button";
      replaceBtn.className = "btn btn-secondary btn-sm account-replace-btn";
      replaceBtn.dataset.itemId = doc.id;
      replaceBtn.textContent = t("استبدال", "Replace");

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger btn-sm cloud-delete-btn";
      deleteBtn.dataset.itemId = doc.id;
      deleteBtn.textContent = t("حذف", "Delete");

      ownerBar.append(replaceBtn, deleteBtn);
      card.appendChild(ownerBar);
    }

    accountSectionGrid.appendChild(card);
  });
}

function openAccountSection(sectionId) {
  const sec = ACCOUNT_SECTIONS.find((s) => s.id === sectionId);
  if (!sec || !accountSectionView) return;

  activeAccountSectionId = sec.id;
  if (accountSectionSearch) accountSectionSearch.value = "";
  resetAccountReplaceState();

  document.body.classList.add("is-section-page-active");
  accountSectionView.hidden = false;

  if (accountsDropdown && accountsDropdownBtn) {
    accountsDropdown.classList.remove("is-open");
    accountsDropdownBtn.setAttribute("aria-expanded", "false");
  }
  setMobileMenuOpen(false);
  setExplorePanelOpen(false);

  const nextHash = `#section/${sec.id}`;
  if (window.location.hash !== nextHash && window.history && window.history.pushState) {
    window.history.pushState(null, "", nextHash);
  }

  renderAccountSectionPage();
  window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
}

function closeAccountSectionView() {
  if (!accountSectionView) return;
  activeAccountSectionId = "";
  accountSectionView.hidden = true;
  document.body.classList.remove("is-section-page-active");
  document.querySelectorAll(".dropdown-section-btn, .explore-section-btn").forEach((btn) => {
    btn.classList.remove("is-active");
  });
}

document.querySelectorAll("[data-account-section]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openAccountSection(btn.dataset.accountSection);
  });
});

if (accountSectionBack) {
  accountSectionBack.addEventListener("click", () => {
    closeAccountSectionView();
    if (window.history && window.history.pushState) {
      window.history.pushState(null, "", "#home");
    }
    window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
  });
}

if (accountSectionSearch) {
  accountSectionSearch.addEventListener("input", renderAccountSectionPage);
}

// Smooth scrolling for normal anchor links (also exits dedicated 16-section page mode cleanly)
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  if (link.classList.contains("project-link") || link.classList.contains("social-placeholder")) return;

  const hash = link.getAttribute("href");
  if (!hash || hash === "#" || hash.startsWith("#section/")) return;

  if (document.body.classList.contains("is-section-page-active")) {
    closeAccountSectionView();
  }
  setExplorePanelOpen(false);
  setMobileMenuOpen(false);

  const target = document.querySelector(hash);
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({
    behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    block: "start",
  });

  if (window.history && window.history.pushState) {
    window.history.pushState(null, "", hash);
  }
});

function syncHashRoute() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#section/")) {
    const slug = hash.slice("#section/".length);
    if (ACCOUNT_SECTIONS.some((s) => s.id === slug)) {
      openAccountSection(slug);
      return;
    }
  }
  if (document.body.classList.contains("is-section-page-active")) {
    closeAccountSectionView();
  }
  setExplorePanelOpen(false);
  setMobileMenuOpen(false);
}

window.addEventListener("hashchange", syncHashRoute);

/* --------------------------------------------------------------------------
   14. Account Section Multi-PDF Upload + Replace (Firebase Storage + Firestore)
   -------------------------------------------------------------------------- */
function resetAccountReplaceState() {
  if (accountEditItemId) accountEditItemId.value = "";
  if (accountPdfFiles) accountPdfFiles.multiple = true;
  if (accountCancelReplaceBtn) accountCancelReplaceBtn.hidden = true;
  if (accountPdfSubmit) {
    accountPdfSubmit.textContent = I18N_UI[currentLang].btn_upload_pdfs;
  }
  if (accountFilesSelectionInfo) {
    accountFilesSelectionInfo.hidden = true;
    accountFilesSelectionInfo.textContent = "";
  }
}

if (accountCancelReplaceBtn) {
  accountCancelReplaceBtn.addEventListener("click", () => {
    if (accountPdfUploadForm) accountPdfUploadForm.reset();
    resetAccountReplaceState();
  });
}

if (accountPdfFiles && accountFilesSelectionInfo) {
  accountPdfFiles.addEventListener("change", () => {
    const files = accountPdfFiles.files ? Array.from(accountPdfFiles.files) : [];
    if (!files.length) {
      accountFilesSelectionInfo.hidden = true;
      accountFilesSelectionInfo.textContent = "";
      return;
    }
    const invalid = files.filter((f) => !isPdfFile(f));
    if (invalid.length) {
      accountFilesSelectionInfo.hidden = false;
      accountFilesSelectionInfo.textContent = t(
        `يُسمح بملفات PDF فقط. الملفات المرفوضة: ${invalid.map((f) => f.name).join(" ، ")}`,
        `PDF files only allowed. Rejected: ${invalid.map((f) => f.name).join(", ")}`
      );
      return;
    }
    const names = files.slice(0, 4).map((f) => f.name).join(" ، ");
    const extra = files.length > 4 ? ` (+${files.length - 4})` : "";
    accountFilesSelectionInfo.hidden = false;
    accountFilesSelectionInfo.textContent = t(
      `تم اختيار ${files.length} ملف PDF جاهز للرفع: ${names}${extra}`,
      `${files.length} PDF file(s) ready: ${names}${extra}`
    );
  });
}

if (accountPdfUploadForm && accountUploadFeedback) {
  accountPdfUploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    accountUploadFeedback.className = "form-feedback";

    if (!ownerAuthenticated || !githubToken) {
      accountUploadFeedback.classList.add("is-error");
      accountUploadFeedback.textContent = t(
        "يجب تسجيل الدخول برمز GitHub للمالك أولاً.",
        "Owner GitHub token authentication required."
      );
      return;
    }

    const secId = activeAccountSectionId;
    if (!secId) return;

    const editId = accountEditItemId ? accountEditItemId.value.trim() : "";
    const existingItem = editId ? cloudItems.find((i) => i.id === editId) : null;
    const baseTitle = accountPdfTitle ? accountPdfTitle.value.trim() : "";
    const desc = accountPdfDesc ? accountPdfDesc.value.trim() : "";
    const files = accountPdfFiles && accountPdfFiles.files ? Array.from(accountPdfFiles.files) : [];
    const driveLines = splitInputUrlLines(accountDriveLinks ? accountDriveLinks.value.trim() : "");

    const invalidFiles = files.filter((f) => !isPdfFile(f));
    if (invalidFiles.length) {
      accountUploadFeedback.classList.add("is-error");
      accountUploadFeedback.textContent = t(
        "يُقبل رفع ملفات PDF فقط داخل هذا القسم.",
        "Only PDF files are accepted in this section."
      );
      return;
    }

    if (!files.length && !driveLines.length && !existingItem) {
      accountUploadFeedback.classList.add("is-error");
      accountUploadFeedback.textContent = t(
        "اختر ملف PDF أو أكثر من جهازك، أو الصق رابط Google Drive.",
        "Select one or more PDF files, or paste a Google Drive PDF link."
      );
      return;
    }

    const originalText = accountPdfSubmit ? accountPdfSubmit.textContent : "";
    if (accountPdfSubmit) {
      accountPdfSubmit.disabled = true;
      accountPdfSubmit.textContent = t("جاري الرفع والحفظ على GitHub...", "Uploading to GitHub...");
    }
    if (accountProgressWrap && accountProgressBar) {
      accountProgressWrap.hidden = false;
      accountProgressBar.style.width = "10%";
    }

    try {
      if (existingItem) {
        const replacementFile = files[0] || null;
        let downloadUrl = existingItem.downloadUrl;
        let storagePath = existingItem.storagePath || "";
        let fileName = existingItem.fileName || "document.pdf";
        let fileSize = existingItem.fileSize || 0;
        let sourceKind = existingItem.sourceKind || "upload";

        if (replacementFile) {
          const newSubPath = `accounts_pdf/${secId}/${Date.now()}-${sanitizeFilename(replacementFile.name)}`;
          const uploaded = await uploadBlobToCloudStorage(newSubPath, replacementFile);
          if (accountProgressBar) accountProgressBar.style.width = "100%";
          if (storagePath && storagePath !== uploaded.storagePath) {
            await removeFromCloudStorage(storagePath);
          }
          downloadUrl = uploaded.downloadUrl;
          storagePath = uploaded.storagePath;
          fileName = replacementFile.name;
          fileSize = replacementFile.size;
          sourceKind = "upload";
        } else if (driveLines.length) {
          const firstUrl = parsePipeUrlEntry(driveLines[0]).entryUrl;
          const imported = await fetchGoogleDrivePdfBlob(firstUrl);
          const newSubPath = `accounts_pdf/${secId}/${Date.now()}-${sanitizeFilename(imported.fileName)}`;
          const uploaded = await uploadBlobToCloudStorage(newSubPath, imported.blob);
          if (accountProgressBar) accountProgressBar.style.width = "100%";
          if (storagePath && storagePath !== uploaded.storagePath) {
            await removeFromCloudStorage(storagePath);
          }
          downloadUrl = uploaded.downloadUrl;
          storagePath = uploaded.storagePath;
          fileName = imported.fileName;
          fileSize = imported.blob.size;
          sourceKind = "drive_imported";
        }

        const idx = cloudItems.findIndex((i) => i.id === existingItem.id);
        if (idx !== -1) {
          cloudItems[idx] = {
            ...existingItem,
            title: baseTitle || cleanTitleFromFilename(fileName),
            description: desc,
            downloadUrl,
            storagePath,
            fileName,
            fileSize,
            sourceKind,
            updatedAt: new Date().toISOString(),
          };
        }

        await saveLibraryJsonToGitHub(`Replace PDF: ${baseTitle || fileName}`);
        accountUploadFeedback.classList.add("is-info");
        accountUploadFeedback.textContent = t(
          "تم استبدال الملف وحفظه دائماً في GitHub (سيظهر لجميع الزوار خلال ~30-60 ثانية).",
          "PDF replaced and saved to GitHub permanently."
        );
      } else {
        const totalTasks = files.length + driveLines.length;
        let completed = 0;
        const addedItems = [];

        for (let i = 0; i < files.length; i += 1) {
          const file = files[i];
          const subPath = `accounts_pdf/${secId}/${Date.now()}-${i + 1}-${sanitizeFilename(file.name)}`;
          const uploaded = await uploadBlobToCloudStorage(subPath, file);
          const cleanName = cleanTitleFromFilename(file.name);
          const resolvedTitle =
            baseTitle && totalTasks === 1 ? baseTitle : baseTitle ? `${baseTitle} — ${cleanName}` : cleanName;

          addedItems.push({
            id: generateItemId("pdf"),
            title: resolvedTitle,
            description: desc,
            sectionGroup: "accounts_pdf",
            sectionId: secId,
            fileType: "pdf",
            fileName: file.name,
            fileSize: file.size,
            mimeType: "application/pdf",
            downloadUrl: uploaded.downloadUrl,
            storagePath: uploaded.storagePath,
            youtubeUrl: "",
            sourceKind: "upload",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          completed += 1;
          if (accountProgressBar) {
            accountProgressBar.style.width = `${Math.round((completed / totalTasks) * 90)}%`;
          }
        }

        for (let j = 0; j < driveLines.length; j += 1) {
          const parsed = parsePipeUrlEntry(driveLines[j]);
          const imported = await fetchGoogleDrivePdfBlob(parsed.entryUrl);
          const subPath = `accounts_pdf/${secId}/${Date.now()}-d${j + 1}-${sanitizeFilename(imported.fileName)}`;
          const uploaded = await uploadBlobToCloudStorage(subPath, imported.blob);
          const resolvedTitle =
            parsed.entryTitle || (baseTitle && totalTasks === 1 ? baseTitle : `${baseTitle || "Google Drive PDF"} (${j + 1})`);

          addedItems.push({
            id: generateItemId("pdf"),
            title: resolvedTitle,
            description: desc,
            sectionGroup: "accounts_pdf",
            sectionId: secId,
            fileType: "pdf",
            fileName: imported.fileName,
            fileSize: imported.blob.size,
            mimeType: "application/pdf",
            downloadUrl: uploaded.downloadUrl,
            storagePath: uploaded.storagePath,
            youtubeUrl: "",
            sourceKind: "drive_imported",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          completed += 1;
          if (accountProgressBar) {
            accountProgressBar.style.width = `${Math.round((completed / totalTasks) * 90)}%`;
          }
        }

        cloudItems = [...addedItems, ...cloudItems];
        await saveLibraryJsonToGitHub(`Add ${completed} PDF(s) to ${secId}`);
        if (accountProgressBar) accountProgressBar.style.width = "100%";

        accountUploadFeedback.classList.add("is-info");
        accountUploadFeedback.textContent = t(
          `تم رفع وحفظ ${completed} ملف PDF نهائياً في GitHub! سيظهر لجميع الزوار خلال ~30-60 ثانية.`,
          `Uploaded and saved ${completed} PDF file(s) to GitHub permanently!`
        );
      }

      renderAllViews();
      accountPdfUploadForm.reset();
      resetAccountReplaceState();
    } catch (err) {
      accountUploadFeedback.classList.add("is-error");
      accountUploadFeedback.textContent = err && err.message ? err.message : String(err);
    } finally {
      if (accountPdfSubmit) {
        accountPdfSubmit.disabled = false;
        accountPdfSubmit.textContent = originalText;
      }
      if (accountProgressWrap) {
        setTimeout(() => {
          accountProgressWrap.hidden = true;
        }, 700);
      }
    }
  });
}

/* --------------------------------------------------------------------------
   15. Media Hub Renderers (PDF / Word / Excel Folders, Photos, Videos)
   -------------------------------------------------------------------------- */
const pdfGrid = document.getElementById("pdf-grid");
const photoGrid = document.getElementById("photo-grid");
const videoGrid = document.getElementById("video-grid");
const ownerControlBar = document.getElementById("owner-control-bar");
const ownerLoginBtn = document.getElementById("owner-login-btn");
const ownerLoginBtnLabel = document.getElementById("owner-login-btn-label");
const photoDeleteModeBtn = document.getElementById("photo-delete-mode-btn");
const videoDeleteModeBtn = document.getElementById("video-delete-mode-btn");

const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
const mediaGroups = document.querySelectorAll(".media-subsection[data-media-group]");

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.dataset.filter || "all";
    filterTabs.forEach((btn) => {
      const isCurrent = btn === tab;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-selected", String(isCurrent));
    });
    mediaGroups.forEach((group) => {
      const groupType = group.dataset.mediaGroup;
      group.hidden = selected !== "all" && groupType !== selected;
    });
  });
});

function buildDocumentRowElement(doc, isCompact) {
  const fileType = doc.fileType || "pdf";
  const fmt = FORMAT_META[fileType] || FORMAT_META.pdf;
  const drive = parseGoogleDriveUrl(doc.downloadUrl);
  const downloadUrl = drive ? drive.downloadUrl : doc.downloadUrl;

  const row = document.createElement("div");
  row.className = isCompact ? "folder-file-row" : "directory-row";

  const info = document.createElement("div");
  info.className = isCompact ? "folder-file-info" : "directory-info";

  const badge = document.createElement("span");
  badge.className = isCompact ? `folder-file-badge ${fmt.iconClass}`.trim() : "directory-kind";
  badge.textContent = isCompact ? fmt.badge : fmt.label;

  const titleEl = document.createElement("span");
  titleEl.className = isCompact ? "folder-file-title" : "directory-title";
  titleEl.textContent = doc.title;
  titleEl.title = doc.title;
  info.append(badge, titleEl);

  const actions = document.createElement("div");
  actions.className = isCompact ? "folder-file-actions" : "directory-actions";

  const viewBtn = document.createElement("button");
  viewBtn.type = "button";
  viewBtn.className = `btn btn-primary ${isCompact ? "btn-xs" : "btn-sm"} doc-view-btn`;
  viewBtn.dataset.docId = doc.id;
  viewBtn.textContent = isCompact ? t("عرض", "View") : t(`معاينة ${fmt.badge}`, `Preview ${fmt.badge}`);

  const dlBtn = document.createElement("a");
  dlBtn.href = resolveViewerUrl(downloadUrl) || "#";
  dlBtn.setAttribute("target", "_blank");
  dlBtn.setAttribute("rel", "noopener noreferrer");
  dlBtn.setAttribute("download", doc.fileName || doc.title);
  dlBtn.className = `btn btn-secondary ${isCompact ? "btn-xs" : "btn-sm"}`;
  dlBtn.textContent = isCompact ? t("تحميل", "Get") : t(`تحميل ${fmt.badge}`, `Download ${fmt.badge}`);

  actions.append(viewBtn, dlBtn);

  if (ownerAuthenticated) {
    const replaceBtn = document.createElement("button");
    replaceBtn.type = "button";
    replaceBtn.className = `btn btn-secondary ${isCompact ? "btn-xs" : "btn-sm"} owner-replace-btn`;
    replaceBtn.dataset.itemId = doc.id;
    replaceBtn.textContent = t("استبدال", "Replace");

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = `btn btn-danger ${isCompact ? "btn-xs" : "btn-sm"} cloud-delete-btn`;
    deleteBtn.dataset.itemId = doc.id;
    deleteBtn.textContent = t("حذف", "Delete");

    actions.append(replaceBtn, deleteBtn);
  }

  row.append(info, actions);
  return row;
}

function renderDocuments() {
  if (!pdfGrid) return;
  pdfGrid.innerHTML = "";
  const allFolders = getAllFolders();
  const allDocs = getMediaHubDocuments();

  const matchingFolders = allFolders.filter((folder) => {
    if (activeDocFilter === "all") return true;
    return allDocs.some((d) => d.sectionId === folder.id && d.fileType === activeDocFilter);
  });

  if (!matchingFolders.length) {
    const empty = document.createElement("div");
    empty.className = "empty-grid-state";
    empty.textContent = t("لا توجد مجلدات أو ملفات مطابقة حالياً.", "No matching folders or documents.");
    pdfGrid.appendChild(empty);
    return;
  }

  matchingFolders.forEach((folder) => {
    const folderDocs = allDocs.filter(
      (doc) => doc.sectionId === folder.id && (activeDocFilter === "all" || doc.fileType === activeDocFilter)
    );

    const card = document.createElement("article");
    card.className = "pdf-card reveal is-visible";

    const header = document.createElement("div");
    header.className = "pdf-card-header";
    const iconBox = document.createElement("div");
    iconBox.className = "pdf-icon-box";
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(
      createSvgIcon(
        '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>'
      )
    );
    const ext = document.createElement("span");
    ext.className = "pdf-ext";
    ext.textContent = "FOLDER";
    iconBox.appendChild(ext);

    const headerBadges = document.createElement("div");
    headerBadges.className = "folder-header-badges";
    const cat = document.createElement("span");
    cat.className = "pdf-category";
    cat.textContent = folder.category || "Folder";
    const countPill = document.createElement("span");
    countPill.className = "folder-count-pill";
    countPill.textContent = t(`${folderDocs.length} ملف`, `${folderDocs.length} files`);
    headerBadges.append(cat, countPill);
    header.append(iconBox, headerBadges);

    const h4 = document.createElement("h4");
    h4.textContent = folder.title;

    const p = document.createElement("p");
    p.textContent = folder.desc || "";

    const filesContainer = document.createElement("div");
    filesContainer.className = "folder-files-preview";
    if (!folderDocs.length) {
      const emptyHint = document.createElement("div");
      emptyHint.className = "folder-empty-hint";
      emptyHint.textContent = t("المجلد جاهز لرفع ملفات متعددة.", "Folder is ready for multi-file upload.");
      filesContainer.appendChild(emptyHint);
    } else {
      folderDocs.forEach((doc) => filesContainer.appendChild(buildDocumentRowElement(doc, true)));
    }

    const footerActions = document.createElement("div");
    footerActions.className = "folder-footer-actions";

    const openFolderBtn = document.createElement("button");
    openFolderBtn.type = "button";
    openFolderBtn.className = "btn btn-primary btn-full folder-open-btn";
    openFolderBtn.dataset.folderId = folder.id;
    openFolderBtn.textContent = t(`فتح المجلد وعرض الملفات (${folderDocs.length})`, `Open Folder (${folderDocs.length})`);
    footerActions.appendChild(openFolderBtn);

    if (ownerAuthenticated) {
      const addToFolderBtn = document.createElement("button");
      addToFolderBtn.type = "button";
      addToFolderBtn.className = "btn btn-secondary btn-sm btn-full folder-add-files-btn";
      addToFolderBtn.dataset.folderId = folder.id;
      addToFolderBtn.textContent = t("+ رفع ملفات متعددة لهذا المجلد", "+ Upload Multiple Files Here");
      footerActions.appendChild(addToFolderBtn);

      if (!folder.isBuiltIn) {
        const folderOwnerRow = document.createElement("div");
        folderOwnerRow.className = "owner-card-actions";
        const deleteFolderBtn = document.createElement("button");
        deleteFolderBtn.type = "button";
        deleteFolderBtn.className = "btn btn-danger btn-sm folder-delete-btn";
        deleteFolderBtn.dataset.folderId = folder.id;
        deleteFolderBtn.textContent = t("حذف المجلد", "Delete Folder");
        folderOwnerRow.appendChild(deleteFolderBtn);
        footerActions.appendChild(folderOwnerRow);
      }
    }

    card.append(header, h4, p, filesContainer, footerActions);
    pdfGrid.appendChild(card);
  });
}

function renderPhotos() {
  if (!photoGrid) return;
  photoGrid.innerHTML = "";
  const list = getMediaHubPhotos().filter(
    (photo) => activePhotoFilter === "all" || photo.sectionId === activePhotoFilter
  );

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-grid-state";
    empty.textContent = t("لا توجد صور مرفوعة في هذا التصنيف حالياً.", "No photos uploaded in this category yet.");
    photoGrid.appendChild(empty);
    return;
  }

  list.forEach((photo) => {
    const drive = parseGoogleDriveUrl(photo.downloadUrl);
    const resolvedSrc = drive ? drive.imageUrl : resolveViewerUrl(photo.downloadUrl);
    const card = document.createElement("article");
    card.className = `media-card reveal is-visible${ownerAuthenticated && photoDeleteMode ? " is-delete-mode" : ""}`;

    const thumb = document.createElement("div");
    thumb.className = "media-thumb photo-thumb";
    const img = document.createElement("img");
    img.src = resolvedSrc;
    img.alt = photo.title;
    img.className = "activity-img";
    img.loading = "lazy";
    img.addEventListener("error", () => thumb.classList.add("is-missing"));

    const fallback = document.createElement("div");
    fallback.className = "media-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>';

    const badge = document.createElement("span");
    badge.className = "media-type-badge";
    badge.textContent = CATEGORY_LABELS[photo.sectionId] || "Activity Photo";
    thumb.append(img, fallback, badge);

    const body = document.createElement("div");
    body.className = "media-card-body";
    const h4 = document.createElement("h4");
    h4.textContent = photo.title;
    const p = document.createElement("p");
    p.textContent = photo.description || "";

    const actions = document.createElement("div");
    actions.className = "pdf-actions";
    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-primary btn-sm photo-view-btn";
    viewBtn.dataset.photoId = photo.id;
    viewBtn.textContent = t("عرض وتكبير", "View & Zoom");

    const dlBtn = document.createElement("a");
    dlBtn.href = resolvedSrc || "#";
    dlBtn.setAttribute("target", "_blank");
    dlBtn.setAttribute("rel", "noopener noreferrer");
    dlBtn.setAttribute("download", photo.fileName || "photo.jpg");
    dlBtn.className = "btn btn-secondary btn-sm";
    dlBtn.textContent = t("تحميل", "Download");

    actions.append(viewBtn, dlBtn);
    body.append(h4, p, actions);

    if (ownerAuthenticated) {
      const ownerBar = document.createElement("div");
      ownerBar.className = "owner-card-actions";
      const replaceBtn = document.createElement("button");
      replaceBtn.type = "button";
      replaceBtn.className = "btn btn-secondary btn-sm owner-replace-btn";
      replaceBtn.dataset.itemId = photo.id;
      replaceBtn.textContent = t("استبدال", "Replace");

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger btn-sm cloud-delete-btn";
      deleteBtn.dataset.itemId = photo.id;
      deleteBtn.textContent = t("حذف", "Delete");
      ownerBar.append(replaceBtn, deleteBtn);
      body.appendChild(ownerBar);
    }

    card.append(thumb, body);
    photoGrid.appendChild(card);
  });
}

function renderVideos() {
  if (!videoGrid) return;
  videoGrid.innerHTML = "";
  const list = getMediaHubVideos().filter((video) => {
    if (activeVideoFilter === "all") return true;
    if (activeVideoFilter === "youtube") return Boolean(extractYouTubeInfo(video.youtubeUrl || video.downloadUrl));
    return video.sectionId === activeVideoFilter;
  });

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-grid-state";
    empty.textContent = t("لا توجد فيديوهات مرفوعة في هذا التصنيف حالياً.", "No videos uploaded in this category yet.");
    videoGrid.appendChild(empty);
    return;
  }

  list.forEach((video) => {
    const ytInfo = extractYouTubeInfo(video.youtubeUrl || video.downloadUrl);
    const card = document.createElement("article");
    card.className = `media-card reveal is-visible${ownerAuthenticated && videoDeleteMode ? " is-delete-mode" : ""}`;

    const thumb = document.createElement("div");
    thumb.className = "media-thumb video-thumb";

    const poster = document.createElement("div");
    poster.className = "video-poster";
    if (ytInfo) {
      const ytThumb = document.createElement("img");
      ytThumb.src = ytInfo.thumbUrl;
      ytThumb.alt = video.title;
      ytThumb.className = "video-poster-img";
      ytThumb.loading = "lazy";
      poster.appendChild(ytThumb);
    }

    const ring = document.createElement("span");
    ring.className = "play-ring";
    ring.setAttribute("aria-hidden", "true");
    ring.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
    const hint = document.createElement("span");
    hint.className = "video-file-hint";
    hint.textContent = ytInfo ? "YouTube Video" : (video.fileName || "Cloud Video");
    poster.append(ring, hint);

    const badge = document.createElement("span");
    badge.className = "media-type-badge";
    badge.textContent = ytInfo ? "YouTube" : (CATEGORY_LABELS[video.sectionId] || "Training Video");
    thumb.append(poster, badge);

    const body = document.createElement("div");
    body.className = "media-card-body";
    const h4 = document.createElement("h4");
    h4.textContent = video.title;
    const p = document.createElement("p");
    p.textContent = video.description || "";

    const actions = document.createElement("div");
    actions.className = ytInfo ? "media-card-actions" : "pdf-actions";
    const watchBtn = document.createElement("button");
    watchBtn.type = "button";
    watchBtn.className = `btn btn-primary ${ytInfo ? "btn-full" : "btn-sm"} video-watch-btn`;
    watchBtn.dataset.videoId = video.id;
    watchBtn.textContent = ytInfo ? t("تشغيل YouTube", "Watch YouTube") : t("مشاهدة الفيديو", "Play Video");
    actions.appendChild(watchBtn);

    if (!ytInfo && video.downloadUrl) {
      const dlBtn = document.createElement("a");
      dlBtn.href = video.downloadUrl;
      dlBtn.setAttribute("target", "_blank");
      dlBtn.setAttribute("rel", "noopener noreferrer");
      dlBtn.setAttribute("download", video.fileName || "video.mp4");
      dlBtn.className = "btn btn-secondary btn-sm";
      dlBtn.textContent = t("تحميل", "Download");
      actions.appendChild(dlBtn);
    }

    body.append(h4, p, actions);

    if (ownerAuthenticated) {
      const ownerBar = document.createElement("div");
      ownerBar.className = "owner-card-actions";
      const replaceBtn = document.createElement("button");
      replaceBtn.type = "button";
      replaceBtn.className = "btn btn-secondary btn-sm owner-replace-btn";
      replaceBtn.dataset.itemId = video.id;
      replaceBtn.textContent = t("استبدال", "Replace");

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger btn-sm cloud-delete-btn";
      deleteBtn.dataset.itemId = video.id;
      deleteBtn.textContent = t("حذف", "Delete");
      ownerBar.append(replaceBtn, deleteBtn);
      body.appendChild(ownerBar);
    }

    card.append(thumb, body);
    videoGrid.appendChild(card);
  });
}

function syncOwnerUI() {
  if (ownerControlBar) ownerControlBar.hidden = !ownerAuthenticated;
  document.querySelectorAll(".owner-only").forEach((el) => {
    el.hidden = !ownerAuthenticated;
  });
  document.querySelectorAll(".visitor-owner-hint").forEach((el) => {
    el.hidden = ownerAuthenticated;
  });
  if (ownerLoginBtnLabel) {
    ownerLoginBtnLabel.textContent = ownerAuthenticated
      ? t("وضع المالك مفعّل (GitHub)", "Owner Mode Active (GitHub)")
      : t("دخول المالك (إدارة المحتوى)", "Owner Login");
  }
  if (!ownerAuthenticated) {
    photoDeleteMode = false;
    videoDeleteMode = false;
  }
  if (photoDeleteModeBtn) {
    photoDeleteModeBtn.classList.toggle("is-active-mode", photoDeleteMode);
    photoDeleteModeBtn.setAttribute("aria-pressed", String(photoDeleteMode));
  }
  if (videoDeleteModeBtn) {
    videoDeleteModeBtn.classList.toggle("is-active-mode", videoDeleteMode);
    videoDeleteModeBtn.setAttribute("aria-pressed", String(videoDeleteMode));
  }
}

function renderAllViews() {
  syncOwnerUI();
  renderAccountSectionPage();
  renderDocuments();
  renderPhotos();
  renderVideos();
  renderFolderModalContents();
  if (typeof renderVisitorRepliesBoard === "function") {
    renderVisitorRepliesBoard();
  }
  if (typeof renderOwnerInquiriesList === "function") {
    renderOwnerInquiriesList();
  }
  if (typeof renderArticles === "function") {
    renderArticles();
  }
  if (membersModal && !membersModal.hidden) {
    buildMembersDirectory();
  }
}

function setupSubFilter(selector, onSelect) {
  const buttons = document.querySelectorAll(selector);
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((other) => other.classList.toggle("is-active", other === btn));
      onSelect(btn);
    });
  });
}

setupSubFilter(".sub-filter-btn[data-doc-filter]", (btn) => {
  activeDocFilter = btn.dataset.docFilter || "all";
  renderDocuments();
});
setupSubFilter(".sub-filter-btn[data-photo-filter]", (btn) => {
  activePhotoFilter = btn.dataset.photoFilter || "all";
  renderPhotos();
});
setupSubFilter(".sub-filter-btn[data-video-filter]", (btn) => {
  activeVideoFilter = btn.dataset.videoFilter || "all";
  renderVideos();
});

if (photoDeleteModeBtn) {
  photoDeleteModeBtn.addEventListener("click", () => {
    if (!ownerAuthenticated) return;
    photoDeleteMode = !photoDeleteMode;
    syncOwnerUI();
    renderPhotos();
  });
}

if (videoDeleteModeBtn) {
  videoDeleteModeBtn.addEventListener("click", () => {
    if (!ownerAuthenticated) return;
    videoDeleteMode = !videoDeleteMode;
    syncOwnerUI();
    renderVideos();
  });
}

// Event delegation across all views
document.addEventListener("click", (event) => {
  const folderOpenBtn = event.target.closest(".folder-open-btn");
  if (folderOpenBtn) {
    openFolderModal(folderOpenBtn.dataset.folderId, folderOpenBtn);
    return;
  }

  const folderAddBtn = event.target.closest(".folder-add-files-btn");
  if (folderAddBtn) {
    const fId = folderAddBtn.dataset.folderId;
    const folder = getAllFolders().find((f) => f.id === fId);
    openUploadOrReplaceModal((folder && folder.defaultFormat) || "pdf", "", folderAddBtn, fId);
    return;
  }

  const folderDeleteBtn = event.target.closest(".folder-delete-btn");
  if (folderDeleteBtn) {
    deleteCustomFolder(folderDeleteBtn.dataset.folderId);
    return;
  }

  const docBtn = event.target.closest(".doc-view-btn");
  if (docBtn) {
    openDocumentViewer(docBtn.dataset.docId, docBtn);
    return;
  }

  const photoBtn = event.target.closest(".photo-view-btn");
  if (photoBtn) {
    openPhotoLightbox(photoBtn.dataset.photoId, photoBtn);
    return;
  }

  const videoBtn = event.target.closest(".video-watch-btn");
  if (videoBtn) {
    openVideoPlayer(videoBtn.dataset.videoId, videoBtn);
    return;
  }

  const cloudDeleteBtn = event.target.closest(".cloud-delete-btn");
  if (cloudDeleteBtn) {
    const item = cloudItems.find((i) => i.id === cloudDeleteBtn.dataset.itemId);
    if (item) deleteCloudItem(item);
    return;
  }

  const accountReplaceBtn = event.target.closest(".account-replace-btn");
  if (accountReplaceBtn) {
    startAccountSectionReplace(accountReplaceBtn.dataset.itemId);
    return;
  }

  const replaceBtn = event.target.closest(".owner-replace-btn");
  if (replaceBtn) {
    const item = cloudItems.find((i) => i.id === replaceBtn.dataset.itemId);
    if (item) {
      const kind = item.fileType === "image" ? "photo" : item.fileType;
      openUploadOrReplaceModal(kind, item.id, replaceBtn, item.sectionId);
    }
  }
});

function startAccountSectionReplace(itemId) {
  if (!ownerAuthenticated) {
    openOwnerLoginModal();
    return;
  }
  const item = cloudItems.find((i) => i.id === itemId);
  if (!item || !accountOwnerUploadBar) return;

  if (accountEditItemId) accountEditItemId.value = item.id;
  if (accountPdfTitle) accountPdfTitle.value = item.title || "";
  if (accountPdfDesc) accountPdfDesc.value = item.description || "";
  if (accountPdfFiles) accountPdfFiles.multiple = false;
  if (accountCancelReplaceBtn) accountCancelReplaceBtn.hidden = false;
  if (accountPdfSubmit) {
    accountPdfSubmit.textContent = t(`استبدال: ${item.title}`, `Replace: ${item.title}`);
  }
  accountOwnerUploadBar.scrollIntoView({
    behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    block: "center",
  });
}

/* --------------------------------------------------------------------------
   16. Members Reading Portal
   -------------------------------------------------------------------------- */
const membersModal = document.getElementById("members-modal");
const membersDirectoryList = document.getElementById("members-directory-list");
const openMembersHeaderBtn = document.getElementById("open-members-portal");
const openMembersBannerBtn = document.getElementById("banner-members-btn");
const membersJumpHub = document.getElementById("members-jump-hub");

function buildMembersDirectory() {
  if (!membersDirectoryList) return;
  membersDirectoryList.innerHTML = "";

  const entries = [];

  ACCOUNT_SECTIONS.forEach((sec) => {
    getAccountSectionPdfs(sec.id).forEach((doc) => {
      entries.push({
        kind: `${sec.enTitle} • PDF`,
        title: doc.title,
        actionLabel: t("معاينة PDF", "Preview PDF"),
        onOpen: (btn) => openDocumentViewer(doc.id, btn),
        downloadSrc: doc.downloadUrl,
        fileName: doc.fileName,
      });
    });
  });

  getMediaHubDocuments().forEach((doc) => {
    const fmt = FORMAT_META[doc.fileType] || FORMAT_META.pdf;
    entries.push({
      kind: fmt.label,
      title: doc.title,
      actionLabel: t(`فتح ${fmt.badge}`, `Open ${fmt.badge}`),
      onOpen: (btn) => openDocumentViewer(doc.id, btn),
      downloadSrc: doc.downloadUrl,
      fileName: doc.fileName,
    });
  });

  getMediaHubPhotos().forEach((photo) => {
    entries.push({
      kind: "Photo",
      title: photo.title,
      actionLabel: t("عرض الصورة", "View Photo"),
      onOpen: (btn) => openPhotoLightbox(photo.id, btn),
      downloadSrc: photo.downloadUrl,
      fileName: photo.fileName,
    });
  });

  getMediaHubVideos().forEach((video) => {
    entries.push({
      kind: video.youtubeUrl ? "YouTube Video" : "Training Video",
      title: video.title,
      actionLabel: t("مشاهدة الفيديو", "Watch Video"),
      onOpen: (btn) => openVideoPlayer(video.id, btn),
      downloadSrc: video.youtubeUrl ? "" : video.downloadUrl,
      fileName: video.fileName,
    });
  });

  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "empty-grid-state";
    empty.textContent = t("لا توجد مواد منشورة بعد.", "No published materials yet.");
    membersDirectoryList.appendChild(empty);
    return;
  }

  entries.forEach((item) => {
    const row = document.createElement("div");
    row.className = "directory-row";

    const info = document.createElement("div");
    info.className = "directory-info";
    const kindSpan = document.createElement("span");
    kindSpan.className = "directory-kind";
    kindSpan.textContent = item.kind;
    const titleSpan = document.createElement("span");
    titleSpan.className = "directory-title";
    titleSpan.textContent = item.title;
    info.append(kindSpan, titleSpan);

    const actions = document.createElement("div");
    actions.className = "directory-actions";
    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "btn btn-primary btn-sm";
    openBtn.textContent = item.actionLabel;
    openBtn.addEventListener("click", () => item.onOpen(openBtn));
    actions.appendChild(openBtn);

    if (item.downloadSrc) {
      const dlLink = document.createElement("a");
      dlLink.href = item.downloadSrc;
      dlLink.setAttribute("target", "_blank");
      dlLink.setAttribute("rel", "noopener noreferrer");
      dlLink.setAttribute("download", item.fileName || "file");
      dlLink.className = "btn btn-secondary btn-sm";
      dlLink.textContent = t("تحميل", "Download");
      actions.appendChild(dlLink);
    }

    row.append(info, actions);
    membersDirectoryList.appendChild(row);
  });
}

function handleOpenMembersPortal(trigger) {
  buildMembersDirectory();
  openModal(membersModal, trigger);
}

if (openMembersHeaderBtn) {
  openMembersHeaderBtn.addEventListener("click", () => handleOpenMembersPortal(openMembersHeaderBtn));
}
if (openMembersBannerBtn) {
  openMembersBannerBtn.addEventListener("click", () => handleOpenMembersPortal(openMembersBannerBtn));
}
if (membersJumpHub) {
  membersJumpHub.addEventListener("click", () => closeModal(membersModal));
}

/* --------------------------------------------------------------------------
   17. Firebase Owner Authentication & Media Hub Upload / Folder Manager
   -------------------------------------------------------------------------- */
const ownerLoginModal = document.getElementById("owner-login-modal");
const ownerLoginForm = document.getElementById("owner-login-form");
const ownerTokenInput = document.getElementById("owner-token-input");
const ownerRememberToken = document.getElementById("owner-remember-token");
const ownerLoginFeedback = document.getElementById("owner-login-feedback");

const uploadModal = document.getElementById("upload-modal");
const uploadModalTitle = document.getElementById("upload-modal-title");
const uploadForm = document.getElementById("upload-media-form");
const uploadEditId = document.getElementById("upload-edit-id");
const uploadKind = document.getElementById("upload-kind");
const uploadFolderGroup = document.getElementById("upload-folder-group");
const uploadFolder = document.getElementById("upload-folder");
const uploadTitle = document.getElementById("upload-title");
const uploadDesc = document.getElementById("upload-desc");
const uploadCategoryGroup = document.getElementById("upload-category-group");
const uploadCategory = document.getElementById("upload-category");
const uploadUrlLabel = document.getElementById("upload-url-label");
const uploadUrl = document.getElementById("upload-url");
const uploadUrlHelp = document.getElementById("upload-url-help");
const uploadFile = document.getElementById("upload-file");
const uploadSelectionInfo = document.getElementById("upload-selection-info");
const uploadProgressWrap = document.getElementById("upload-progress-wrap");
const uploadProgressBar = document.getElementById("upload-progress-bar");
const uploadSubmitBtn = document.getElementById("upload-submit-btn");
const uploadFeedback = document.getElementById("upload-feedback");

const folderModal = document.getElementById("folder-modal");
const folderModalBadge = document.getElementById("folder-modal-badge");
const folderModalTitle = document.getElementById("folder-modal-title");
const folderModalDesc = document.getElementById("folder-modal-desc");
const folderModalList = document.getElementById("folder-modal-list");
const folderSearchInput = document.getElementById("folder-search-input");
const folderModalAddBtn = document.getElementById("folder-modal-add-btn");

const folderEditModal = document.getElementById("folder-edit-modal");
const folderEditForm = document.getElementById("folder-edit-form");
const folderNameInput = document.getElementById("folder-name-input");
const folderCategoryInput = document.getElementById("folder-category-input");
const folderDescInput = document.getElementById("folder-desc-input");
const folderEditFeedback = document.getElementById("folder-edit-feedback");
const createFolderBtn = document.getElementById("create-folder-btn");
const toolbarCreateFolderBtn = document.getElementById("toolbar-create-folder-btn");

function openOwnerLoginModal(trigger) {
  if (!ownerLoginModal) return;
  if (ownerLoginFeedback) {
    ownerLoginFeedback.className = "form-feedback";
    ownerLoginFeedback.textContent = "";
  }
  if (ownerTokenInput) ownerTokenInput.value = "";
  openModal(ownerLoginModal, trigger);
}

if (ownerLoginBtn) {
  ownerLoginBtn.addEventListener("click", () => {
    if (ownerAuthenticated && ownerControlBar) {
      ownerControlBar.scrollIntoView({
        behavior: reducedMotionQuery.matches ? "auto" : "smooth",
        block: "center",
      });
    } else {
      openOwnerLoginModal(ownerLoginBtn);
    }
  });
}

document.querySelectorAll("[data-open-owner-login]").forEach((btn) => {
  btn.addEventListener("click", () => openOwnerLoginModal(btn));
});

if (ownerLoginForm && ownerLoginFeedback) {
  ownerLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    ownerLoginFeedback.className = "form-feedback";

    const token = ownerTokenInput ? ownerTokenInput.value.trim() : "";
    const remember = ownerRememberToken ? ownerRememberToken.checked : false;
    if (!token) {
      ownerLoginFeedback.classList.add("is-error");
      ownerLoginFeedback.textContent = t("يرجى إدخال رمز GitHub Token.", "Please enter your GitHub Token.");
      return;
    }

    const submitBtn = document.getElementById("owner-login-submit");
    const orig = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = t("جاري التحقق من GitHub...", "Verifying with GitHub...");
    }

    try {
      await verifyGitHubToken(token);
      saveGitHubToken(token, remember);
      ownerAuthenticated = true;
      await refreshCloudData();
      closeModal(ownerLoginModal);
      renderAllViews();
    } catch (err) {
      ownerLoginFeedback.classList.add("is-error");
      ownerLoginFeedback.textContent = err && err.message ? err.message : String(err);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = orig;
      }
    }
  });
}

document.querySelectorAll(".owner-logout-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    clearGitHubToken();
    renderAllViews();
  });
});

function renderFolderModalContents() {
  if (!folderModal || folderModal.hidden || !activeFolderModalId) return;
  const folder = getAllFolders().find((f) => f.id === activeFolderModalId);
  if (!folder) {
    closeModal(folderModal);
    return;
  }
  const docs = getMediaHubDocuments().filter((d) => d.sectionId === folder.id);
  if (folderModalBadge) folderModalBadge.textContent = `${folder.category || "Folder"} • ${docs.length}`;
  if (folderModalTitle) folderModalTitle.textContent = folder.title;
  if (folderModalDesc) folderModalDesc.textContent = folder.desc || "";
  if (!folderModalList) return;

  const query = folderSearchInput ? folderSearchInput.value.trim().toLowerCase() : "";
  const filtered = docs.filter(
    (doc) =>
      (activeDocFilter === "all" || doc.fileType === activeDocFilter) &&
      (!query || (doc.title || "").toLowerCase().includes(query) || (doc.fileName || "").toLowerCase().includes(query))
  );

  folderModalList.innerHTML = "";
  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "folder-empty-hint";
    empty.textContent = t("لا توجد ملفات مطابقة داخل هذا المجلد.", "No matching files in this folder.");
    folderModalList.appendChild(empty);
    return;
  }
  filtered.forEach((doc) => folderModalList.appendChild(buildDocumentRowElement(doc, false)));
}

function openFolderModal(folderId, trigger) {
  activeFolderModalId = folderId || "";
  if (folderSearchInput) folderSearchInput.value = "";
  renderFolderModalContents();
  openModal(folderModal, trigger);
}

if (folderSearchInput) folderSearchInput.addEventListener("input", renderFolderModalContents);

if (folderModalAddBtn) {
  folderModalAddBtn.addEventListener("click", () => {
    const folder = getAllFolders().find((f) => f.id === activeFolderModalId);
    openUploadOrReplaceModal((folder && folder.defaultFormat) || "pdf", "", folderModalAddBtn, activeFolderModalId);
  });
}

[createFolderBtn, toolbarCreateFolderBtn].forEach((btn) => {
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (!ownerAuthenticated) {
      openOwnerLoginModal(btn);
      return;
    }
    if (folderEditForm) folderEditForm.reset();
    if (folderEditFeedback) {
      folderEditFeedback.className = "form-feedback";
      folderEditFeedback.textContent = "";
    }
    openModal(folderEditModal, btn);
  });
});

if (folderEditForm && folderEditFeedback) {
  folderEditForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!ownerAuthenticated || !githubToken) {
      folderEditFeedback.classList.add("is-error");
      folderEditFeedback.textContent = t("يتطلب تسجيل دخول المالك برمز GitHub.", "Owner GitHub token required.");
      return;
    }
    const title = folderNameInput ? folderNameInput.value.trim() : "";
    const category = folderCategoryInput ? folderCategoryInput.value.trim() : "";
    const desc = folderDescInput ? folderDescInput.value.trim() : "";
    if (!title) {
      folderEditFeedback.classList.add("is-error");
      folderEditFeedback.textContent = t("يرجى إدخال اسم المجلد.", "Please enter a folder name.");
      return;
    }
    customFolders.push({
      id: generateItemId("folder"),
      title,
      category: category || "Training Material",
      desc: desc || t("مجلد مخصص للمادة العلمية.", "Custom folder for scientific materials."),
      defaultFormat: "pdf",
      isBuiltIn: false,
    });
    await saveLibraryJsonToGitHub(`Create folder: ${title}`);
    renderAllViews();
    closeModal(folderEditModal);
  });
}

async function deleteCustomFolder(folderId) {
  if (!ownerAuthenticated || !githubToken) return;
  const folder = customFolders.find((f) => f.id === folderId);
  if (!folder) return;
  const itemsInside = getMediaHubDocuments().filter((d) => d.sectionId === folderId);
  if (!window.confirm(t(`هل تريد حذف المجلد "${folder.title}"؟`, `Delete folder "${folder.title}"?`))) {
    return;
  }
  for (const item of itemsInside) {
    if (item.storagePath) await removeFromCloudStorage(item.storagePath);
  }
  cloudItems = cloudItems.filter((item) => item.sectionId !== folderId);
  customFolders = customFolders.filter((f) => f.id !== folderId);
  await saveLibraryJsonToGitHub(`Delete folder: ${folder.title}`);
  renderAllViews();
}

function populateCategoryOptions(kind, selectedVal) {
  if (!uploadCategory || !uploadCategoryGroup) return;
  uploadCategory.innerHTML = "";
  let options = [];
  if (kind === "photo") {
    options = [
      { value: "training", label: "التدريب العملي | Training" },
      { value: "workshops", label: "ورش العمل | Workshops" },
      { value: "analytics", label: "الإكسل والتحليل | Analytics" },
    ];
    uploadCategoryGroup.hidden = false;
  } else if (kind === "video") {
    options = [
      { value: "accounting-cycle", label: "الدورة المحاسبية | Accounting Cycle" },
      { value: "financial-analysis", label: "التحليل المالي | Financial Analysis" },
      { value: "youtube", label: "YouTube Lesson" },
    ];
    uploadCategoryGroup.hidden = false;
  } else {
    uploadCategoryGroup.hidden = true;
  }
  options.forEach((opt) => {
    const el = document.createElement("option");
    el.value = opt.value;
    el.textContent = opt.label;
    uploadCategory.appendChild(el);
  });
  if (selectedVal && options.some((o) => o.value === selectedVal)) {
    uploadCategory.value = selectedVal;
  }
}

function populateFolderOptions(selectedFolderId, kind) {
  if (!uploadFolder || !uploadFolderGroup) return;
  const isDoc = kind === "pdf" || kind === "word" || kind === "excel";
  uploadFolderGroup.hidden = !isDoc;
  if (!isDoc) return;

  const folders = getAllFolders();
  uploadFolder.innerHTML = "";
  folders.forEach((folder) => {
    const opt = document.createElement("option");
    opt.value = folder.id;
    opt.textContent = folder.title;
    uploadFolder.appendChild(opt);
  });
  if (selectedFolderId && folders.some((f) => f.id === selectedFolderId)) {
    uploadFolder.value = selectedFolderId;
  } else if (kind === "word" && folders.some((f) => f.id === "folder-word")) {
    uploadFolder.value = "folder-word";
  } else if (kind === "excel" && folders.some((f) => f.id === "folder-excel")) {
    uploadFolder.value = "folder-excel";
  }
}

function syncUploadFieldTypes(kind, selectedCat, selectedFolderId) {
  populateCategoryOptions(kind, selectedCat);
  populateFolderOptions(selectedFolderId, kind);
  if (!uploadFile || !uploadUrl || !uploadUrlLabel || !uploadUrlHelp) return;

  if (kind === "pdf") {
    uploadFile.accept = ".pdf,application/pdf";
    uploadUrlLabel.textContent = t("روابط Google Drive لملفات PDF (رابط في كل سطر)", "Google Drive PDF Links (One per line)");
    uploadUrlHelp.textContent = t("اختر ملفات PDF متعددة من جهازك أو الصق روابط Google Drive ليتم استيرادها للسحابة.", "Select PDFs or paste Google Drive links.");
  } else if (kind === "word") {
    uploadFile.accept = ".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    uploadUrlLabel.textContent = t("روابط ملفات Word (اختياري)", "Word File Links (Optional)");
    uploadUrlHelp.textContent = t("اختر ملفات Word متعددة من جهازك لحفظها دائماً في GitHub.", "Select Word files to save to GitHub.");
  } else if (kind === "excel") {
    uploadFile.accept = ".xls,.xlsx,.csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    uploadUrlLabel.textContent = t("روابط ملفات Excel (اختياري)", "Excel File Links (Optional)");
    uploadUrlHelp.textContent = t("اختر ملفات Excel متعددة من جهازك لحفظها دائماً في GitHub.", "Select Excel files to save to GitHub.");
  } else if (kind === "photo") {
    uploadFile.accept = "image/*";
    uploadUrlLabel.textContent = t("روابط صور مباشرة (اختياري)", "Direct Image URLs (Optional)");
    uploadUrlHelp.textContent = t("اختر صوراً متعددة من جهازك لحفظها في معرض الصور على GitHub.", "Select multiple images to upload.");
  } else {
    uploadFile.accept = "video/*";
    uploadUrlLabel.textContent = t("روابط YouTube أو فيديو مباشر (رابط في كل سطر)", "YouTube or Video URLs (One per line)");
    uploadUrlHelp.textContent = t("الصق روابط YouTube (الأفضل للفيديوهات الكبيرة) أو ارفع ملفات فيديو من جهازك.", "Paste YouTube links or upload video files.");
  }
}

function openUploadOrReplaceModal(kind, editItemId, trigger, targetFolderId) {
  if (!ownerAuthenticated) {
    openOwnerLoginModal(trigger);
    return;
  }
  if (!uploadModal || !uploadForm) return;
  uploadForm.reset();
  if (uploadFeedback) {
    uploadFeedback.className = "form-feedback";
    uploadFeedback.textContent = "";
  }
  if (uploadSelectionInfo) {
    uploadSelectionInfo.hidden = true;
    uploadSelectionInfo.textContent = "";
  }

  const existing = editItemId ? cloudItems.find((i) => i.id === editItemId) : null;
  if (existing) {
    const targetKind = existing.fileType === "image" ? "photo" : existing.fileType;
    if (uploadEditId) uploadEditId.value = existing.id;
    if (uploadKind) {
      uploadKind.value = targetKind;
      uploadKind.disabled = true;
    }
    if (uploadFile) uploadFile.multiple = false;
    if (uploadTitle) uploadTitle.value = existing.title || "";
    if (uploadDesc) uploadDesc.value = existing.description || "";
    if (uploadUrl) uploadUrl.value = existing.youtubeUrl || "";
    syncUploadFieldTypes(targetKind, existing.sectionId, existing.sectionId);
    if (uploadModalTitle) uploadModalTitle.textContent = t(`استبدال: ${existing.title}`, `Replace: ${existing.title}`);
    if (uploadSubmitBtn) uploadSubmitBtn.textContent = t("استبدال وحفظ", "Replace & Save");
  } else {
    const chosenKind = kind || "pdf";
    if (uploadEditId) uploadEditId.value = "";
    if (uploadKind) {
      uploadKind.disabled = false;
      uploadKind.value = chosenKind;
    }
    if (uploadFile) uploadFile.multiple = true;
    syncUploadFieldTypes(chosenKind, "", targetFolderId);
    if (uploadModalTitle) uploadModalTitle.textContent = t("رفع ملفات أو صور أو فيديوهات وحفظها في GitHub", "Upload & Save to GitHub");
    if (uploadSubmitBtn) uploadSubmitBtn.textContent = t("حفظ ونشر على GitHub", "Save & Publish to GitHub");
  }

  openModal(uploadModal, trigger);
}

if (uploadKind) {
  uploadKind.addEventListener("change", () => {
    syncUploadFieldTypes(uploadKind.value, "", uploadFolder ? uploadFolder.value : "");
  });
}

document.querySelectorAll(".open-upload-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    openUploadOrReplaceModal(btn.dataset.uploadType || "pdf", "", btn, "");
  });
});

if (uploadFile && uploadSelectionInfo) {
  uploadFile.addEventListener("change", () => {
    const files = uploadFile.files ? Array.from(uploadFile.files) : [];
    if (!files.length) {
      uploadSelectionInfo.hidden = true;
      uploadSelectionInfo.textContent = "";
      return;
    }
    const names = files.slice(0, 4).map((f) => f.name).join(" ، ");
    const extra = files.length > 4 ? ` (+${files.length - 4})` : "";
    uploadSelectionInfo.hidden = false;
    uploadSelectionInfo.textContent = t(
      `تم اختيار ${files.length} ملفاً جاهزاً للرفع: ${names}${extra}`,
      `${files.length} file(s) ready: ${names}${extra}`
    );
  });
}

function splitInputUrlLines(rawText) {
  if (!rawText) return [];
  const results = [];
  rawText.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    if (trimmed.includes("|")) {
      results.push(trimmed);
      return;
    }
    const parts = trimmed.split(/(?:[\s,]+)(?=https?:\/\/)/i).map((p) => p.trim()).filter(Boolean);
    parts.forEach((part) => results.push(part));
  });
  return results;
}

function parsePipeUrlEntry(line) {
  const pipeIdx = line.indexOf("|");
  let entryTitle = "";
  let entryUrl = line;
  if (pipeIdx !== -1) {
    entryTitle = line.slice(0, pipeIdx).trim();
    entryUrl = line.slice(pipeIdx + 1).trim();
  }
  if (
    entryUrl &&
    !/^https?:\/\//i.test(entryUrl) &&
    /^(www\.)?(youtube\.com|youtu\.be|drive\.google\.com|docs\.google\.com)/i.test(entryUrl)
  ) {
    entryUrl = `https://${entryUrl}`;
  }
  return { entryTitle, entryUrl };
}

function cleanTitleFromFilename(fileName) {
  return (fileName || "file").replace(/\.[^/.]+$/, "");
}

if (uploadForm && uploadFeedback) {
  uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    uploadFeedback.className = "form-feedback";

    if (!ownerAuthenticated || !githubToken) {
      uploadFeedback.classList.add("is-error");
      uploadFeedback.textContent = t("يجب تسجيل الدخول برمز GitHub للمالك أولاً.", "Owner GitHub token required.");
      return;
    }

    const editId = uploadEditId ? uploadEditId.value.trim() : "";
    const existingItem = editId ? cloudItems.find((i) => i.id === editId) : null;
    const kind = uploadKind ? uploadKind.value : "pdf";
    const fileType = kind === "photo" ? "image" : kind;
    const targetSectionId =
      fileType === "image" || fileType === "video"
        ? (uploadCategory ? uploadCategory.value : fileType === "image" ? "training" : "accounting-cycle")
        : (uploadFolder ? uploadFolder.value : "folder-cycle");

    const baseTitle = uploadTitle ? uploadTitle.value.trim() : "";
    const desc = uploadDesc ? uploadDesc.value.trim() : "";
    const files = uploadFile && uploadFile.files ? Array.from(uploadFile.files) : [];
    const urlLines = splitInputUrlLines(uploadUrl ? uploadUrl.value.trim() : "");

    if (!files.length && !urlLines.length && !existingItem) {
      uploadFeedback.classList.add("is-error");
      uploadFeedback.textContent = t(
        "اختر ملفاً أو عدة ملفات من جهازك، أو أدخل رابطاً.",
        "Select files from your computer or enter a URL."
      );
      return;
    }

    const originalText = uploadSubmitBtn ? uploadSubmitBtn.textContent : "";
    if (uploadSubmitBtn) {
      uploadSubmitBtn.disabled = true;
      uploadSubmitBtn.textContent = t("جاري الرفع والحفظ على GitHub...", "Saving to GitHub...");
    }
    if (uploadProgressWrap && uploadProgressBar) {
      uploadProgressWrap.hidden = false;
      uploadProgressBar.style.width = "10%";
    }

    try {
      if (existingItem) {
        const replacementFile = files[0] || null;
        let downloadUrl = existingItem.downloadUrl;
        let storagePath = existingItem.storagePath || "";
        let fileName = existingItem.fileName || "file";
        let fileSize = existingItem.fileSize || 0;
        let youtubeUrl = existingItem.youtubeUrl || "";

        if (replacementFile) {
          const subPath = `media_hub/${targetSectionId}/${Date.now()}-${sanitizeFilename(replacementFile.name)}`;
          const uploaded = await uploadBlobToCloudStorage(subPath, replacementFile);
          if (uploadProgressBar) uploadProgressBar.style.width = "90%";
          if (storagePath && storagePath !== uploaded.storagePath) {
            await removeFromCloudStorage(storagePath);
          }
          downloadUrl = uploaded.downloadUrl;
          storagePath = uploaded.storagePath;
          fileName = replacementFile.name;
          fileSize = replacementFile.size;
          youtubeUrl = "";
        } else if (urlLines.length) {
          const firstUrl = parsePipeUrlEntry(urlLines[0]).entryUrl;
          if (fileType === "video" && extractYouTubeInfo(firstUrl)) {
            youtubeUrl = firstUrl;
            downloadUrl = firstUrl;
          } else if (fileType === "pdf" && parseGoogleDriveUrl(firstUrl)) {
            const imported = await fetchGoogleDrivePdfBlob(firstUrl);
            const subPath = `media_hub/${targetSectionId}/${Date.now()}-${sanitizeFilename(imported.fileName)}`;
            const uploaded = await uploadBlobToCloudStorage(subPath, imported.blob);
            if (uploadProgressBar) uploadProgressBar.style.width = "90%";
            downloadUrl = uploaded.downloadUrl;
            storagePath = uploaded.storagePath;
            fileName = imported.fileName;
          } else {
            downloadUrl = firstUrl;
          }
        }

        const idx = cloudItems.findIndex((i) => i.id === existingItem.id);
        if (idx !== -1) {
          cloudItems[idx] = {
            ...existingItem,
            title: baseTitle || cleanTitleFromFilename(fileName),
            description: desc,
            sectionId: targetSectionId,
            downloadUrl,
            storagePath,
            fileName,
            fileSize,
            youtubeUrl,
            updatedAt: new Date().toISOString(),
          };
        }
        await saveLibraryJsonToGitHub(`Replace item: ${baseTitle || fileName}`);
      } else {
        const total = files.length + urlLines.length;
        let done = 0;
        const addedItems = [];

        for (let i = 0; i < files.length; i += 1) {
          const file = files[i];
          const mime = inferMimeType(file, fileType);
          const subPath = `media_hub/${targetSectionId}/${Date.now()}-${i + 1}-${sanitizeFilename(file.name)}`;
          const uploaded = await uploadBlobToCloudStorage(subPath, file);
          const cleanName = cleanTitleFromFilename(file.name);
          const title = baseTitle && total === 1 ? baseTitle : baseTitle ? `${baseTitle} — ${cleanName}` : cleanName;

          addedItems.push({
            id: generateItemId(fileType),
            title,
            description: desc,
            sectionGroup: "media_hub",
            sectionId: targetSectionId,
            fileType,
            fileName: file.name,
            fileSize: file.size,
            mimeType: mime,
            downloadUrl: uploaded.downloadUrl,
            storagePath: uploaded.storagePath,
            youtubeUrl: "",
            sourceKind: "upload",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          done += 1;
          if (uploadProgressBar) {
            uploadProgressBar.style.width = `${Math.round((done / total) * 90)}%`;
          }
        }

        for (let j = 0; j < urlLines.length; j += 1) {
          const parsed = parsePipeUrlEntry(urlLines[j]);
          if (!/^https?:\/\/.+/i.test(parsed.entryUrl)) {
            throw new Error(t(`رابط غير صالح في السطر ${j + 1}`, `Invalid URL on line ${j + 1}`));
          }

          if (fileType === "pdf" && parseGoogleDriveUrl(parsed.entryUrl)) {
            const imported = await fetchGoogleDrivePdfBlob(parsed.entryUrl);
            const subPath = `media_hub/${targetSectionId}/${Date.now()}-d${j + 1}-${sanitizeFilename(imported.fileName)}`;
            const uploaded = await uploadBlobToCloudStorage(subPath, imported.blob);
            addedItems.push({
              id: generateItemId("pdf"),
              title: parsed.entryTitle || baseTitle || cleanTitleFromFilename(imported.fileName),
              description: desc,
              sectionGroup: "media_hub",
              sectionId: targetSectionId,
              fileType: "pdf",
              fileName: imported.fileName,
              fileSize: imported.blob.size,
              mimeType: "application/pdf",
              downloadUrl: uploaded.downloadUrl,
              storagePath: uploaded.storagePath,
              youtubeUrl: "",
              sourceKind: "drive_imported",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            });
          } else {
            const isYt = fileType === "video" && Boolean(extractYouTubeInfo(parsed.entryUrl));
            addedItems.push({
              id: generateItemId(fileType),
              title: parsed.entryTitle || baseTitle || (isYt ? `YouTube Video #${j + 1}` : `Link #${j + 1}`),
              description: desc,
              sectionGroup: "media_hub",
              sectionId: targetSectionId,
              fileType,
              fileName: isYt ? "YouTube" : parsed.entryUrl,
              fileSize: 0,
              mimeType: "",
              downloadUrl: parsed.entryUrl,
              storagePath: "",
              youtubeUrl: isYt ? parsed.entryUrl : "",
              sourceKind: isYt ? "youtube" : "external_link",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            });
          }
          done += 1;
          if (uploadProgressBar) {
            uploadProgressBar.style.width = `${Math.round((done / total) * 90)}%`;
          }
        }

        cloudItems = [...addedItems, ...cloudItems];
        await saveLibraryJsonToGitHub(`Add ${done} ${fileType} item(s)`);
        if (uploadProgressBar) uploadProgressBar.style.width = "100%";
      }

      renderAllViews();
      uploadForm.reset();
      if (uploadKind) uploadKind.disabled = false;
      if (uploadFile) uploadFile.multiple = true;
      closeModal(uploadModal);
    } catch (err) {
      uploadFeedback.classList.add("is-error");
      uploadFeedback.textContent = err && err.message ? err.message : String(err);
    } finally {
      if (uploadSubmitBtn) {
        uploadSubmitBtn.disabled = false;
        uploadSubmitBtn.textContent = originalText;
      }
      if (uploadProgressWrap) {
        setTimeout(() => {
          uploadProgressWrap.hidden = true;
        }, 700);
      }
    }
  });
}

/* --------------------------------------------------------------------------
   18. Legacy Local Browser Cache Migration Helper
   -------------------------------------------------------------------------- */
const ownerMigrateLocalBtn = document.getElementById("owner-migrate-local-btn");
const migrateModal = document.getElementById("migrate-modal");
const migrateList = document.getElementById("migrate-list");
const migrateUploadAllBtn = document.getElementById("migrate-upload-all-btn");
const migrateFeedback = document.getElementById("migrate-feedback");

let cachedLegacyEntries = [];

function openLegacyIndexedDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("IndexedDB unavailable"));
    const req = window.indexedDB.open("ata-media-files-db", 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains("files")) {
        req.result.createObjectStore("files", { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadLegacyBlob(storageKey) {
  if (!storageKey) return null;
  try {
    const db = await openLegacyIndexedDb();
    return await new Promise((resolve) => {
      const tx = db.transaction("files", "readonly");
      const req = tx.objectStore("files").get(storageKey);
      req.onsuccess = () => resolve(req.result ? req.result.blob : null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

async function collectLegacyLocalItems() {
  const results = [];
  let parsed = null;
  for (const key of ["ata-media-catalog-v3", "ata-media-catalog-v2", "ata-media-catalog-v1"]) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        parsed = JSON.parse(raw);
        break;
      }
    } catch (_) {
      // Ignore
    }
  }
  if (!parsed) return results;

  const builtInIds = new Set(["doc-cv", "doc-cycle", "doc-analysis", "photo-1", "photo-2", "photo-3", "video-1", "video-2"]);
  const folders = Array.isArray(parsed.folders) ? parsed.folders : [];
  folders.forEach((f) => {
    (f.items || []).forEach((doc) => {
      if (!builtInIds.has(doc.id)) {
        results.push({ ...doc, sectionId: f.id, fileType: doc.format || "pdf" });
      }
    });
  });
  (parsed.documents || []).forEach((doc) => {
    if (!builtInIds.has(doc.id)) results.push({ ...doc, sectionId: "folder-cycle", fileType: doc.format || "pdf" });
  });
  (parsed.photos || []).forEach((photo) => {
    if (!builtInIds.has(photo.id)) results.push({ ...photo, sectionId: photo.category || "training", fileType: "image" });
  });
  (parsed.videos || []).forEach((video) => {
    if (!builtInIds.has(video.id)) results.push({ ...video, sectionId: video.category || "accounting-cycle", fileType: "video" });
  });

  for (const item of results) {
    if (item.storageKey) {
      item.blob = await loadLegacyBlob(item.storageKey);
    }
  }
  return results;
}

if (ownerMigrateLocalBtn) {
  ownerMigrateLocalBtn.addEventListener("click", async () => {
    if (!ownerAuthenticated) return;
    cachedLegacyEntries = await collectLegacyLocalItems();
    if (migrateFeedback) {
      migrateFeedback.className = "form-feedback";
      migrateFeedback.textContent = "";
    }
    if (migrateList) {
      migrateList.innerHTML = "";
      if (!cachedLegacyEntries.length) {
        const empty = document.createElement("div");
        empty.className = "empty-grid-state";
        empty.textContent = t("لا توجد ملفات محلية قديمة مخزنة في هذا المتصفح.", "No legacy local files found in this browser.");
        migrateList.appendChild(empty);
      } else {
        cachedLegacyEntries.forEach((item) => {
          const row = document.createElement("div");
          row.className = "directory-row";
          const info = document.createElement("div");
          info.className = "directory-info";
          const k = document.createElement("span");
          k.className = "directory-kind";
          k.textContent = `${item.fileType.toUpperCase()} • ${item.blob ? "Local File Ready" : "Link"}`;
          const ttl = document.createElement("span");
          ttl.className = "directory-title";
          ttl.textContent = item.title;
          info.append(k, ttl);
          row.appendChild(info);
          if (item.blob) {
            const dl = document.createElement("a");
            dl.href = URL.createObjectURL(item.blob);
            dl.download = item.sourceLabel || `${item.title}`;
            dl.className = "btn btn-secondary btn-sm";
            dl.textContent = t("تنزيل", "Save Copy");
            row.appendChild(dl);
          }
          migrateList.appendChild(row);
        });
      }
    }
    openModal(migrateModal, ownerMigrateLocalBtn);
  });
}

if (migrateUploadAllBtn && migrateFeedback) {
  migrateUploadAllBtn.addEventListener("click", async () => {
    if (!ownerAuthenticated || !githubToken) return;
    if (!cachedLegacyEntries.length) return;
    migrateUploadAllBtn.disabled = true;
    try {
      let migratedCount = 0;
      const added = [];
      for (const item of cachedLegacyEntries) {
        if (item.blob) {
          const fileName = item.sourceLabel || `${item.title}.${item.fileType}`;
          const mime = inferMimeType(item.blob, item.fileType);
          const subPath = `media_hub/${item.sectionId}/${Date.now()}-m-${sanitizeFilename(fileName)}`;
          const uploaded = await uploadBlobToCloudStorage(subPath, item.blob);
          added.push({
            id: generateItemId(item.fileType),
            title: item.title,
            description: item.desc || "",
            sectionGroup: "media_hub",
            sectionId: item.sectionId,
            fileType: item.fileType,
            fileName,
            fileSize: item.blob.size,
            mimeType: mime,
            downloadUrl: uploaded.downloadUrl,
            storagePath: uploaded.storagePath,
            youtubeUrl: "",
            sourceKind: "migrated",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          migratedCount += 1;
        }
      }
      if (added.length) {
        cloudItems = [...added, ...cloudItems];
        await saveLibraryJsonToGitHub(`Migrate ${migratedCount} local cached files`);
      }
      renderAllViews();
      migrateFeedback.classList.add("is-info");
      migrateFeedback.textContent = t(
        `تم نقل ${migratedCount} ملفاً محلياً إلى GitHub بنجاح.`,
        `Migrated ${migratedCount} local file(s) to GitHub.`
      );
    } catch (err) {
      migrateFeedback.classList.add("is-error");
      migrateFeedback.textContent = err && err.message ? err.message : String(err);
    } finally {
      migrateUploadAllBtn.disabled = false;
    }
  });
}

/* --------------------------------------------------------------------------
   19. Modern Interactive Visitor Contact System (WhatsApp / Email / Copy)
   -------------------------------------------------------------------------- */
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const contactTopicChips = document.getElementById("contact-topic-chips");
const contactSubjectInput = document.getElementById("subject");
const contactMessageInput = document.getElementById("message");
const contactCharCount = document.getElementById("contact-char-count");
const contactCopyMsgBtn = document.getElementById("contact-copy-msg-btn");
const contactReceipt = document.getElementById("contact-receipt");
const contactReceiptPreview = document.getElementById("contact-receipt-preview");
const receiptWaLink = document.getElementById("receipt-wa-link");
const receiptMailLink = document.getElementById("receipt-mail-link");
const receiptCopyBtn = document.getElementById("receipt-copy-btn");
const receiptResetBtn = document.getElementById("receipt-reset-btn");
const floatQuickToggle = document.getElementById("float-quick-toggle");
const floatQuickMenu = document.getElementById("float-quick-menu");
const receiptRefBadge = document.getElementById("receipt-ref-badge");

const visitorMyReplyAlert = document.getElementById("visitor-my-reply-alert");
const visitorMyReplyItems = document.getElementById("visitor-my-reply-items");
const myReplyCountPill = document.getElementById("my-reply-count-pill");
const lookupInquiryForm = document.getElementById("lookup-inquiry-form");
const lookupRefInput = document.getElementById("lookup-ref-input");
const lookupInquiryResult = document.getElementById("lookup-inquiry-result");
const publicRepliesSearch = document.getElementById("public-replies-search");
const publicRepliesList = document.getElementById("public-replies-list");

const ownerInquiryForm = document.getElementById("owner-inquiry-form");
const ownerInqEditId = document.getElementById("owner-inq-edit-id");
const ownerInqRef = document.getElementById("owner-inq-ref");
const ownerInqGenRef = document.getElementById("owner-inq-gen-ref");
const ownerInqName = document.getElementById("owner-inq-name");
const ownerInqTopic = document.getElementById("owner-inq-topic");
const ownerInqVisibility = document.getElementById("owner-inq-visibility");
const ownerInqQuestion = document.getElementById("owner-inq-question");
const ownerInqReply = document.getElementById("owner-inq-reply");
const ownerInqSubmit = document.getElementById("owner-inq-submit");
const ownerInqCancel = document.getElementById("owner-inq-cancel");
const ownerInqFeedback = document.getElementById("owner-inq-feedback");
const ownerInquiriesList = document.getElementById("owner-inquiries-list");
const ownerPasteParseBtn = document.getElementById("owner-paste-parse-btn");
const ownerTogglePasteBox = document.getElementById("owner-toggle-paste-box");
const ownerRawPasteWrap = document.getElementById("owner-raw-paste-wrap");
const ownerRawPasteInput = document.getElementById("owner-raw-paste-input");
const ownerExtractPasteBtn = document.getElementById("owner-extract-paste-btn");

const OWNER_WHATSAPP_INTL = "201001128864";
const OWNER_EMAIL_ADDR = "khaledmohamedabdelwahed1966@gmail.com";
const VISITOR_REFS_KEY = "ata-visitor-ref-codes";
let lastFormattedMessage = "";
let activeDraftRefCode = "";

function generateInquiryRefCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `KAE-${code}`;
}

function getVisitorSavedRefs() {
  try {
    const raw = window.localStorage.getItem(VISITOR_REFS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveVisitorRefCode(refCode) {
  const normalized = String(refCode || "").trim().toUpperCase();
  if (!normalized) return;
  try {
    const existing = getVisitorSavedRefs().filter((c) => c !== normalized);
    existing.unshift(normalized);
    window.localStorage.setItem(VISITOR_REFS_KEY, JSON.stringify(existing.slice(0, 15)));
  } catch (_) {
    // Ignore storage limit
  }
}

function formatInquiryDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(currentLang === "ar" ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch (_) {
    return "";
  }
}

function buildInquiryCardElement(entry, isHighlighted, showOwnerActions) {
  const card = document.createElement("article");
  card.className = `reply-qa-card${isHighlighted ? " is-highlighted" : ""}`;

  const meta = document.createElement("div");
  meta.className = "reply-qa-meta";

  const leftInfo = document.createElement("span");
  const topicText = entry.topic ? ` • ${entry.topic}` : "";
  leftInfo.textContent = `${entry.visitorName || t("زائر كريم", "Visitor")}${topicText}`;

  const rightGroup = document.createElement("span");
  const refBadge = document.createElement("span");
  refBadge.className = "reply-ref-pill";
  refBadge.dir = "ltr";
  refBadge.textContent = entry.refCode || "";
  rightGroup.appendChild(refBadge);

  const dateStr = formatInquiryDate(entry.repliedAt || entry.createdAt);
  if (dateStr) {
    const dateSpan = document.createElement("span");
    dateSpan.textContent = ` • ${dateStr}`;
    rightGroup.appendChild(dateSpan);
  }
  if (showOwnerActions && entry.visibility === "private") {
    const privSpan = document.createElement("span");
    privSpan.textContent = t(" (خاص برقم المتابعة)", " (Private)");
    rightGroup.appendChild(privSpan);
  }

  meta.append(leftInfo, rightGroup);

  const qBox = document.createElement("div");
  qBox.className = "reply-question-box";
  qBox.textContent = entry.question || "";

  const aBox = document.createElement("div");
  aBox.className = "reply-answer-box";
  const aAuthor = document.createElement("span");
  aAuthor.className = "reply-answer-author";
  aAuthor.textContent = t("رد الأستاذ / خالد عبد الواحد:", "Reply by Khaled Abd Elwahed:");
  const aText = document.createElement("span");
  aText.textContent = entry.replyText || "";
  aBox.append(aAuthor, aText);

  card.append(meta, qBox, aBox);

  if (showOwnerActions && ownerAuthenticated) {
    const actions = document.createElement("div");
    actions.className = "owner-card-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-secondary btn-sm owner-inq-edit-btn";
    editBtn.dataset.inqId = entry.id;
    editBtn.textContent = t("تعديل الرد", "Edit Reply");

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger btn-sm owner-inq-del-btn";
    delBtn.dataset.inqId = entry.id;
    delBtn.textContent = t("حذف", "Delete");

    actions.append(editBtn, delBtn);
    card.appendChild(actions);
  }

  return card;
}

function renderVisitorRepliesBoard() {
  const savedRefs = getVisitorSavedRefs();
  const matchedOwn = cloudInquiries.filter(
    (inq) => inq.replyText && savedRefs.includes(String(inq.refCode || "").toUpperCase())
  );

  if (visitorMyReplyAlert && visitorMyReplyItems) {
    visitorMyReplyItems.innerHTML = "";
    if (matchedOwn.length > 0) {
      visitorMyReplyAlert.hidden = false;
      if (myReplyCountPill) {
        myReplyCountPill.textContent = t(`${matchedOwn.length} رد`, `${matchedOwn.length} Reply`);
      }
      matchedOwn.forEach((inq) => {
        visitorMyReplyItems.appendChild(buildInquiryCardElement(inq, true, false));
      });
    } else {
      visitorMyReplyAlert.hidden = true;
    }
  }

  if (publicRepliesList) {
    const query = publicRepliesSearch ? publicRepliesSearch.value.trim().toLowerCase() : "";
    const publicEntries = cloudInquiries.filter((inq) => {
      if (inq.visibility === "private" || !inq.replyText) return false;
      if (!query) return true;
      return (
        (inq.visitorName || "").toLowerCase().includes(query) ||
        (inq.topic || "").toLowerCase().includes(query) ||
        (inq.question || "").toLowerCase().includes(query) ||
        (inq.replyText || "").toLowerCase().includes(query) ||
        (inq.refCode || "").toLowerCase().includes(query)
      );
    });

    publicRepliesList.innerHTML = "";
    if (!publicEntries.length) {
      const empty = document.createElement("div");
      empty.className = "empty-grid-state";
      empty.textContent = query
        ? t("لا توجد ردود مطابقة لبحثك.", "No matching replies found.")
        : t(
            "سيتم نشر الاستشارات والردود الرسمية هنا فور إضافة المالك للردود.",
            "Published inquiries and official owner replies will appear here."
          );
      publicRepliesList.appendChild(empty);
    } else {
      publicEntries.forEach((inq) => {
        const isOwn = savedRefs.includes(String(inq.refCode || "").toUpperCase());
        publicRepliesList.appendChild(buildInquiryCardElement(inq, isOwn, false));
      });
    }
  }
}

function renderOwnerInquiriesList() {
  if (!ownerInquiriesList) return;
  ownerInquiriesList.innerHTML = "";
  if (!ownerAuthenticated) return;

  if (!cloudInquiries.length) {
    const empty = document.createElement("div");
    empty.className = "empty-grid-state";
    empty.textContent = t(
      "لم يتم نشر أي ردود على رسائل الزوار بعد.",
      "No published visitor replies yet."
    );
    ownerInquiriesList.appendChild(empty);
    return;
  }

  cloudInquiries.forEach((inq) => {
    ownerInquiriesList.appendChild(buildInquiryCardElement(inq, false, true));
  });
}

function resetOwnerInquiryForm() {
  if (!ownerInquiryForm) return;
  ownerInquiryForm.reset();
  if (ownerInqEditId) ownerInqEditId.value = "";
  if (ownerInqCancel) ownerInqCancel.hidden = true;
  if (ownerInqSubmit) {
    ownerInqSubmit.textContent = t("حفظ ونشر الرد للزائر على الموقع", "Save & Publish Reply to Website");
  }
}

function parseIncomingInquiryText(rawText) {
  const text = String(rawText || "").trim();
  if (!text) return false;

  const refMatch = text.match(/KAE-[A-Z0-9]{4,10}/i);
  const nameMatch = text.match(/(?:الاسم|Name)\s*:\s*([^\r\n]+)/i);
  const topicMatch = text.match(/(?:الموضوع|Subject)\s*:\s*([^\r\n]+)/i);
  const dividerIdx = text.indexOf("--------------------");
  const questionBody =
    dividerIdx !== -1 ? text.slice(dividerIdx + 20).trim() : text;

  if (ownerInqRef) {
    ownerInqRef.value = refMatch ? refMatch[0].toUpperCase() : ownerInqRef.value || generateInquiryRefCode();
  }
  if (ownerInqName && nameMatch) ownerInqName.value = nameMatch[1].trim();
  if (ownerInqTopic && topicMatch) ownerInqTopic.value = topicMatch[1].trim();
  if (ownerInqQuestion && questionBody) ownerInqQuestion.value = questionBody;
  return true;
}

if (publicRepliesSearch) {
  publicRepliesSearch.addEventListener("input", renderVisitorRepliesBoard);
}

if (lookupInquiryForm && lookupRefInput && lookupInquiryResult) {
  lookupInquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const code = lookupRefInput.value.trim().toUpperCase();
    lookupInquiryResult.innerHTML = "";
    if (!code) {
      lookupInquiryResult.hidden = true;
      return;
    }
    lookupInquiryResult.hidden = false;
    const found = cloudInquiries.find(
      (inq) => String(inq.refCode || "").toUpperCase() === code && inq.replyText
    );
    if (found) {
      lookupInquiryResult.appendChild(buildInquiryCardElement(found, true, false));
    } else {
      const msg = document.createElement("div");
      msg.className = "empty-grid-state";
      msg.textContent = t(
        `لم يُنشر رد بعد لرقم المتابعة (${code}). عند قيام الأستاذ خالد بنشر الرد سيظهر لك هنا تلقائياً.`,
        `No published reply yet for (${code}). Once published by the owner, it will appear here automatically.`
      );
      lookupInquiryResult.appendChild(msg);
    }
  });
}

if (ownerInqGenRef && ownerInqRef) {
  ownerInqGenRef.addEventListener("click", () => {
    ownerInqRef.value = generateInquiryRefCode();
  });
}

if (ownerTogglePasteBox && ownerRawPasteWrap) {
  ownerTogglePasteBox.addEventListener("click", () => {
    ownerRawPasteWrap.hidden = !ownerRawPasteWrap.hidden;
  });
}

if (ownerExtractPasteBtn && ownerRawPasteInput && ownerInqFeedback) {
  ownerExtractPasteBtn.addEventListener("click", () => {
    const ok = parseIncomingInquiryText(ownerRawPasteInput.value);
    ownerInqFeedback.className = `form-feedback ${ok ? "is-info" : "is-error"}`;
    ownerInqFeedback.textContent = ok
      ? t("تم استخراج بيانات رسالة الزائر بنجاح! اكتب ردك الآن ثم اضغط حفظ ونشر.", "Extracted visitor details! Write your reply and publish.")
      : t("يرجى لصق نص الرسالة أولاً.", "Please paste message text first.");
  });
}

if (ownerPasteParseBtn && ownerInqFeedback) {
  ownerPasteParseBtn.addEventListener("click", async () => {
    try {
      const clip = navigator.clipboard && navigator.clipboard.readText ? await navigator.clipboard.readText() : "";
      if (clip && parseIncomingInquiryText(clip)) {
        ownerInqFeedback.className = "form-feedback is-info";
        ownerInqFeedback.textContent = t(
          "تم استخراج بيانات رسالة الزائر من الحافظة بنجاح!",
          "Extracted visitor inquiry from clipboard!"
        );
        return;
      }
    } catch (_) {
      // Clipboard read permission denied -> reveal manual paste textarea
    }
    if (ownerRawPasteWrap) ownerRawPasteWrap.hidden = false;
    ownerInqFeedback.className = "form-feedback is-info";
    ownerInqFeedback.textContent = t(
      "الصق الرسالة داخل المربع الظاهر أدناه ثم اضغط «استخراج البيانات للحقول».",
      "Paste the message into the box below and click Extract Fields."
    );
  });
}

if (ownerInqCancel) {
  ownerInqCancel.addEventListener("click", resetOwnerInquiryForm);
}

if (ownerInquiryForm && ownerInqFeedback) {
  ownerInquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!ownerAuthenticated || !githubToken) return;
    ownerInqFeedback.className = "form-feedback";

    const refCode = (ownerInqRef ? ownerInqRef.value.trim().toUpperCase() : "") || generateInquiryRefCode();
    const visitorName = ownerInqName ? ownerInqName.value.trim() : "";
    const topic = ownerInqTopic ? ownerInqTopic.value.trim() : "";
    const visibility = ownerInqVisibility ? ownerInqVisibility.value : "public";
    const question = ownerInqQuestion ? ownerInqQuestion.value.trim() : "";
    const replyText = ownerInqReply ? ownerInqReply.value.trim() : "";

    if (!visitorName || !topic || !question || !replyText) {
      ownerInqFeedback.classList.add("is-error");
      ownerInqFeedback.textContent = t(
        "يرجى تعبئة اسم الزائر والموضوع ونص السؤال ونص الرد.",
        "Please fill in visitor name, topic, question, and reply."
      );
      return;
    }

    if (ownerInqSubmit) ownerInqSubmit.disabled = true;
    try {
      const editId = ownerInqEditId ? ownerInqEditId.value.trim() : "";
      const nowIso = new Date().toISOString();
      if (editId) {
        const idx = cloudInquiries.findIndex((i) => i.id === editId);
        if (idx !== -1) {
          cloudInquiries[idx] = {
            ...cloudInquiries[idx],
            refCode,
            visitorName,
            topic,
            visibility,
            question,
            replyText,
            repliedAt: nowIso,
          };
        }
      } else {
        cloudInquiries.unshift({
          id: generateItemId("inq"),
          refCode,
          visitorName,
          topic,
          visibility,
          question,
          replyText,
          createdAt: nowIso,
          repliedAt: nowIso,
        });
      }

      await saveLibraryJsonToGitHub(`Publish owner reply (${refCode})`);
      resetOwnerInquiryForm();
      renderVisitorRepliesBoard();
      renderOwnerInquiriesList();
      ownerInqFeedback.classList.add("is-info");
      ownerInqFeedback.textContent = t(
        `تم حفظ ونشر ردك بنجاح (${refCode})! سيظهر للزائر عند فتح الموقع خلال 30–60 ثانية.`,
        `Reply published permanently (${refCode})! Visitors will see it within 30–60 seconds.`
      );
    } catch (err) {
      ownerInqFeedback.classList.add("is-error");
      ownerInqFeedback.textContent = err && err.message ? err.message : String(err);
    } finally {
      if (ownerInqSubmit) ownerInqSubmit.disabled = false;
    }
  });
}

if (ownerInquiriesList) {
  ownerInquiriesList.addEventListener("click", async (event) => {
    const editBtn = event.target.closest(".owner-inq-edit-btn");
    if (editBtn) {
      const entry = cloudInquiries.find((i) => i.id === editBtn.dataset.inqId);
      if (!entry) return;
      if (ownerInqEditId) ownerInqEditId.value = entry.id;
      if (ownerInqRef) ownerInqRef.value = entry.refCode || "";
      if (ownerInqName) ownerInqName.value = entry.visitorName || "";
      if (ownerInqTopic) ownerInqTopic.value = entry.topic || "";
      if (ownerInqVisibility) ownerInqVisibility.value = entry.visibility || "public";
      if (ownerInqQuestion) ownerInqQuestion.value = entry.question || "";
      if (ownerInqReply) ownerInqReply.value = entry.replyText || "";
      if (ownerInqCancel) ownerInqCancel.hidden = false;
      if (ownerInqSubmit) ownerInqSubmit.textContent = t("تحديث ونشر الرد", "Update Published Reply");
      if (ownerInquiryForm) ownerInquiryForm.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const delBtn = event.target.closest(".owner-inq-del-btn");
    if (delBtn) {
      if (!ownerAuthenticated || !githubToken) return;
      const inqId = delBtn.dataset.inqId;
      const entry = cloudInquiries.find((i) => i.id === inqId);
      if (!entry) return;
      if (!window.confirm(t(`هل تريد حذف الرد (${entry.refCode}) نهائياً؟`, `Delete reply (${entry.refCode}) permanently?`))) {
        return;
      }
      cloudInquiries = cloudInquiries.filter((i) => i.id !== inqId);
      await saveLibraryJsonToGitHub(`Delete owner reply (${entry.refCode})`);
      renderVisitorRepliesBoard();
      renderOwnerInquiriesList();
    }
  });
}

async function copyTextSafe(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    // Fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

document.querySelectorAll(".copy-contact-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copyValue || "";
    const copied = await copyTextSafe(value);
    if (!copied) return;
    const orig = btn.textContent;
    btn.textContent = t("تم النسخ ✓", "Copied ✓");
    setTimeout(() => {
      btn.textContent = orig;
    }, 1800);
  });
});

if (contactTopicChips && contactSubjectInput) {
  contactTopicChips.addEventListener("click", (event) => {
    const chip = event.target.closest(".topic-chip");
    if (!chip) return;
    contactTopicChips.querySelectorAll(".topic-chip").forEach((c) => c.classList.remove("is-selected"));
    chip.classList.add("is-selected");
    contactSubjectInput.value =
      currentLang === "en" ? chip.dataset.topicEn || chip.textContent.trim() : chip.dataset.topicAr || chip.textContent.trim();
  });
}

if (contactMessageInput && contactCharCount) {
  const updateCharCounter = () => {
    contactCharCount.textContent = `${contactMessageInput.value.length} / 1000`;
  };
  contactMessageInput.addEventListener("input", updateCharCounter);
  updateCharCounter();
}

function buildVisitorInquiryPayload() {
  if (!contactForm) return null;
  const fullName = contactForm.elements.fullName.value.trim();
  const phone = contactForm.elements.phoneNumber ? contactForm.elements.phoneNumber.value.trim() : "";
  const email = contactForm.elements.emailAddress.value.trim();
  const subject = contactForm.elements.subject.value.trim();
  const message = contactForm.elements.message.value.trim();
  const channelInput = contactForm.querySelector('input[name="sendChannel"]:checked');
  const channel = channelInput ? channelInput.value : "whatsapp";

  if (!activeDraftRefCode) activeDraftRefCode = generateInquiryRefCode();
  const refCode = activeDraftRefCode;
  const formattedText = [
    t(`📩 رسالة جديدة من منصة خالد عبد الواحد المحاسبية [${refCode}]`, `📩 New Message from Accounting Training Academy [${refCode}]`),
    `${t("الاسم", "Name")}: ${fullName}`,
    phone ? `${t("الهاتف / واتساب", "Phone / WhatsApp")}: ${phone}` : null,
    `${t("البريد الإلكتروني", "Email")}: ${email}`,
    `${t("الموضوع", "Subject")}: ${subject}`,
    "--------------------",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const waUrl = `https://wa.me/${OWNER_WHATSAPP_INTL}?text=${encodeURIComponent(formattedText)}`;
  const mailtoUrl = `mailto:${OWNER_EMAIL_ADDR}?subject=${encodeURIComponent(`[${refCode}] ${subject}`)}&body=${encodeURIComponent(formattedText)}`;

  return { refCode, fullName, email, subject, message, channel, formattedText, waUrl, mailtoUrl };
}

function validateVisitorInquiry(payload) {
  if (!payload || !formFeedback) return false;
  formFeedback.className = "form-feedback";
  if (!payload.fullName || !payload.email || !payload.subject || !payload.message) {
    formFeedback.classList.add("is-error");
    formFeedback.textContent = t(
      "يرجى استكمال الاسم والبريد الإلكتروني والموضوع وتفاصيل الرسالة.",
      "Please fill in your name, email, subject, and message."
    );
    return false;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(payload.email)) {
    formFeedback.classList.add("is-error");
    formFeedback.textContent = t(
      "يرجى إدخال بريد إلكتروني صحيح.",
      "Please enter a valid email address."
    );
    return false;
  }
  return true;
}

if (contactCopyMsgBtn) {
  contactCopyMsgBtn.addEventListener("click", async () => {
    const payload = buildVisitorInquiryPayload();
    if (!validateVisitorInquiry(payload)) return;
    saveVisitorRefCode(payload.refCode);
    if (receiptRefBadge) receiptRefBadge.textContent = payload.refCode;
    const ok = await copyTextSafe(payload.formattedText);
    if (formFeedback) {
      formFeedback.className = "form-feedback is-info";
      formFeedback.textContent = ok
        ? t("تم نسخ نص الرسالة منسقاً بنجاح ✓", "Formatted message copied to clipboard ✓")
        : t("تعذر النسخ التلقائي — حدد النص من البطاقة بالأسفل.", "Could not copy automatically.");
    }
  });
}

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const payload = buildVisitorInquiryPayload();
    if (!validateVisitorInquiry(payload)) return;

    lastFormattedMessage = payload.formattedText;
    saveVisitorRefCode(payload.refCode);
    if (receiptRefBadge) receiptRefBadge.textContent = payload.refCode;
    if (contactReceiptPreview) contactReceiptPreview.textContent = payload.formattedText;
    if (receiptWaLink) receiptWaLink.href = payload.waUrl;
    if (receiptMailLink) receiptMailLink.href = payload.mailtoUrl;
    if (contactReceipt) contactReceipt.hidden = false;

    if (payload.channel === "whatsapp") {
      window.open(payload.waUrl, "_blank", "noopener,noreferrer");
      formFeedback.classList.add("is-info");
      formFeedback.textContent = t(
        "تم تجهيز الرسالة وفتح واتساب لإرسالها مباشرة للأستاذ خالد عبد الواحد.",
        "Message prepared and WhatsApp opened for direct delivery."
      );
    } else {
      window.location.href = payload.mailtoUrl;
      formFeedback.classList.add("is-info");
      formFeedback.textContent = t(
        "تم فتح تطبيق البريد الإلكتروني بالرسالة المنسّقة — ويمكنك أيضاً إرسالها بضغطة واحدة عبر واتساب أدناه.",
        "Email client opened with your structured message — or send via WhatsApp below."
      );
    }
  });
}

if (receiptCopyBtn) {
  receiptCopyBtn.addEventListener("click", async () => {
    const ok = await copyTextSafe(lastFormattedMessage);
    if (!ok) return;
    const orig = receiptCopyBtn.textContent;
    receiptCopyBtn.textContent = t("تم النسخ ✓", "Copied ✓");
    setTimeout(() => {
      receiptCopyBtn.textContent = orig;
    }, 1800);
  });
}

if (receiptResetBtn && contactForm) {
  receiptResetBtn.addEventListener("click", () => {
    contactForm.reset();
    activeDraftRefCode = "";
    if (contactCharCount) contactCharCount.textContent = "0 / 1000";
    if (contactReceipt) contactReceipt.hidden = true;
    if (formFeedback) {
      formFeedback.className = "form-feedback";
      formFeedback.textContent = "";
    }
  });
}

if (floatQuickToggle && floatQuickMenu) {
  floatQuickToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const nextOpen = floatQuickMenu.hidden;
    floatQuickMenu.hidden = !nextOpen;
    floatQuickToggle.setAttribute("aria-expanded", String(nextOpen));
  });

  document.addEventListener("click", (event) => {
    if (!floatQuickMenu.hidden && !floatQuickMenu.contains(event.target) && !floatQuickToggle.contains(event.target)) {
      floatQuickMenu.hidden = true;
      floatQuickToggle.setAttribute("aria-expanded", "false");
    }
  });

  floatQuickMenu.addEventListener("click", () => {
    floatQuickMenu.hidden = true;
    floatQuickToggle.setAttribute("aria-expanded", "false");
  });
}

/* --------------------------------------------------------------------------
   20. Articles Section (Accounting, Auditing, Financial, General + Mobile PDF Fallback)
   -------------------------------------------------------------------------- */
const articlesGrid = document.getElementById("articles-grid");
const articlesSearchInput = document.getElementById("articles-search");
const articlesFilterButtons = document.querySelectorAll(".filter-tab[data-article-cat]");
const ownerArticleForm = document.getElementById("owner-article-form");
const articleCategorySelect = document.getElementById("article-category-select");
const articleTitleInput = document.getElementById("article-title-input");
const articleBodyInput = document.getElementById("article-body-input");
const articlePdfFiles = document.getElementById("article-pdf-files");
const articleSubmitBtn = document.getElementById("article-submit-btn");
const articleUploadFeedback = document.getElementById("article-upload-feedback");

const headerArticlesNewPill = document.getElementById("header-articles-new-pill");
const mobileArticlesNewPill = document.getElementById("mobile-articles-new-pill");
const articlesVisitorAlertBtn = document.getElementById("articles-visitor-alert-btn");
const articlesAlertBtnLabel = document.getElementById("articles-alert-btn-label");
const articlesSectionAlert = document.getElementById("articles-section-alert");
const articlesSectionAlertText = document.getElementById("articles-section-alert-text");

const articleReaderModal = document.getElementById("article-reader-modal");
const articleReaderCategory = document.getElementById("article-reader-category");
const articleReaderTitle = document.getElementById("article-reader-title");
const articleReaderDate = document.getElementById("article-reader-date");
const articleReaderBody = document.getElementById("article-reader-body");
const articleReaderDownload = document.getElementById("article-reader-download");

const ARTICLE_CATEGORY_LABELS = {
  accounting: { ar: "المحاسبة", en: "Accounting" },
  auditing: { ar: "المراجعة", en: "Auditing" },
  financial: { ar: "المواد المالية", en: "Financial Materials" },
  general: { ar: "عامة", en: "General" },
};
const ARTICLES_SEEN_KEY = "ata-seen-articles-at";
let activeArticleCategory = "all";
let activeReaderArticle = null;

function getArticleCategoryLabel(catKey) {
  const entry = ARTICLE_CATEGORY_LABELS[catKey] || ARTICLE_CATEGORY_LABELS.general;
  return currentLang === "en" ? entry.en : entry.ar;
}

function deriveTitleFromPdfFilename(name) {
  return String(name || "مقال جديد")
    .replace(/\.pdf$/i, "")
    .replace(/[_]+/g, " ")
    .trim();
}

function formatArticleDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(currentLang === "en" ? "en-US" : "ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch (_) {
    return "";
  }
}

function getLatestArticleIso() {
  if (!cloudArticles.length) return "";
  return cloudArticles.reduce((latest, art) => {
    const dt = art.createdAt || "";
    return dt > latest ? dt : latest;
  }, "");
}

function markArticlesSeen() {
  const latest = getLatestArticleIso();
  if (!latest) return;
  try {
    window.localStorage.setItem(ARTICLES_SEEN_KEY, latest);
  } catch (_) {
    // Ignore storage limit
  }
}

function updateArticlesAlertUI() {
  const count = cloudArticles.length;
  const hasArticles = count > 0;
  let hasUnread = false;
  if (hasArticles) {
    try {
      const seenAt = window.localStorage.getItem(ARTICLES_SEEN_KEY) || "";
      hasUnread = getLatestArticleIso() > seenAt;
    } catch (_) {
      hasUnread = true;
    }
  }

  if (headerArticlesNewPill) headerArticlesNewPill.hidden = !hasArticles;
  if (mobileArticlesNewPill) mobileArticlesNewPill.hidden = !hasArticles;

  if (articlesVisitorAlertBtn) {
    articlesVisitorAlertBtn.hidden = !hasArticles;
    if (hasArticles && articlesAlertBtnLabel) {
      articlesAlertBtnLabel.textContent = hasUnread
        ? t(
            `تنبيه للزوار: توجد مقالات جديدة (${count}) — اضغط للقراءة`,
            `New Articles Available (${count}) — Click to Read`
          )
        : t(
            `قسم المقالات: ${count} مقال متاح للقراءة والتحميل`,
            `Articles Library: ${count} article(s) ready to read`
          );
    }
  }

  if (articlesSectionAlert) {
    articlesSectionAlert.hidden = !hasArticles;
    if (hasArticles && articlesSectionAlertText) {
      articlesSectionAlertText.textContent = t(
        `تنبيه للزوار: توجد (${count}) مقالات جديدة منشورة في المحاسبة والمراجعة والمواد المالية — اضغط "قراءة" أو "تحميل".`,
        `Visitor Notice: ${count} article(s) published — click Read or Download.`
      );
    }
  }
}

function escapeHtmlSafe(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function downloadWrittenArticle(article) {
  if (!article) return;
  const catLabel = getArticleCategoryLabel(article.category);
  const dateLabel = formatArticleDate(article.createdAt);
  const htmlDoc = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<title>${escapeHtmlSafe(article.title)}</title>
<style>
  body { font-family: Tahoma, Arial, sans-serif; line-height: 1.9; max-width: 780px; margin: 36px auto; padding: 0 20px; color: #0f172a; }
  h1 { color: #0b1930; margin-bottom: 8px; }
  .meta { color: #64748b; font-size: 14px; margin-bottom: 24px; border-bottom: 2px solid #c9a84c; padding-bottom: 10px; }
  .body { white-space: pre-wrap; font-size: 17px; }
</style>
</head>
<body>
  <h1>${escapeHtmlSafe(article.title)}</h1>
  <div class="meta">${escapeHtmlSafe(catLabel)} • ${escapeHtmlSafe(dateLabel)} • منصة خالد عبد الواحد للتدريب المحاسبي</div>
  <div class="body">${escapeHtmlSafe(article.body || article.excerpt || "")}</div>
</body>
</html>`;
  const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = `${sanitizeFilename(article.title || "article")}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
}

function openArticleReader(article, trigger) {
  if (!article) return;
  markArticlesSeen();
  updateArticlesAlertUI();

  if (article.downloadUrl) {
    openPdfResource(
      {
        title: article.title,
        fileName: article.fileName || `${sanitizeFilename(article.title)}.pdf`,
        downloadUrl: article.downloadUrl,
        fileType: "pdf",
      },
      trigger
    );
    return;
  }

  if (!articleReaderModal) return;
  activeReaderArticle = article;
  if (articleReaderCategory) articleReaderCategory.textContent = getArticleCategoryLabel(article.category);
  if (articleReaderTitle) articleReaderTitle.textContent = article.title;
  if (articleReaderDate) {
    const dt = formatArticleDate(article.createdAt);
    articleReaderDate.textContent = dt ? `${t("تاريخ الإضافة: ", "Added: ")}${dt}` : "";
  }
  if (articleReaderBody) articleReaderBody.textContent = article.body || "";
  openModal(articleReaderModal, trigger);
}

if (articleReaderDownload) {
  articleReaderDownload.addEventListener("click", () => {
    if (activeReaderArticle) downloadWrittenArticle(activeReaderArticle);
  });
}

function renderArticles() {
  updateArticlesAlertUI();
  if (!articlesGrid) return;

  const query = articlesSearchInput ? articlesSearchInput.value.trim().toLowerCase() : "";
  const categoryItems = cloudArticles.filter(
    (art) => activeArticleCategory === "all" || art.category === activeArticleCategory
  );
  const filtered = categoryItems.filter(
    (art) => !query || (art.title || "").toLowerCase().includes(query)
  );

  articlesGrid.innerHTML = "";

  if (!categoryItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-grid-state";
    empty.textContent = t("لا توجد مقالات بعد", "No articles yet.");
    articlesGrid.appendChild(empty);
    return;
  }

  if (!filtered.length) {
    const emptySearch = document.createElement("div");
    emptySearch.className = "empty-grid-state";
    emptySearch.textContent = t("لا توجد مقالات مطابقة للبحث في هذا القسم.", "No matching articles found.");
    articlesGrid.appendChild(emptySearch);
    return;
  }

  filtered.forEach((art, idx) => {
    const card = document.createElement("article");
    card.className = `article-card reveal is-visible${idx < 2 ? " is-recent-article" : ""}`;

    const top = document.createElement("div");
    top.className = "article-card-top";

    const catBadge = document.createElement("span");
    catBadge.className = "article-cat-badge";
    catBadge.textContent = getArticleCategoryLabel(art.category);

    const dateSpan = document.createElement("span");
    dateSpan.className = "article-date-meta";
    const dateTxt = formatArticleDate(art.createdAt);
    dateSpan.textContent = dateTxt ? `${t("تاريخ الإضافة:", "Added:")} ${dateTxt}` : "";

    top.append(catBadge, dateSpan);

    const titleEl = document.createElement("h3");
    titleEl.className = "article-card-title";
    titleEl.textContent = art.title;

    const excerptEl = document.createElement("p");
    excerptEl.className = "article-card-excerpt";
    if (art.body) {
      const cleanBody = art.body.trim();
      excerptEl.textContent = cleanBody.length > 150 ? `${cleanBody.slice(0, 150)}...` : cleanBody;
    } else if (art.fileName) {
      excerptEl.textContent = `${t("مقال PDF:", "PDF Article:")} ${art.fileName}`;
    } else {
      excerptEl.textContent = t("مقال متاح للقراءة والتحميل.", "Article ready to read and download.");
    }

    const actions = document.createElement("div");
    actions.className = "article-card-actions";

    const readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.className = "btn btn-primary btn-sm article-read-btn";
    readBtn.dataset.articleId = art.id;
    readBtn.textContent = t("قراءة", "Read");

    actions.appendChild(readBtn);

    if (art.downloadUrl) {
      const dlLink = document.createElement("a");
      dlLink.href = resolveViewerUrl(art.downloadUrl);
      dlLink.setAttribute("target", "_blank");
      dlLink.setAttribute("rel", "noopener noreferrer");
      dlLink.setAttribute("download", art.fileName || `${sanitizeFilename(art.title)}.pdf`);
      dlLink.className = "btn btn-secondary btn-sm";
      dlLink.textContent = t("تحميل", "Download");
      actions.appendChild(dlLink);
    } else {
      const dlBtn = document.createElement("button");
      dlBtn.type = "button";
      dlBtn.className = "btn btn-secondary btn-sm article-download-btn";
      dlBtn.dataset.articleId = art.id;
      dlBtn.textContent = t("تحميل", "Download");
      actions.appendChild(dlBtn);
    }

    if (ownerAuthenticated) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger btn-sm article-delete-btn";
      delBtn.dataset.articleId = art.id;
      delBtn.textContent = t("حذف", "Delete");
      actions.appendChild(delBtn);
    }

    card.append(top, titleEl, excerptEl, actions);
    articlesGrid.appendChild(card);
  });
}

articlesFilterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeArticleCategory = btn.dataset.articleCat || "all";
    articlesFilterButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-selected", String(active));
    });
    renderArticles();
  });
});

if (articlesSearchInput) {
  articlesSearchInput.addEventListener("input", renderArticles);
}

if (articlesVisitorAlertBtn) {
  articlesVisitorAlertBtn.addEventListener("click", () => {
    markArticlesSeen();
    updateArticlesAlertUI();
  });
}

document.querySelectorAll(".nav-articles-link").forEach((link) => {
  link.addEventListener("click", () => {
    markArticlesSeen();
    updateArticlesAlertUI();
  });
});

if (articlesGrid) {
  articlesGrid.addEventListener("click", async (event) => {
    const readBtn = event.target.closest(".article-read-btn");
    if (readBtn) {
      const art = cloudArticles.find((a) => a.id === readBtn.dataset.articleId);
      if (art) openArticleReader(art, readBtn);
      return;
    }

    const dlBtn = event.target.closest(".article-download-btn");
    if (dlBtn) {
      const art = cloudArticles.find((a) => a.id === dlBtn.dataset.articleId);
      if (art) downloadWrittenArticle(art);
      return;
    }

    const delBtn = event.target.closest(".article-delete-btn");
    if (delBtn) {
      if (!ownerAuthenticated || !githubToken) return;
      const art = cloudArticles.find((a) => a.id === delBtn.dataset.articleId);
      if (!art) return;
      if (!window.confirm(t(`هل تريد حذف المقال "${art.title}" نهائياً؟`, `Delete article "${art.title}" permanently?`))) {
        return;
      }
      delBtn.disabled = true;
      try {
        if (art.storagePath) {
          await removeFromCloudStorage(art.storagePath);
        }
        cloudArticles = cloudArticles.filter((a) => a.id !== art.id);
        await saveLibraryJsonToGitHub(`Delete article: ${art.title}`);
        renderArticles();
      } catch (err) {
        window.alert(err && err.message ? err.message : String(err));
      } finally {
        delBtn.disabled = false;
      }
    }
  });
}

if (ownerArticleForm && articleUploadFeedback) {
  ownerArticleForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!ownerAuthenticated || !githubToken) return;
    articleUploadFeedback.className = "form-feedback";

    const category = articleCategorySelect ? articleCategorySelect.value : "accounting";
    const titleText = articleTitleInput ? articleTitleInput.value.trim() : "";
    const bodyText = articleBodyInput ? articleBodyInput.value.trim() : "";
    const files = articlePdfFiles && articlePdfFiles.files ? Array.from(articlePdfFiles.files) : [];

    if (!files.length && (!titleText || !bodyText)) {
      articleUploadFeedback.classList.add("is-error");
      articleUploadFeedback.textContent = t(
        "أدخل عنوان المقال ونصه لكتابته مباشرة، أو اختر ملف PDF واحد أو عدة ملفات لرفعها.",
        "Enter article title and body, or choose PDF file(s) to upload."
      );
      return;
    }

    for (const file of files) {
      if (!isPdfFile(file, file.name)) {
        articleUploadFeedback.classList.add("is-error");
        articleUploadFeedback.textContent = t(
          `الملف "${file.name}" ليس بصيغة PDF. يرجى اختيار ملفات PDF فقط.`,
          `File "${file.name}" is not a PDF.`
        );
        return;
      }
    }

    if (articleSubmitBtn) articleSubmitBtn.disabled = true;
    try {
      const nowIso = new Date().toISOString();
      let publishedCount = 0;

      if (files.length > 0) {
        for (let i = 0; i < files.length; i += 1) {
          const file = files[i];
          const derivedTitle =
            files.length === 1 && titleText ? titleText : deriveTitleFromPdfFilename(file.name);
          const safeName = sanitizeFilename(file.name);
          const subPath = `articles/${category}/${Date.now()}-${i + 1}-${safeName}`;
          const uploaded = await uploadBlobToCloudStorage(subPath, file);
          cloudArticles.unshift({
            id: generateItemId("art"),
            title: derivedTitle,
            category,
            body: bodyText,
            fileName: file.name,
            fileSize: file.size || 0,
            downloadUrl: uploaded.downloadUrl,
            storagePath: uploaded.storagePath,
            createdAt: nowIso,
          });
          publishedCount += 1;
        }
      } else {
        cloudArticles.unshift({
          id: generateItemId("art"),
          title: titleText,
          category,
          body: bodyText,
          fileName: "",
          fileSize: 0,
          downloadUrl: "",
          storagePath: "",
          createdAt: nowIso,
        });
        publishedCount = 1;
      }

      await saveLibraryJsonToGitHub(`Publish ${publishedCount} article(s) in ${category}`);
      ownerArticleForm.reset();
      renderArticles();
      articleUploadFeedback.classList.add("is-info");
      articleUploadFeedback.textContent = t(
        `تم نشر (${publishedCount}) مقال بنجاح على GitHub! سيظهر للزوار تلقائياً خلال 30–60 ثانية.`,
        `Published ${publishedCount} article(s) to GitHub! Visitors will see them within 30–60 seconds.`
      );
    } catch (err) {
      articleUploadFeedback.classList.add("is-error");
      articleUploadFeedback.textContent = err && err.message ? err.message : String(err);
    } finally {
      if (articleSubmitBtn) articleSubmitBtn.disabled = false;
    }
  });
}

// Initial boot
syncHashRoute();
renderAllViews();
initCloudBackend();
