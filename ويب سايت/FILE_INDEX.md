# 📚 فهرس الملفات والمجلدات

## 📁 هيكل المشروع

```
d:\شركة\ويب سايت\
├── 🌐 ملفات الويب الأساسية
│   ├── index.html                (الصفحة الرئيسية)
│   ├── login.html                (صفحة تسجيل الدخول)
│   ├── admin-dashboard.html      (لوحة التحكم)
│   └── dashboard.html            (ملف قديم - غير مستخدم)
│
├── 🎨 ملفات التصميم والأنماط
│   ├── styles.css                (أنماط الموقع الرئيسي)
│   └── dashboard-styles.css      (أنماط الداشبورد)
│
├── 💻 ملفات الأكواد (JavaScript)
│   ├── script.js                 (منطق الموقع الرئيسي)
│   └── dashboard-script.js       (منطق الداشبورد)
│
├── 📖 ملفات التوثيق والمساعدة
│   ├── README.md                 (ملخص سريع)
│   ├── GUIDE.md                  (دليل الاستخدام الكامل)
│   ├── UPDATES.md                (تفاصيل التحديثات)
│   ├── CHANGELOG.md              (سجل التغييرات)
│   └── DASHBOARD_GUIDE.md        (دليل الداشبورد القديم)
│
├── 🖼️ مجلد الصور
│   └── images/
│       └── سءسء.png              (لوجو الشركة)
│
└── 📋 هذا الملف
    └── FILE_INDEX.md
```

---

## 📄 تفاصيل الملفات

### 🌐 ملفات HTML

#### `index.html`
- **الوصف:** الصفحة الرئيسية للموقع
- **الأقسام:**
  - Navbar (القائمة العلوية مع Dropdown)
  - Hero Section (قسم البطل)
  - About Section (قسم عننا)
  - Services Section (قسم الخدمات)
  - Projects Section (قسم المشاريع - ديناميكي)
  - Clients Section (قسم العملاء - scroll ديناميكي)
  - Contact Section (قسم التواصل)
  - Footer (تذييل الصفحة)
- **الحجم:** ~10KB
- **آخر تحديث:** 18 يناير 2026

#### `login.html`
- **الوصف:** صفحة تسجيل الدخول للداشبورد
- **الوظائف:**
  - تسجيل دخول آمن
  - عند النجاح → ينتقل للداشبورد
  - بيانات الدخول: admin / admin123
- **الحجم:** ~3KB
- **آخر تحديث:** سابق

#### `admin-dashboard.html`
- **الوصف:** لوحة التحكم الإدارية
- **الأقسام:**
  1. Projects Management (إدارة المشاريع)
  2. Clients Management (إدارة العملاء)
  3. Services View (عرض الخدمات)
  4. Statistics (الإحصائيات)
  5. Settings & Data (الإعدادات الجديدة بـ 4 تبويبات)
  6. Logout (الخروج)
- **الحجم:** ~15KB
- **آخر تحديث:** 18 يناير 2026

#### `dashboard.html`
- **الحالة:** ❌ ملف قديم - لا تستخدمه
- **الملف الجديد:** استخدم `admin-dashboard.html`

---

### 🎨 ملفات CSS

#### `styles.css`
- **الوصف:** أنماط وتنسيقات الموقع الرئيسي
- **المحتويات:**
  - متغيرات اللون (CSS Variables)
  - Navbar مع Dropdown Menu
  - Hero Section
  - About Section
  - Services Section
  - Projects Section
  - Clients Section مع Scroll Animation
  - Contact Section
  - Custom Scrollbar
  - Animations و Keyframes
  - Responsive Design
- **الحجم:** ~30KB
- **آخر تحديث:** 18 يناير 2026

#### `dashboard-styles.css`
- **الوصف:** أنماط لوحة التحكم
- **المحتويات:**
  - Sidebar Navigation
  - Dashboard Header
  - Modal Dialogs
  - Form Styling
  - Project Cards
  - Settings Tabs (جديد)
  - Responsive Design
- **الحجم:** ~25KB
- **آخر تحديث:** 18 يناير 2026

---

### 💻 ملفات JavaScript

#### `script.js`
- **الوصف:** منطق ووظائف الموقع الرئيسي
- **الوظائف الرئيسية:**
  - `loadProjectsFromStorage()` - تحميل المشاريع
  - `filterProjectsByCategory()` - فلترة المشاريع
  - `loadClientsFromStorage()` - تحميل العملاء
  - `setupProjectFilters()` - إعداد مستمعات الفلترة
  - `checkForProjectUpdates()` - فحص التحديثات
  - `checkForClientUpdates()` - فحص تحديثات العملاء
  - `showUpdateNotification()` - عرض إشعارات
  - `setupNavigation()` - إعداد الملاحة
  - Ripple Effect للأزرار
- **الحجم:** ~18KB
- **البيانات المستخدمة:** localStorage
- **آخر تحديث:** 18 يناير 2026

#### `dashboard-script.js`
- **الوصف:** منطق لوحة التحكم
- **الوظائف الرئيسية:**
  - `loadProjects()` / `displayProjects()` - إدارة المشاريع
  - `loadClients()` / `displayClients()` - إدارة العملاء
  - `setupProjectForm()` / `setupClientForm()` - معالجة النماذج
  - `openProjectModal()` / `closeProjectModal()` - Modal
  - `deleteProject()` / `deleteClient()` - حذف البيانات
  - `saveSettings()` - حفظ الإعدادات
  - `setupTabsNavigation()` - إدارة التبويبات
  - `loadSavedSettings()` - تحميل الإعدادات المحفوظة
  - `updateStatistics()` - تحديث الإحصائيات
  - `showNotification()` - عرض الإشعارات
- **الحجم:** ~35KB
- **البيانات المستخدمة:** localStorage, sessionStorage
- **آخر تحديث:** 18 يناير 2026

---

### 📖 ملفات التوثيق

#### `README.md`
- **الوصف:** ملخص سريع للتحديثات الجديدة
- **المحتوى:**
  - التحديثات الرئيسية
  - الملفات الجديدة
  - الاستخدام السريع
  - جدول المميزات
  - النسخة والتاريخ
- **الحجم:** ~5KB
- **الموضوع:** 🎉 تم إنشاؤه حديثاً

#### `GUIDE.md`
- **الوصف:** دليل الاستخدام الكامل والشامل
- **المحتوى:**
  - كيفية الدخول للداشبورد
  - إدارة المشاريع (إضافة/تعديل/حذف)
  - إدارة العملاء
  - تعديل إعدادات الموقع
  - فلترة المشاريع
  - نصائح مهمة
  - استكشاف الأخطاء
- **الحجم:** ~12KB
- **الموضوع:** 📖 جديد تماماً

#### `UPDATES.md`
- **الوصف:** تفاصيل التحديثات والميزات الجديدة
- **المحتوى:**
  - كل الميزات الجديدة بالتفصيل
  - كيفية الاستخدام
  - البيانات المحفوظة
  - الملفات المعدلة
  - ملاحظات تقنية
- **الحجم:** ~8KB
- **الموضوع:** ✨ وثائق تقنية

#### `CHANGELOG.md`
- **الوصف:** سجل كامل للتغييرات والإصدارات
- **المحتوى:**
  - الإصدار 2.0.0 (الجديد)
  - الإصدار 1.5.0 (السابق)
  - الميزات المخطط لها
  - اختبارات تم إجراؤها
  - البقايا المعروفة
- **الحجم:** ~10KB
- **الموضوع:** 📋 سجل التطور

#### `DASHBOARD_GUIDE.md`
- **الحالة:** ⚠️ قديم
- **ملاحظة:** استخدم `GUIDE.md` الجديد بدلاً منه

---

### 🖼️ مجلد الصور

#### `images/`
- **المحتوى:**
  - `سءسء.png` - لوجو الشركة Writoverd
  - الأيقونة أيضاً تُستخدم كـ Favicon
- **الملاحظة:** يمكن إضافة صور أكثر للعملاء والمشاريع

---

## 💾 البيانات المحفوظة

### في `localStorage`:

```javascript
// المشاريع
projects: [
  {
    id: number,
    title: string,
    description: string,
    category: "montage|design|education|social|seo",
    icon: string (emoji)
  }
]

// العملاء
clients: [
  {
    id: number,
    name: string,
    logo: string (URL),
    email: string
  }
]

// إعدادات الموقع
siteSettings: {
  company: { name, email, phone, address },
  hero: { title, description },
  about: { mainText, years, projects, team },
  contact: { whatsapp, facebook, instagram, linkedin }
}
```

### في `sessionStorage`:

```javascript
// تسجيل الدخول
dashboardAuth: "true" (عند النجاح)
```

---

## 🚀 البدء السريع

### لتشغيل الموقع:
```
1. افتح index.html في المتصفح
2. استمتع بالموقع!
```

### للدخول للداشبورد:
```
1. افتح admin-dashboard.html
2. سيعيدك إلى login.html
3. ادخل: admin / admin123
4. ستدخل الداشبورد
```

---

## 🔧 متطلبات التشغيل

### الحد الأدنى:
- متصفح حديث (Chrome, Firefox, Safari, Edge)
- JavaScript مُفعّل
- localStorage مفعّل

### الأداء الأمثل:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 📞 الدعم والمساعدة

### للأسئلة:
- اقرأ `GUIDE.md` أولاً
- تحقق من `CHANGELOG.md`
- اقرأ `UPDATES.md` للتفاصيل التقنية

### للمشاكل:
- افتح F12 (Developer Tools)
- تحقق من Console للأخطاء
- افحص Storage → localStorage

---

## ✅ قائمة التحقق

قبل الإطلاق النهائي:
- [x] جميع الملفات موجودة
- [x] لا توجد أخطاء في الكود
- [x] جميع الأنميشنات تعمل
- [x] الاستجابة تعمل على الهاتف
- [x] البيانات تُحفظ وتُحمل بشكل صحيح
- [x] الداشبورد يعمل بشكل صحيح
- [x] الوثائق كاملة

---

**آخر تحديث:** 18 يناير 2026  
**الإصدار:** 2.0.0  
**الحالة:** ✅ جاهز للإنتاج

