<div align="center">

# ✦ امام هادی (علیه‌السلام)

**سایت تک‌صفحه‌ای سیرهٔ امام دهم شیعیان — از ولادت تا شهادت**

نسخهٔ ۲: ساخته‌شده با **React + TypeScript + Vite**

[![سایت زنده](https://img.shields.io/badge/سایت_زنده-GitHub_Pages-e8bd63?style=for-the-badge)](https://amiralisite.github.io/imam-hadi/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-سختگیرانه-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)

🌟 [مشاهدهٔ سایت](https://amiralisite.github.io/imam-hadi/)

</div>

---

## 🌟 دربارهٔ پروژه

این پروژه یک صفحهٔ تک‌بخشی دربارهٔ حضرت **علی بن محمد الهادی (علیه‌السلام)**، امام دهم شیعیان است؛ از ولادت در روستای صریا (۱۵ ذی‌الحجه ۲۱۲ ه.ق) تا شهادت در سامرا (۳ رجب ۲۵۴ ه.ق). کد به‌صورت کامپوننت‌های React با تایپ‌اسکریپت سختگیرانه نوشته شده و خروجی build استاتیک آن در پوشهٔ `docs/` قرار می‌گیرد تا مستقیماً از GitHub Pages سرو شود.

## ✨ امکانات

- 🌌 **آسمان پرستارهٔ متحرک** با ستاره‌های چشمک‌زن و شهاب‌ها — کامپوننت `Starfield` با Canvas خالص
- 🕋 **اسلایدر سیره** (`Timeline`) — تایم‌لاین هشت‌پرده‌ای از ولادت تا شهادت؛ کشیدن با ماوس، لمس، دکمه‌ها، نقطه‌ها و کلیدهای جهت‌دار
- 📜 **اسلایدر سخنان** (`Quotes`) — کلمات امام (ع) با متن عربی (فونت امیری)، ترجمهٔ فارسی و منبع؛ پخش خودکار، نوار پیشرفت و توقف هوشمند خارج از دید
- 🕯️ **بخش شهادت** (`Martyrdom`) — شمع‌های شعله‌ور با انیمیشن CSS و **شمارندهٔ صلوات** ذخیره‌شده در مرورگر
- 🔢 **شمارندهٔ آمار متحرک** و انیمیشن ظهور بخش‌ها (کامپوننت `Reveal` با IntersectionObserver)
- 📱 **کاملاً واکنش‌گرا** — منوی همبرگری در موبایل، چیدمان راست‌به‌چپ
- ♿ **دسترس‌پذیری** — پشتیبانی از `prefers-reduced-motion`، برچسب‌های ARIA و ناوبری با کیبورد

## 🗂️ ساختار پروژه

```
├── src/
│   ├── main.tsx              # نقطهٔ ورود
│   ├── App.tsx               # ترکیب صفحه + نوار پیشرفت + دکمهٔ بالا
│   ├── data.tsx              # محتوا: سیره، سخنان، القاب، آثار، یاران
│   ├── styles.css            # تمام استایل‌ها (تم شب + طلایی)
│   └── components/
│       ├── Starfield.tsx     # آسمان پرستارهٔ Canvas
│       ├── Nav.tsx           # ناوبری چسبان + منوی موبایل + لینک فعال
│       ├── Hero.tsx          # هیرو + گنبد SVG با پارالاکس
│       ├── Intro.tsx         # معرفی + شمارندهٔ آمار
│       ├── Timeline.tsx      # اسلایدر سیره
│       ├── Quotes.tsx        # اسلایدر سخنان
│       ├── Sections.tsx      # القاب، آثار، یاران
│       ├── Martyrdom.tsx     # شهادت + صلوات
│       ├── Footer.tsx        # فوتر + منابع
│       └── Reveal.tsx        # انیمیشن ظهور با IntersectionObserver
├── docs/                     # خروجی build (سروشده توسط GitHub Pages)
├── index.html                # قالب ورود Vite
├── vite.config.ts            # base نسبی + outDir: docs
└── tsconfig.json             # تایپ‌اسکریپت سختگیرانه
```

## 📚 منابع محتوا

- [ویکی‌شیعه — امام هادی (علیه‌السلام)](https://fa.wikishia.net/view/امام_هادی_علیه‌السلام)
- تحف العقول عن آل الرسول (ابن‌شعبهٔ حرانی)
- [چهل حدیث از امام هادی (ع) — مؤسسهٔ تحقیقات و نشر معارف اهل‌البیت](https://ahlolbait.com/content/29107)
- [حوزه‌نت — ویژه‌نامهٔ امام هادی (ع)](https://hawzah.net)

## 🛠️ اجرا و ساخت

```bash
npm install        # نصب وابستگی‌ها
npm run dev        # اجرای محلی برای توسعه
npm run build      # چک تایپ + ساخت خروجی در docs/
npm run preview    # پیش‌نمایش خروجی build
```

## 📄 مجوز

محتوای این صفحه آزادانه برای استفاده و بازنشر اختصاص دارد؛ با یاد یک صلوات، نقل کنید. ✦

---

<div align="center">

**«اَلسَّلامُ عَلَیکُم یا أهلَ بَیتِ النُّبُوَّةِ وَمَعدِنَ الرِّسالَةِ»** ✦

ساخته‌شده با ✦ برای یادبود امام هادی (علیه‌السلام)

</div>
