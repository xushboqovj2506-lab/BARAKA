# BARAKA — Termiz avtomobil xizmatlari platformasi

BARAKA — Termiz haydovchilari, AYOQSHlar, avtoservislar, avtoyuvish shoxobchalari va ehtiyot qismlar do‘konlarini birlashtiruvchi platforma.

## Ishga tushirish

Node.js 22.22.2 yoki undan yangi LTS versiyasi kerak.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Avtomatik testlar

```bash
npm run lint
npm run test:run
npm run check
```

`npm run check` kod tekshiruvi, testlar va build’ni ketma-ket bajaradi. GitHub Actions `npm ci` ishlatadi, shuning uchun `package-lock.json` repozitoriyda bo‘lishi shart.

GitHub Actions main’ga push va pull requestlarda avtomatik testlarni ishga tushiradi. Testlar muvaffaqiyatsiz bo‘lsa, build/deploy muvaffaqiyatli hisoblanmaydi.

## Interfeys tillari

Interfeysda uch til taklif qilinadi: o‘zbek, rus va ingliz. Qozoq, tojik, turkman, qirg‘iz va pushtu tarjimalari `src/i18n.js` ichida saqlangan, lekin to‘liq emas. Ularni yoqish uchun `src/i18n.extra.js` matnlarini ham tarjima qiling, til egasiga tekshirtiring va tilni `LANGUAGES` ro‘yxatiga qo‘shing. Til tanlovi foydalanuvchi brauzerida saqlanadi. Bizneslar kiritgan nomlar, tavsiflar va boshqa foydalanuvchi ma’lumotlari asl holida qoladi.

## Demo va haqiqiy backend

Supabase sozlanmagan bo‘lsa, ilova demo rejimda ishlaydi. Demo ma’lumotlar shu brauzerda saqlanadi; bu haqiqiy autentifikatsiya yoki server xavfsizligi emas.

Supabase ulash uchun:

1. Supabase’da loyiha yarating.
2. Project Settings → API bo‘limidan Project URL va public anon/publishable key oling.
3. .env.example faylidan .env.local yarating va quyidagilarni kiriting:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
VITE_TURNSTILE_SITE_KEY=YOUR_TURNSTILE_SITE_KEY
```

4. Supabase Dashboard → SQL Editor’da migratsiyalarni tartib bilan bajaring: `202612220001_baraka_initial_schema.sql`, `202612220002_rate_limits_and_indexes.sql`, so‘ng `202612230003_moderation_and_price_freshness.sql`. Uchinchisi bajarilmasa, sharh va e’lon moderatsiyasini chetlab o‘tish mumkin va narxni tez yangilash ishlamaydi.
5. Authentication → Providers bo‘limida Phone provider’ni yoqing va SMS provider’ni sozlang. SMS OTP autentifikatsiyasi SMS xizmatiga bog‘liq.
6. GitHub repozitoriyda Settings → Secrets and variables → Actions bo‘limida `VITE_SUPABASE_URL` va `VITE_TURNSTILE_SITE_KEY` Repository variable’larini, `VITE_SUPABASE_ANON_KEY` Repository secret’ini yarating. Build hamda Pages workflow’lari bu qiymatlarni avtomatik oladi. Keyin ilova qayta build/deploy qilinadi. `.env.local` faylini repozitoriyga commit qilmang.
7. Birinchi administratorni Supabase SQL Editor’da imtiyozli SQL sessiyasidan tayinlang:

```sql
update public.profiles
set role = 'admin'
where phone = '+998XXXXXXXXX';
```

Admin roli brauzerdan o‘z-o‘ziga berilishi mumkin emas. Bizneslar standart holatda pending bo‘ladi; tekshiruvdan keyin administrator ularning businesses.status qiymatini approved qiladi.

## Xavfsizlik

- Frontend’da faqat Supabase public anon/publishable key ishlatiladi.
- service_role yoki boshqa maxfiy kalitni VITE_ o‘zgaruvchiga qo‘ymang va GitHub’ga yuklamang.
- Jadval darajasidagi ruxsatlar Row Level Security (RLS) siyosatlari bilan boshqariladi.
- Mijozning sevimlilari, buyurtmalari, bildirishnomalari va murojaatlari foydalanuvchi identifikatori bilan ajratiladi.
- Biznes egasi faqat o‘z biznesi va e’lonlarini boshqaradi.
- E’lon va sharhlar moderatsiya tasdig‘idan keyin ommaviy katalogda ko‘rinadi.
- Mahsulot rasmlari listing-images Storage bucket’iga foydalanuvchi papkasi ichida yuklanadi.
- Browser localStorage hech qachon server xavfsizligining o‘rnini bosa olmaydi.

## Botlardan himoya va yuklama

- Ro‘yxatdan o‘tish va parol bilan kirish formasiga Cloudflare Turnstile komponenti qo‘shilgan. U faqat `VITE_TURNSTILE_SITE_KEY` berilganda ko‘rinadi.
- Supabase Dashboard → Authentication → Bot and Abuse Protection bo‘limida CAPTCHA’ni yoqing, Cloudflare Turnstile’ni tanlang va Turnstile Secret Key’ni Supabase ichiga kiriting. Secret Key frontendga yoki GitHub’ga kiritilmaydi. CAPTCHA’ni Supabase’da yoqishdan oldin Site Key frontend build’iga qo‘shilgan bo‘lishi kerak.
- Ikkinchi SQL migratsiya foydalanuvchi kesimida yangi buyurtma, yo‘l-yordam so‘rovi, sharh, shikoyat, e’lon va filial yaratish tezligini cheklaydi; katalog va kabinet o‘qishlari uchun indekslar qo‘shadi.
- Supabase Authentication → Rate Limits bo‘limida SMS kvotasi, OTP qayta yuborish oralig‘i va IP limitlarini SMS provayderining haqiqiy imkoniyatiga moslang. Standart SMS kvotasi 30/soat bo‘lishi mumkin; joriy loyiha sozlamasini tekshiring.
- Bu himoyalar autentifikatsiyalangan yozuvlar uchun ilova/baza darajasidagi nazoratdir. Ular Cloudflare DDoS/WAF yoki IP asosidagi edge limit o‘rnini bosmaydi.

## Ishlab chiqarish hostingi

GitHub Pages hozircha preview sifatida saqlanadi. Cloudflare Pages’da yangi production loyiha yaratilganda build buyrug‘i `npm run build`, output katalogi `dist` bo‘ladi. `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` va `VITE_TURNSTILE_SITE_KEY` production variables sifatida kiritiladi. Cloudflare Pages root-domain build uchun `GITHUB_PAGES` o‘rnatilmaydi; GitHub Pages workflow esa uni avtomatik o‘rnatadi. `public/_headers` va `public/_redirects` Cloudflare Pages deploy’i uchun tayyorlangan; GitHub Pages’da ular qo‘llanmaydi.

To‘liq tashqi sozlash bosqichlari: `SECURITY_RELEASE_CHECKLIST.md`.

## Hozirgi integratsiya chegaralari

Supabase URL va public anon key kiritilmaguncha hamda migration SQL bajarilmaguncha haqiqiy bazaga ulanmaydi. SMS OTP uchun Supabase Phone provider va SMS gateway sozlanishi kerak. Jonli GPS/routing, xarita yo‘nalishi va tashqi dispetcher integratsiyasi alohida xizmatlarni talab qiladi.

## Texnologiyalar

- React + Vite
- Leaflet / React Leaflet
- Supabase Auth, Postgres, RLS va Storage
- Vitest
- Lucide React

## Uchinchi tomon materiallari

`src/assets/scene-*.webp` kadrlari «Car Concept» 3D modelidan render qilingan: © 2024 Darmstadt Graphics Group GmbH, Eric Chadwick, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ranglar o‘zgartirilgan, logotiplar olib tashlangan. Sayt pastidagi mualliflik yozuvini o‘chirmang.
