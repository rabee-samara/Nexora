// src/data/courses.js
// بيانات تجريبية (وهمية) لمشروع Nexora - لا يوجد Backend، كل شيء هنا.

// ---------- 1) التصنيفات ----------
// نستخدمها في صفحة الدورات (الفلترة) وفي بطاقات التصنيفات بالرئيسية.
export const categories = [
  { id: "programming", name: "برمجة", icon: "code", description: "تعلم بناء المواقع والتطبيقات" },
  { id: "design", name: "تصميم", icon: "pen", description: "من الفكرة إلى واجهة جذابة" },
  { id: "marketing", name: "تسويق", icon: "trend", description: "انشر منتجك ووسّع جمهورك" },
];

// ---------- 2) المدربون ----------
// نعرّفهم مرة واحدة ثم نعيد استخدامهم (تجنب التكرار).
const instructors = {
  omar: {
    name: "عمر الخطيب",
    title: "مهندس برمجيات Frontend",
    bio: "مطور واجهات أمامية يعمل مع شركات ناشئة منذ سنوات، ويحب تبسيط المفاهيم الصعبة للمبتدئين.",
    experience: "8 سنوات خبرة في تطوير الويب وتدريب أكثر من 3000 طالب.",
  },
  lina: {
    name: "لينا حداد",
    title: "مصممة UI/UX",
    bio: "صممت واجهات تطبيقات ومواقع لعملاء من عدة دول، وتركز على تجربة المستخدم.",
    experience: "6 سنوات خبرة في تصميم المنتجات الرقمية.",
  },
  khaled: {
    name: "خالد منصور",
    title: "مطور Back-end ومدرب بايثون",
    bio: "يعمل في تحليل البيانات وبناء الأنظمة، ويقدم الدروس بأسلوب عملي مبني على المشاريع.",
    experience: "9 سنوات خبرة في البرمجة والتدريب التقني.",
  },
  rana: {
    name: "رنا السعدي",
    title: "خبيرة تسويق رقمي",
    bio: "أدارت حملات إعلانية لعلامات تجارية متنوعة، وتشارك تجاربها الحقيقية في الدورات.",
    experience: "7 سنوات خبرة في التسويق الرقمي وإدارة الحملات.",
  },
};

// ---------- 3) الدورات ----------
// image: مسار صورة الدورة. ضع مجلد course-images داخل public/images/courses/
// فيصبح المسار /images/courses/react.svg صالحاً في <img src=...> في البطاقة وفي صفحة التفاصيل.
const courses = [
  {
    id: 1,
    title: "React من الصفر إلى الاحتراف",
    category: "programming",
    price: 49,
    rating: 4.8,
    reviewsCount: 1240,
    level: "متوسط",
    duration: "24 ساعة",
    lessonsCount: 62,
    featured: true,
    image: "/images/courses/react.svg",
    description:
      "دورة شاملة تأخذك خطوة بخطوة من أساسيات React إلى بناء تطبيقات كاملة، مع شرح المكونات والحالة والتوجيه والـ Hooks بأمثلة عملية.",
    objectives: [
      "فهم المكونات (Components) وإعادة استخدامها",
      "إتقان useState وuseEffect وuseParams",
      "بناء مشروع كامل مع React Router",
    ],
    instructor: instructors.omar,
    curriculum: [
      { title: "الانطلاقة", lessons: ["ما هو React؟", "إعداد المشروع باستخدام Vite", "أول مكوّن"] },
      { title: "الحالة والأحداث", lessons: ["useState خطوة بخطوة", "التعامل مع الأحداث", "عرض القوائم"] },
      { title: "التوجيه والمشروع", lessons: ["React Router", "useParams وuseNavigate", "بناء مشروع نهائي"] },
    ],
  },
  {
    id: 2,
    title: "JavaScript الحديثة (ES6+)",
    category: "programming",
    price: 39,
    rating: 4.7,
    reviewsCount: 2105,
    level: "مبتدئ",
    duration: "18 ساعة",
    lessonsCount: 48,
    featured: true,
    image: "/images/courses/javascript.svg",
    description:
      "تعلم لغة JavaScript بأسلوب حديث، من المتغيرات والدوال إلى المصفوفات والكائنات والتعامل مع البيانات، وهي الأساس لأي مطور ويب.",
    objectives: [
      "فهم أساسيات اللغة وبنيتها",
      "استخدام المصفوفات والكائنات ودوال map وfilter وsort",
      "كتابة كود نظيف وقابل للقراءة",
    ],
    instructor: instructors.omar,
    curriculum: [
      { title: "الأساسيات", lessons: ["المتغيرات وأنواع البيانات", "الشروط والحلقات", "الدوال"] },
      { title: "البيانات", lessons: ["المصفوفات", "الكائنات", "map وfilter وsort"] },
      { title: "مفاهيم متقدمة", lessons: ["Destructuring وSpread", "الوحدات (Modules)", "التعامل مع الأخطاء"] },
    ],
  },
  {
    id: 3,
    title: "Python للمبتدئين",
    category: "programming",
    price: 29,
    rating: 4.5,
    reviewsCount: 3320,
    level: "مبتدئ",
    duration: "15 ساعة",
    lessonsCount: 40,
    featured: false,
    image: "/images/courses/python.svg",
    description:
      "ابدأ رحلتك في البرمجة مع بايثون، اللغة الأسهل للتعلم. ستتعلم الأساسيات ثم تبني مشاريع صغيرة تثبت بها ما تعلمته.",
    objectives: [
      "كتابة برامج بايثون بسيطة",
      "فهم القوائم والقواميس والدوال",
      "بناء مشاريع صغيرة مثل آلة حاسبة وقائمة مهام",
    ],
    instructor: instructors.khaled,
    curriculum: [
      { title: "البداية", lessons: ["تثبيت بايثون", "أول برنامج", "المتغيرات"] },
      { title: "هياكل البيانات", lessons: ["القوائم", "القواميس", "الحلقات"] },
      { title: "مشاريع", lessons: ["آلة حاسبة", "لعبة تخمين", "قائمة مهام"] },
    ],
  },
  {
    id: 4,
    title: "HTML وCSS وبناء صفحات متجاوبة",
    category: "programming",
    price: 25,
    rating: 4.3,
    reviewsCount: 1890,
    level: "مبتدئ",
    duration: "12 ساعة",
    lessonsCount: 35,
    featured: false,
    image: "/images/courses/html-css.svg",
    description:
      "تعلم لغتي بناء صفحات الويب، وكيف تصمم صفحات تعمل بشكل ممتاز على الهاتف والحاسوب باستخدام Flexbox وGrid.",
    objectives: [
      "كتابة بنية HTML سليمة",
      "تنسيق الصفحات بـ CSS",
      "تصميم صفحات متجاوبة",
    ],
    instructor: instructors.omar,
    curriculum: [
      { title: "HTML", lessons: ["العناصر والوسوم", "النماذج", "الصور والروابط"] },
      { title: "CSS", lessons: ["الألوان والخطوط", "نموذج الصندوق", "Flexbox"] },
      { title: "التجاوب", lessons: ["Grid", "Media Queries", "مشروع صفحة هبوط"] },
    ],
  },
  {
    id: 5,
    title: "أساسيات تصميم UI/UX",
    category: "design",
    price: 45,
    rating: 4.9,
    reviewsCount: 970,
    level: "مبتدئ",
    duration: "16 ساعة",
    lessonsCount: 42,
    featured: true,
    image: "/images/courses/ui-ux.svg",
    description:
      "افهم كيف يفكر المستخدم وكيف تصمم واجهات سهلة وجميلة، من البحث وبناء الهيكل إلى الألوان والخطوط والتسلسل البصري.",
    objectives: [
      "فهم مبادئ تجربة المستخدم",
      "بناء تسلسل بصري واضح",
      "تصميم واجهة كاملة من الفكرة إلى النموذج",
    ],
    instructor: instructors.lina,
    curriculum: [
      { title: "مفاهيم UX", lessons: ["من هو المستخدم؟", "رحلة المستخدم", "الهيكل والتنقل"] },
      { title: "مفاهيم UI", lessons: ["الألوان", "الخطوط", "المسافات والتسلسل البصري"] },
      { title: "التطبيق", lessons: ["رسم الإطارات الأولية", "تصميم الشاشات", "مراجعة وتحسين"] },
    ],
  },
  {
    id: 6,
    title: "احتراف Figma",
    category: "design",
    price: 35,
    rating: 4.6,
    reviewsCount: 1430,
    level: "متوسط",
    duration: "14 ساعة",
    lessonsCount: 38,
    featured: false,
    image: "/images/courses/figma.svg",
    description:
      "تعلم أداة Figma بشكل عملي: المكونات، التخطيط التلقائي، الأنظمة التصميمية، والعمل ضمن فريق على مشروع واحد.",
    objectives: [
      "استخدام Auto Layout بكفاءة",
      "بناء مكتبة مكونات قابلة لإعادة الاستخدام",
      "إنشاء نماذج تفاعلية",
    ],
    instructor: instructors.lina,
    curriculum: [
      { title: "التعرف على الأداة", lessons: ["الواجهة والأدوات", "الأشكال والنصوص", "الطبقات"] },
      { title: "المكونات", lessons: ["Components", "Variants", "Auto Layout"] },
      { title: "التسليم", lessons: ["النماذج التفاعلية", "التعاون مع الفريق", "تصدير الملفات"] },
    ],
  },
  {
    id: 7,
    title: "التصميم الجرافيكي وبناء الهوية البصرية",
    category: "design",
    price: 55,
    rating: 4.4,
    reviewsCount: 760,
    level: "متقدم",
    duration: "20 ساعة",
    lessonsCount: 50,
    featured: false,
    image: "/images/courses/graphic-design.svg",
    description:
      "كيف تصمم شعاراً وهوية متكاملة لعلامة تجارية، من اختيار الألوان والخطوط إلى تسليم دليل الهوية للعميل.",
    objectives: [
      "تصميم شعار احترافي",
      "اختيار لوحة ألوان وخطوط متناسقة",
      "إعداد دليل هوية بصرية",
    ],
    instructor: instructors.lina,
    curriculum: [
      { title: "أسس التصميم", lessons: ["التوازن والتباين", "نظرية الألوان", "الطباعة والخطوط"] },
      { title: "الشعار", lessons: ["البحث والإلهام", "رسم الأفكار", "إخراج الشعار النهائي"] },
      { title: "الهوية", lessons: ["لوحة الألوان", "التطبيقات المختلفة", "دليل الهوية"] },
    ],
  },
  {
    id: 8,
    title: "التسويق الرقمي الشامل",
    category: "marketing",
    price: 59,
    rating: 4.7,
    reviewsCount: 2250,
    level: "متوسط",
    duration: "22 ساعة",
    lessonsCount: 55,
    featured: true,
    image: "/images/courses/digital-marketing.svg",
    description:
      "دورة تغطي أساسيات التسويق الرقمي من تحديد الجمهور وبناء الخطة إلى الإعلانات المدفوعة وقياس النتائج.",
    objectives: [
      "بناء خطة تسويقية متكاملة",
      "فهم قنوات التسويق المختلفة",
      "قياس الأداء وتحسين الحملات",
    ],
    instructor: instructors.rana,
    curriculum: [
      { title: "الأساسيات", lessons: ["مفاهيم التسويق الرقمي", "تحديد الجمهور", "بناء الخطة"] },
      { title: "القنوات", lessons: ["الإعلانات المدفوعة", "البريد الإلكتروني", "المحتوى"] },
      { title: "القياس", lessons: ["المؤشرات الرئيسية", "تحليل النتائج", "تحسين الحملات"] },
    ],
  },
  {
    id: 9,
    title: "إدارة وسائل التواصل الاجتماعي",
    category: "marketing",
    price: 32,
    rating: 4.2,
    reviewsCount: 1580,
    level: "مبتدئ",
    duration: "10 ساعات",
    lessonsCount: 28,
    featured: false,
    image: "/images/courses/social-media.svg",
    description:
      "تعلم كيف تدير حسابات العلامات التجارية على المنصات المختلفة، وتصنع محتوى جذاباً وتنمّي مجتمعاً متفاعلاً.",
    objectives: [
      "تخطيط تقويم محتوى شهري",
      "كتابة منشورات جذابة",
      "التفاعل مع الجمهور وإدارة الأزمات",
    ],
    instructor: instructors.rana,
    curriculum: [
      { title: "التخطيط", lessons: ["اختيار المنصات", "تقويم المحتوى", "هوية الحساب"] },
      { title: "صناعة المحتوى", lessons: ["كتابة المنشورات", "الصور والفيديو القصير", "الهاشتاغات"] },
      { title: "الإدارة", lessons: ["التفاعل مع المتابعين", "التعامل مع الأزمات", "تقارير الأداء"] },
    ],
  },
  {
    id: 10,
    title: "تحسين محركات البحث SEO",
    category: "marketing",
    price: 42,
    rating: 4.5,
    reviewsCount: 890,
    level: "متوسط",
    duration: "13 ساعة",
    lessonsCount: 34,
    featured: false,
    image: "/images/courses/seo.svg",
    description:
      "تعلم كيف تجعل موقعك يظهر في نتائج البحث الأولى، من اختيار الكلمات المفتاحية إلى تحسين الصفحات وبناء الروابط.",
    objectives: [
      "البحث عن الكلمات المفتاحية",
      "تحسين الصفحة داخلياً (On-Page SEO)",
      "فهم الروابط الخلفية وأثرها",
    ],
    instructor: instructors.rana,
    curriculum: [
      { title: "المفاهيم", lessons: ["كيف تعمل محركات البحث", "الكلمات المفتاحية", "نية البحث"] },
      { title: "التحسين", lessons: ["العناوين والوصف", "سرعة الموقع", "المحتوى الجيد"] },
      { title: "النتائج", lessons: ["الروابط الخلفية", "أدوات التحليل", "خطة SEO"] },
    ],
  },
];

export default courses;
