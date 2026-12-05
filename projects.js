/**
 * Copyright (c) 2026 Moataz Mohamed (@moatazsmohamed). All rights reserved.
 * Unauthorized copying, redistribution or reuse is prohibited. See LICENSE.
 * Authorship marker: mm-59bb0b00c635df02
 */
// ======================================================================
// moataz-portfolio-v3
// Copyright (c) 2026 Moataz Mohamed <mtzm2225@gmail.com> — all rights reserved.
// Author: Moataz Mohamed  <https://github.com/moatazsmohamed>
// Fingerprint: e8fa428b72fc0e43a2632e36723784d1
// This notice is part of the work and must not be removed.
// ======================================================================
/* ============================================================
   كل المشاريع — مصدر واحد للحقيقة
   كل وصف مكتوب من README / وصف الريبو الحقيقي، مش مخترع.
   live: null يعني مفيش لينك مباشر شغّال (خاص أو مش منشور)
   ============================================================ */

const PROJECTS = [
  {
    "id": "saffron-house",
    "highlights": [
      "متجر كامل: منيو بفلاتر، صفحة منتج بالمقاسات والإضافات، سلة، ودفع بثلاث طرق",
      "لوحة أدمن بـ ١٣ صفحة + شاشات مطبخ وكاشير ودليفري",
      "كل الأسعار والخصومات والولاء محسوبة على السيرفر، والطلب والمخزون في transaction واحد"
    ],
    "title": "SAFFRON HOUSE",
    "kind": "منصة مطعم",
    "cat": "platform",
    "desc": "منصة مطعم كاملة على قاعدة PostgreSQL واحدة: متجر للعميل، لوحة أدمن بـ ١٣ صفحة، وشاشات مطبخ وكاشير ودليفري. أسعار وخصومات وولاء كلها محسوبة على السيرفر، والطلب والمخزون والكوبون في transaction واحد.",
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Drizzle",
      "Tailwind"
    ],
    "img": "assets/saffron-house-live.webp",
    "ar": 1.778,
    "live": "https://saffron-house-beige.vercel.app",
    "repo": null,
    "year": "2026",
    "featured": true
  },
  {
    "id": "sanad",
    "highlights": [
      "الهيكل الأكاديمي والمكتبة الرقمية والمجتمع الطلابي في منصة واحدة",
      "مركز مشاريع ومساعد بالذكاء الاصطناعي",
      "نظام صلاحيات واحد ولوحة إدارة موحّدة فوق Supabase RLS"
    ],
    "title": "سَنَد",
    "kind": "منصة أكاديمية",
    "cat": "platform",
    "desc": "منصة أكاديمية full-stack تجمع الهيكل الأكاديمي والمكتبة الرقمية والمجتمع الطلابي ومركز المشاريع ومساعد بالذكاء الاصطناعي — خلف نظام صلاحيات واحد ولوحة إدارة واحدة.",
    "tech": [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "RLS"
    ],
    "img": "assets/sanad-live.webp",
    "ar": 1.778,
    "live": "https://sanad-academic.vercel.app",
    "repo": null,
    "year": "2026",
    "featured": true
  },
  {
    "id": "madar",
    "highlights": [
      "مهام يومية بمؤقّت عمل محسوب على السيرفر",
      "أقسام وخمسة أدوار مع سير مراجعة واعتماد",
      "تقارير شهرية، وكود Expo واحد لموقع وتطبيق موبايل"
    ],
    "title": "مدار",
    "kind": "إدارة فرق",
    "cat": "admin",
    "desc": "منصة تشغيل متعددة الشركات: مهام يومية بمؤقّت عمل على السيرفر، أقسام وخمسة أدوار، سير مراجعة واعتماد، وتقارير شهرية — بواجهة عربية RTL كاملة، من كود Expo واحد لموقع وتطبيق موبايل.",
    "tech": [
      "Expo",
      "React Native",
      "TypeScript",
      "Supabase",
      "PostgreSQL RLS"
    ],
    "img": "assets/madar-live.webp",
    "ar": 1.778,
    "live": "https://madar-m.vercel.app",
    "repo": null,
    "year": "2026",
    "featured": true
  },
  {
    "id": "tasheela",
    "highlights": [
      "أوردرات يومية وتصنيفات تسليم وتحصيلات مالية",
      "عهدة نقدية ومصروفات ومعاملات موظفين وتسوية يومية",
      "كل حركة مالية مربوطة بعمليتها الأصلية"
    ],
    "title": "تسهيلة",
    "kind": "محاسبة وتشغيل",
    "cat": "admin",
    "desc": "منصة محاسبة وتشغيل لفريق محاسبة: أوردرات يومية، تصنيفات تسليم، تحصيلات مالية، عهدة نقدية، مصروفات، ومعاملات موظفين وتسوية يومية مع صاحب العمل — كل حركة مالية مربوطة بعمليتها الأصلية.",
    "tech": [
      "React",
      "TypeScript",
      "PostgreSQL",
      "tRPC"
    ],
    "img": "assets/tasheela-live.webp",
    "ar": 1.778,
    "live": "https://tasheela.vercel.app",
    "repo": null,
    "year": "2026",
    "featured": true
  },
  {
    "id": "sportswear",
    "highlights": [
      "سجل حركات ذرّي هو مصدر الحقيقة للمخزون",
      "جرد فعلي باعتماد المدير وباركود",
      "٢٣ جدول و٢٢ مسار و١٤٧ اختبار، وتقارير عربية لحظية"
    ],
    "title": "Sportswear Warehouse",
    "kind": "نظام مخزون ERP",
    "cat": "admin",
    "desc": "نظام مخزون وجرد للتيشيرتات والملابس الرياضية: سجل حركات ذرّي هو مصدر الحقيقة، جرد فعلي باعتماد المدير، باركود، وتقارير عربية لحظية — ٢٣ جدول و٢٢ مسار و١٤٧ اختبار.",
    "tech": [
      "React 19",
      "TypeScript",
      "tRPC",
      "PostgreSQL",
      "Drizzle"
    ],
    "img": "assets/sportswear-live.webp",
    "ar": 1.778,
    "live": "https://sportswear-warehouse-manager.vercel.app",
    "repo": null,
    "year": "2026",
    "featured": true
  },
  {
    "id": "webvault",
    "highlights": [
      "خزنة مواقع مشفّرة بكل مواقعك في مكان واحد",
      "تشفير على مستوى الحقول مع تحكم في الوصول",
      "واجهة عربية RTL بالكامل"
    ],
    "title": "WebVault",
    "kind": "خزنة مواقع",
    "cat": "admin",
    "desc": "لوحة لمالك واحد يدير كل مواقعه: غرف ومشاريع، خمس خانات لينكات لكل موقع، وخزنة بيانات مشفّرة AES-256-GCM. استرجاع كلمة المرور بكود لمرة واحدة، وRLS deny-all على كل جدول.",
    "tech": [
      "Next.js 15",
      "TypeScript",
      "Supabase",
      "AES-256-GCM"
    ],
    "img": "assets/webvault-live.webp",
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": "2026",
    "featured": true
  },
  {
    "id": "social-intelligence",
    "highlights": [
      "رصد وتحليل الحسابات من مكان واحد",
      "مقاييس تفاعل ومقارنة بين الحسابات",
      "لوحة تحكم بفلاتر زمنية"
    ],
    "title": "Social Intelligence",
    "kind": "رصد وتحليل",
    "cat": "ai",
    "desc": "منصة ذكاء اجتماعي على React 19 وSupabase: مركز تحكم للمطوّر، edge functions، و٤٤ migration — تفهم كل حساب من مكان واحد.",
    "tech": [
      "React 19",
      "TypeScript",
      "Supabase",
      "Edge Functions"
    ],
    "img": "assets/social-intelligence-live.webp",
    "ar": 1.778,
    "live": "https://social-intelligence-gilt.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "moataz-ai",
    "highlights": [
      "مساحة عمل هادئة للتفكير والكتابة",
      "واجهة إنجليزية بتركيز على الوضوح",
      "تصميم طباعي بمساحات واسعة"
    ],
    "title": "MOATAZ AI",
    "kind": "مساحة ذكاء اصطناعي",
    "cat": "ai",
    "desc": "مساحة عمل شخصية ثنائية اللغة: مصادقة Supabase، محادثات محفوظة، ردود AI متدفقة عبر SSE، وذاكرة خاصة. مفتاح المزوّد موجود في Edge Function فقط، والمتصفح مايشوفش غير المفتاح العام.",
    "tech": [
      "React 19",
      "Vite",
      "TypeScript",
      "Supabase",
      "SSE"
    ],
    "img": "assets/moataz-ai-live.webp",
    "ar": 1.28,
    "live": "https://mtzz-ai-pi.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "pcverse",
    "highlights": [
      "مختبر 3D تفاعلي لاستكشاف مكوّنات الحاسب",
      "عرض ثلاثي الأبعاد في المتصفح",
      "تفاعل مباشر مع الأجزاء"
    ],
    "title": "PCVERSE",
    "kind": "مختبر 3D",
    "cat": "3d",
    "desc": "مختبر حاسب تفاعلي ثلاثي الأبعاد: تفكّك المكوّنات، تفهم وظايفها، وتتعلّم بالعربي والإنجليزي — مع مقارنة أسعار لبناء جهاز.",
    "tech": [
      "React",
      "TypeScript",
      "Three.js",
      "Vite"
    ],
    "img": "assets/pcverse-live.webp",
    "ar": 0.781,
    "live": "https://pcverse-tau.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "computer-explorer",
    "highlights": [
      "مستكشف حاسب ثلاثي الأبعاد بالعربية",
      "شرح تفاعلي لكل مكوّن",
      "أداء محسّن على الموبايل"
    ],
    "title": "مستكشف الحاسب",
    "kind": "3D تفاعلي",
    "cat": "3d",
    "desc": "تفكيك الحاسب قطعة قطعة في مشهد ثلاثي الأبعاد: تدوير، تكبير، وشرح لكل مكوّن بالعربي.",
    "tech": [
      "Three.js",
      "JavaScript",
      "WebGL"
    ],
    "img": "assets/computer-explorer-live.webp",
    "ar": 1.28,
    "live": "https://computer-explorer-mauve.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "motryx",
    "highlights": [
      "استوديو رقمي بهوية بصرية قوية",
      "صفحات خدمات وأعمال",
      "حركة وانتقالات سلسة"
    ],
    "title": "MOTRYX",
    "kind": "استوديو",
    "cat": "site",
    "desc": "الموقع الرسمي لاستوديو برمجيات وذكاء اصطناعي في الإسكندرية: عربي أولاً بـ RTL، إنجليزي LTR، مسارات /ar و/en، ميتاداتا ديناميكية، وتواصل شغّال — بدون أي مكتبة UI جاهزة.",
    "tech": [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind",
      "React Router 7"
    ],
    "img": "assets/motryx-live.webp",
    "ar": 1.28,
    "live": "https://motryx-delta.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "ms-wood-works",
    "highlights": [
      "موقع تعريفي لورشة نجارة وأعمال خشب",
      "معرض أعمال بصور كبيرة",
      "نموذج تواصل"
    ],
    "title": "MS Woodworks",
    "kind": "موقع تعريفي",
    "cat": "site",
    "desc": "هوية رقمية لورشة خشب فاخرة (محمد إسماعيل وأولاده) بخبرة ٢٥+ سنة في الأثاث المكتبي التنفيذي: أعمال، معرض صور، ولوحة إدارة للطلبات والتعليقات والعاملين.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "PostgreSQL",
      "Docker"
    ],
    "img": "assets/ms-wood-works-live.webp",
    "ar": 1.778,
    "live": "https://ms-wood-works.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "tafra",
    "highlights": [
      "متجر أزياء بواجهة عربية",
      "عرض منتجات وتصنيفات",
      "تجربة تصفح بصرية"
    ],
    "title": "TAFRA",
    "kind": "متجر أزياء",
    "cat": "shop",
    "desc": "متجر أزياء بهوية بصرية فاخرة: كتالوج، مجموعات، الأكثر طلباً، سلة، بحث وفلترة وترتيب، وأوردر واتساب — صفحة واحدة بدون build، وكل البيانات في catalog.js.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive"
    ],
    "img": "assets/tafra-live.webp",
    "ar": 1.778,
    "live": "https://tafrawear.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "taqasim",
    "highlights": [
      "آلة صوت تفاعلية في المتصفح",
      "توليد نغمات ومقامات",
      "واجهة عربية موسيقية"
    ],
    "title": "تَقاسيم",
    "kind": "آلة صوت",
    "cat": "3d",
    "desc": "وتر بيتولّد قدامك بمعادلة Karplus–Strong: سبعة مقامات بدرجاتها بالسنت، ستة أدوار إيقاع، ومؤلف تقاسيم ببذرة عشوائية — بصفر عيّنة صوتية.",
    "tech": [
      "Web Audio",
      "JavaScript",
      "Karplus–Strong"
    ],
    "img": "assets/taqasim-live.webp",
    "ar": 1.778,
    "live": "https://taqasim-sigma.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "zakhraf",
    "highlights": [
      "زخرفة توليدية بأنماط إسلامية",
      "توليد أشكال لا نهائية",
      "تصدير الأشكال"
    ],
    "title": "زَخْرَف",
    "kind": "زخرفة توليدية",
    "cat": "3d",
    "desc": "محرّك يرسم نجوم girih ويضفر خطوطها على الشاشة لحظياً: أربع رتب تناظر، ١٢ لوحة ألوان تاريخية، وتصدير بدقة 2048.",
    "tech": [
      "Canvas",
      "JavaScript",
      "Generative Art"
    ],
    "img": "assets/zakhraf-live.webp",
    "ar": 1.778,
    "live": "https://zakhraf-sigma.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "marab",
    "highlights": [
      "معرض سيارات تفاعلي",
      "عرض ثلاثي الأبعاد للسيارة",
      "تنقل سلس بين الموديلات"
    ],
    "title": "مِرَآب",
    "kind": "معرض تفاعلي",
    "cat": "3d",
    "desc": "معرض سيارات فخم بالعربي: عدّاد افتتاح، شرح الاسم بالحركة، مخصّص ألوان، وحلبة تُسجّل فيها لفة حقيقية.",
    "tech": [
      "JavaScript",
      "Canvas",
      "CSS 3D"
    ],
    "img": "assets/marab-live.webp",
    "ar": 1.778,
    "live": "https://car-showcase-six.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "portfolio-v3",
    "highlights": [
      "هذا المعرض نفسه — ٢١ مشروع بفلاتر وبحث",
      "لقطات حية من كل موقع منشور",
      "تصميم متجاوب بالكامل"
    ],
    "title": "هذا المعرض",
    "kind": "بورتفوليو",
    "cat": "personal",
    "desc": "النسخة الثالثة: مساحة مستوحاة من الريل، معرض coverflow ثلاثي الأبعاد، فلاتر وبحث، ونموذج طلب مشروع بيوصل لصندوق رسائل حقيقي في Supabase.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Supabase"
    ],
    "img": "assets/portfolio-v3-live.webp",
    "ar": 1.778,
    "live": "https://moataz-portfolio-v3.vercel.app",
    "repo": null,
    "year": "2026"
  },
  {
    "id": "portfolio-v1",
    "highlights": [
      "البورتفوليو الأول: السيرة والمشاريع في مكان واحد",
      "تصميم بسيط وسريع",
      "منشور على Vercel"
    ],
    "title": "البورتفوليو الأول",
    "kind": "موقع شخصي",
    "cat": "personal",
    "desc": "النسخة اللي بدأت منها: عربي وإنجليزي، صندوق رسائل حقيقي في Supabase، ومساعد ذكاء اصطناعي محلي يجاوب عني وعن مشاريعي — بتقييم SonarQube نظيف.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Supabase"
    ],
    "img": "assets/portfolio-v1-live.webp",
    "ar": 1.778,
    "live": "https://portfolio-moataz.vercel.app",
    "repo": null,
    "year": "2025"
  },
  {
    "id": "personal-site",
    "highlights": [
      "موقعي الشخصي على GitHub Pages",
      "نبذة وسيرة ومشاريع",
      "صفحات ثابتة خفيفة"
    ],
    "title": "الموقع الشخصي",
    "kind": "موقع شخصي",
    "cat": "personal",
    "desc": "موقعي الشخصي بالإنجليزي على GitHub Pages: نبذة، السيرة الذاتية، ومشاريعي البرمجية في مكان واحد.",
    "tech": [
      "HTML",
      "CSS",
      "GitHub Pages"
    ],
    "img": "assets/personal-site-live.webp",
    "ar": 1.778,
    "live": "https://moatazsmohamed.github.io",
    "repo": null,
    "year": "2025"
  },
  {
    "id": "batu-hub",
    "highlights": [],
    "title": "BATU Talent Hub",
    "kind": "منصة مواهب",
    "cat": "platform",
    "desc": "مركز للمهارات والمواهب، فيه بوت تيليجرام ولوحة أدمن لإدارة كل حاجة.",
    "tech": [
      "Next.js",
      "Telegram Bot"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://batu-hub.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "moneytrack",
    "highlights": [],
    "title": "MoneyTrack",
    "kind": "تتبّع مصاريف",
    "cat": "platform",
    "desc": "تطبيق لتتبّع الدخل والمصروفات والأرصدة. الرابط غير متاح حاليًا.",
    "tech": [
      "Next.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "portfolio-v4",
    "highlights": [],
    "title": "Portfolio v4",
    "kind": "بورتفوليو",
    "cat": "site",
    "desc": "بورتفوليو كامل بلغتين مع لوحة أدمن.",
    "tech": [
      "Next.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://app-nu-smoky-74.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "motrix-hub",
    "highlights": [],
    "title": "Motrix Hub",
    "kind": "لوحة متابعة",
    "cat": "admin",
    "desc": "مركز واحد لتجميع التقارير والمتابعة لكل مشاريعي في مكان واحد. مشروع خاص، بدون رابط زيارة.",
    "tech": [
      "Next.js",
      "Supabase"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "motrix-hq",
    "highlights": [],
    "title": "MOTRIX HQ",
    "kind": "مقر افتراضي",
    "cat": "3d",
    "desc": "مقر افتراضي عربي RTL لاستوديو MOTRIX للذكاء الاصطناعي، بمستويات من L1 إلى L11. مشروع خاص، بدون رابط زيارة.",
    "tech": [
      "Vite",
      "tRPC",
      "TypeScript"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "nexo",
    "highlights": [],
    "title": "NEXO نِكسو",
    "kind": "لعبة 3D",
    "cat": "3d",
    "desc": "مغامرة ثلاثية الأبعاد بالعامية المصرية بتعلّم الأطفال من 7 لـ 15 سنة الأمان الرقمي.",
    "tech": [
      "Three.js",
      "TypeScript"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "nexora",
    "highlights": [],
    "title": "Nexora",
    "kind": "نظام حياة شخصي",
    "cat": "platform",
    "desc": "تطبيق ويب شخصي لتنظيم اليوم: منبّهات وإشعارات ومزامنة عبر Supabase، ومعاه تطبيق iPhone مكمّل.",
    "tech": [
      "Next.js",
      "Supabase",
      "Swift"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://nexora-mm.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "trace",
    "highlights": [],
    "title": "TRACE",
    "kind": "تتبّع أصول · IoT",
    "cat": "ai",
    "desc": "منصة تتبّع الأصول بأجهزة ESP32 وذكاء اصطناعي: اعرف مكان كل أصل وثبّت تسليمه.",
    "tech": [
      "ESP32",
      "AI",
      "Next.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://trace-neon-xi.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "engezny",
    "highlights": [],
    "title": "Engezny",
    "kind": "إنتاجية",
    "cat": "platform",
    "desc": "منصة عربية لإدارة المهام والشغل، حياتك مترابطة وإنجازك أقرب.",
    "tech": [
      "Next.js",
      "RTL"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://engeznyyy.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "flowza",
    "highlights": [],
    "title": "Flowza",
    "kind": "إدارة سير العمل",
    "cat": "admin",
    "desc": "منصة لتدفّق الطلبات والعمل في مكان واحد، مع لوحة أدمن.",
    "tech": [
      "Next.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://flowza-murex.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "evently",
    "highlights": [],
    "title": "Evently",
    "kind": "منصة فعاليات",
    "cat": "platform",
    "desc": "منصة عربية لتنظيم وحجز الفعاليات: المنظّم يبيع تذاكر، والحاضر يحجز ويستلم تذكرة QR.",
    "tech": [
      "Next.js",
      "Prisma",
      "Auth.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://evently-mu-sandy.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "renthub",
    "highlights": [],
    "title": "RentHub",
    "kind": "تأجير معدات",
    "cat": "platform",
    "desc": "منصة عربية لتأجير المعدات والأجهزة: كتالوج وتقويم توفّر وعقد إلكتروني.",
    "tech": [
      "Next.js",
      "Prisma",
      "PostgreSQL"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://renthub-eight-lime.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "autocare",
    "highlights": [],
    "title": "AutoCare",
    "kind": "صيانة سيارات",
    "cat": "platform",
    "desc": "منصة عربية متكاملة لصيانة السيارات: حجز مواعيد ومتابعة الصيانة ومساعد تشخيص.",
    "tech": [
      "Next.js",
      "Prisma",
      "Auth.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://autocare-black-six.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "clinicflow",
    "highlights": [],
    "title": "ClinicFlow",
    "kind": "إدارة عيادات",
    "cat": "platform",
    "desc": "نظام لإدارة العيادات: مواعيد ومرضى وسجلات في مكان واحد.",
    "tech": [
      "Next.js",
      "Prisma"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://clinicflow-three-xi.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "findit",
    "highlights": [],
    "title": "FindIt",
    "kind": "مفقودات",
    "cat": "platform",
    "desc": "منصة عربية للمفقودات والمعثورات: بلّغ عن حاجة ضاعت أو لقيتها.",
    "tech": [
      "Next.js",
      "Prisma",
      "Auth.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://findit-vert-nine.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "freshfarm",
    "highlights": [],
    "title": "FreshFarm",
    "kind": "سوق زراعي",
    "cat": "platform",
    "desc": "سوق عربي للمحاصيل من الحقل للعميل، بصلاحيات للمزارع والمشتري.",
    "tech": [
      "Next.js",
      "Prisma",
      "Auth.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://freshfarm-two.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "compoundos",
    "highlights": [],
    "title": "CompoundOS",
    "kind": "إدارة مجمعات",
    "cat": "platform",
    "desc": "نظام تشغيل للمجمعات السكنية: بوابة وشكاوى وQR وتقارير.",
    "tech": [
      "Next.js",
      "Prisma",
      "PostgreSQL"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://compoundos-gray.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "khadmaty",
    "highlights": [],
    "title": "خدماتي",
    "kind": "خدمات منزلية",
    "cat": "platform",
    "desc": "سوق عربي لخدمات المنازل: اطلب فنّي موثوق لحد باب بيتك في دقايق.",
    "tech": [
      "Next.js",
      "Prisma"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://khadmaty-woad.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "darna",
    "highlights": [],
    "title": "درنة",
    "kind": "عقارات",
    "cat": "platform",
    "desc": "منصة عقارات عربية للإيجار والبيع، ببحث ذكي ومفضّلة ومقارنة.",
    "tech": [
      "Next.js",
      "Prisma"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://darna-one-iota.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "menux",
    "highlights": [],
    "title": "MenuX",
    "kind": "نظام مطاعم",
    "cat": "platform",
    "desc": "نظام تشغيل مطاعم: قائمة QR وطلب أونلاين وشاشة مطبخ ولوحة إدارة.",
    "tech": [
      "Next.js",
      "Prisma"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "batu-club",
    "highlights": [],
    "title": "بوابة نادي باتو",
    "kind": "بوابة جامعية",
    "cat": "site",
    "desc": "بوابة ويب لنادي الأنشطة الطلابية بجامعة برج العرب التكنولوجية، 31 صفحة.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://batu-club-portal.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "linux-quiz",
    "highlights": [],
    "title": "Linux Quiz",
    "kind": "تعليم",
    "cat": "site",
    "desc": "اختبار لينكس تفاعلي بالعربي: 150 سؤال في 12 موضوع بتصميم Terminal.",
    "tech": [
      "HTML",
      "JavaScript"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "ekhtabarni",
    "highlights": [],
    "title": "اختبرني",
    "kind": "منصة مذاكرة",
    "cat": "platform",
    "desc": "منصة مذاكرة عربية: تدريب وامتحان ومراجعة أخطاء، مبنية على كويز لينكس.",
    "tech": [
      "JavaScript",
      "RTL"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://ekhtabarni-moataz.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "voidwear",
    "highlights": [],
    "title": "Voidwear",
    "kind": "موقع أزياء",
    "cat": "shop",
    "desc": "VOID/WEAR: موقع أزياء متعدد الصفحات بهوية داكنة: متجر ولوك بوك ومجلة وحملات.",
    "tech": [
      "Vite"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://voidwear-hazel.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "aleskandrany",
    "highlights": [],
    "title": "متجر الإسكندراني",
    "kind": "متجر إلكتروني",
    "cat": "shop",
    "desc": "متجر ملابس سباحة بتشكيلة واسعة وشحن داخل مصر.",
    "tech": [
      "E-commerce"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://aleskandrany-store.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "robo-lab",
    "highlights": [],
    "title": "Robo Lab",
    "kind": "موقع تعليمي",
    "cat": "site",
    "desc": "موقع عربي لمعمل الروبوتات: اتعلّم الروبوتات وركّب روبوتك بإيدك.",
    "tech": [
      "Next.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://robo-lab-ar.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "decisions-board",
    "highlights": [],
    "title": "Decisions Board",
    "kind": "أداة فريق",
    "cat": "admin",
    "desc": "لوحة لتسجيل ومتابعة قرارات الفريق في مكان واحد.",
    "tech": [
      "Next.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "og-forge",
    "highlights": [],
    "title": "OG Forge",
    "kind": "أداة مطوّرين",
    "cat": "site",
    "desc": "مولّد صور OG بمقاس 1200×630 للمشاريع.",
    "tech": [
      "Next.js"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://og-forge-khaki.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "motrix-team",
    "highlights": [],
    "title": "تيم موتريكس",
    "kind": "موقع فريق",
    "cat": "site",
    "desc": "موقع فريق موتريكس: طلاب سنة تانية في جامعة برج العرب التكنولوجية بيبنوا مشاريع في الويب والذكاء الاصطناعي.",
    "tech": [
      "HTML",
      "CSS"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://motrix-team.pages.dev",
    "repo": null,
    "year": ""
  },
  {
    "id": "nawa-studio",
    "highlights": [],
    "title": "Nawa Studio",
    "kind": "استوديو إبداعي",
    "cat": "3d",
    "desc": "موقع استوديو إبداعي كعالم استكشاف تفاعلي بالعربي: مقدمة وأعمال وخدمات وتواصل.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://nawa-studio-two.vercel.app",
    "repo": null,
    "year": ""
  },
  {
    "id": "khazna",
    "highlights": [],
    "title": "Khazna",
    "kind": "خزنة شخصية",
    "cat": "admin",
    "desc": "خزنة شخصية في ملف واحد، مشفّرة بالكامل داخل المتصفح (AES-256-GCM) بدون سيرفر. مشروع خاص، بدون رابط زيارة.",
    "tech": [
      "AES-256-GCM",
      "JavaScript"
    ],
    "img": null,
    "ar": 1.778,
    "live": null,
    "repo": null,
    "year": ""
  },
  {
    "id": "aperture-a1",
    "highlights": [],
    "title": "Aperture A1",
    "kind": "صفحة منتج",
    "cat": "site",
    "desc": "صفحة منتج لكاميرا صغيرة: Small enough to forget. Sharp enough to remember.",
    "tech": [
      "React",
      "Express",
      "tRPC"
    ],
    "img": null,
    "ar": 1.778,
    "live": "https://aperture-a1-seven.vercel.app",
    "repo": null,
    "year": ""
  }
]

const CATS = [
  { id: 'all', label: 'الكل' },
  { id: 'platform', label: 'منصات متكاملة' },
  { id: 'admin', label: 'أنظمة إدارة' },
  { id: 'ai', label: 'ذكاء اصطناعي' },
  { id: 'shop', label: 'متاجر' },
  { id: '3d', label: '3D وتفاعل' },
  { id: 'site', label: 'مواقع تعريفية' },
  { id: 'personal', label: 'شخصي' }
]
