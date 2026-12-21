# Nexora | منصة التعليم الإلكتروني

واجهة أمامية (Frontend) لمنصة تعليمية تساعد الطلاب على اكتشاف دورات البرمجة والتصميم والتسويق والتسجيل فيها.
الشعار: **تعلّم بلا حدود** (Learn Beyond Limits).

🔗 **النسخة الحية:** [https://nexora-ebon-rho-89.vercel.app/]

## لقطات الشاشة

كل اللقطات بدقة مضاعفة (2x) داخل مجلد `screenshots`، وتغطي الصفحات والحالات التفاعلية والتجاوب.

### الصفحات على سطح المكتب

| الصفحة الرئيسية | صفحة الدورات | تفاصيل الدورة |
|---|---|---|
| ![الصفحة الرئيسية](screenshots/02-home-full.png) | ![صفحة الدورات](screenshots/03-courses-all.png) | ![تفاصيل الدورة](screenshots/13-course-details-full.png) |

| من نحن | صفحة 404 | دورة غير موجودة |
|---|---|---|
| ![من نحن](screenshots/18-about-full.png) | ![صفحة 404](screenshots/19-not-found.png) | ![دورة غير موجودة](screenshots/20-course-not-found.png) |

### البحث والفلترة والفرز والحالة الفارغة

| بحث فوري: react | فلترة: تصميم | تصميم + فرز بالسعر تنازلياً |
|---|---|---|
| ![بحث فوري: react](screenshots/04-courses-search-react.png) | ![فلترة: تصميم](screenshots/05-courses-filter-design.png) | ![تصميم + فرز بالسعر تنازلياً](screenshots/06-courses-filter-design-sorted-price-desc.png) |

| فرز بالتقييم تنازلياً | الحالة الفارغة | قسم Hero |
|---|---|---|
| ![فرز بالتقييم تنازلياً](screenshots/07-courses-sorted-rating-desc.png) | ![الحالة الفارغة](screenshots/08-courses-empty-state.png) | ![قسم Hero](screenshots/01-home-hero.png) |

### الحالات التفاعلية (Hover / Focus / Active Link)

| Hover على بطاقة الدورة | Focus بلوحة المفاتيح | Focus على حقل البحث |
|---|---|---|
| ![Hover على بطاقة الدورة](screenshots/09-state-card-hover.png) | ![Focus بلوحة المفاتيح](screenshots/10-state-card-keyboard-focus.png) | ![Focus على حقل البحث](screenshots/11-state-search-focus.png) |

| الرابط النشط في القائمة | المنهج: قسم مفتوح |  |
|---|---|---|
| ![الرابط النشط في القائمة](screenshots/12-state-navbar-active-link.png) | ![المنهج: قسم مفتوح](screenshots/14-course-details-curriculum-expanded.png) |  |

### التسجيل في الدورة

| نافذة تأكيد التسجيل | رسالة نجاح التسجيل | الزر بعد التسجيل |
|---|---|---|
| ![نافذة تأكيد التسجيل](screenshots/15-enroll-confirm-modal.png) | ![رسالة نجاح التسجيل](screenshots/16-enroll-success-modal.png) | ![الزر بعد التسجيل](screenshots/17-course-details-enrolled-state.png) |

### التابلت

| الرئيسية | الدورات | التفاصيل |
|---|---|---|
| ![الرئيسية](screenshots/21-tablet-home.png) | ![الدورات](screenshots/22-tablet-courses.png) | ![التفاصيل](screenshots/23-tablet-course-details.png) |

### الجوال

| الرئيسية | القائمة مفتوحة | الدورات |
|---|---|---|
| ![الرئيسية](screenshots/24-mobile-home.png) | ![القائمة مفتوحة](screenshots/25-mobile-menu-open.png) | ![الدورات](screenshots/26-mobile-courses.png) |

| التفاصيل | من نحن | 404 |
|---|---|---|
| ![التفاصيل](screenshots/27-mobile-course-details.png) | ![من نحن](screenshots/28-mobile-about.png) | ![404](screenshots/29-mobile-not-found.png) |

## الميزات

- **الصفحة الرئيسية:** قسم Hero، دورات مميزة، بطاقات التصنيفات، تعريف بالمنصة، ودعوة لاتخاذ إجراء.
- **صفحة الدورات:** بحث فوري بالاسم، فلترة بالتصنيف متزامنة مع البحث، ترتيب بالسعر أو التقييم (تصاعدي وتنازلي)، ورسالة واضحة عند عدم وجود نتائج.
- **تفاصيل الدورة:** الصورة، الوصف، الأهداف، المنهج (أقسام قابلة للطي)، المدرب وخبراته، السعر والتقييمات، وزر تسجيل يفتح نافذة تأكيد.
- **من نحن** و**404** مع زر عودة للرئيسية.
- روابط تنقل بحالة نشطة مميزة، وقائمة جوال، وانتقال سلس بين الصفحات، وتصميم متجاوب بالكامل، واتجاه RTL.

## التقنيات (المعتمدة فقط)

| الأداة | الاستخدام |
|---|---|
| Vite | بناء المشروع وسرعة التطوير |
| React | المكونات |
| React Router DOM | التوجيه والتنقل |
| Tailwind CSS (v4) | التنسيق والتصميم المتجاوب |
| React Hooks | الحالة وتدفق البيانات |

لا يوجد Backend ولا مكتبات واجهات جاهزة. كل المكونات (Navbar وModal وButton وCard...) مكتوبة يدوياً.
خط **Tajawal** مرفق كملفات ثابتة في `public/fonts`، والأيقونات والرسومات SVG مرسومة يدوياً.

## الـ Hooks المستخدمة

| Hook | أين |
|---|---|
| `useState` | البحث والتصنيف والفرز في `Courses`، وقائمة الجوال في `Navbar`، وفتح الأقسام في `Curriculum`، وحالة التسجيل في `CourseDetails` |
| `useEffect` | تحميل بيانات الدورات في `Courses` و`CourseDetails`، وإغلاق `Modal` بـ Escape، والعودة لأعلى الصفحة في `ScrollToTop` |
| `useParams` | قراءة `id` الدورة من الرابط `/Courses/:id` في `CourseDetails` |
| `useNavigate` | التنقل البرمجي بعد التسجيل، وزر العودة في `NotFound` و`CourseDetails` |

## هيكل المشروع

```
src/
├── Components/   مكونات قابلة لإعادة الاستخدام (Navbar, CourseCard, Modal, ...)
├── pages/        الصفحات (Home, Courses, CourseDetails, About, NotFound)
├── data/         courses.js (الدورات والتصنيفات والمدربون)
├── App.jsx       المسارات
└── main.jsx
public/           الصور والخطوط و _redirects للنشر
```

## التشغيل

```bash
npm install
npm run dev
```

للبناء: `npm run build`، ولمعاينته: `npm run preview`.

## النشر

- **Netlify:** الملف `public/_redirects` جاهز (يمنع خطأ 404 عند تحديث صفحة داخلية).
- **Vercel:** الملف `vercel.json` جاهز.

أمر البناء `npm run build` ومجلد النشر `dist`.

## ملاحظة

بيانات الدورات والمدربين تجريبية (وهمية) لأغراض العرض.
