# BARAKA — Termiz avtomobil xizmatlari platformasi

BARAKA — Termiz haydovchilari, AYOQSHlar, avtoservislar, avtoyuvish shoxobchalari va ehtiyot qismlar do‘konlarini birlashtiruvchi platforma.

## Ishga tushirish

Node.js 20 yoki undan yangi LTS versiyasi kerak.

\`\`\`bash
npm install
npm run dev
\`\`\`

Production build:

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Avtomatik testlar

\`\`\`bash
npm run test:run
npm run check
\`\`\`

GitHub Actions har bir push va pull requestda avtomatik testlarni ishga tushiradi. Testlar muvaffaqiyatsiz bo‘lsa, build/deploy muvaffaqiyatli hisoblanmaydi.

## Demo va haqiqiy backend

Supabase sozlanmagan bo‘lsa, ilova demo rejimda ishlaydi. Demo ma’lumotlar shu brauzerda saqlanadi; bu haqiqiy autentifikatsiya yoki server xavfsizligi emas.

Supabase ulash uchun:

1. Supabase’da loyiha yarating.
2. Project Settings → API bo‘limidan Project URL va public anon/publishable key oling.
3. .env.example faylidan .env.local yarating va quyidagilarni kiriting:

\`\`\`env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
\`\`\`

4. Supabase Dashboard → SQL Editor’da supabase/migrations/202612220001_baraka_initial_schema.sql faylining to‘liq SQL kodini bir marta bajaring.
5. Authentication → Providers bo‘limida Phone provider’ni yoqing va SMS provider’ni sozlang. SMS OTP autentifikatsiyasi SMS xizmatiga bog‘liq.
6. GitHub repozitoriyda Settings → Secrets and variables → Actions bo‘limida `VITE_SUPABASE_URL` nomli Repository variable yarating va `VITE_SUPABASE_ANON_KEY` nomli Repository secret yarating. Build hamda Pages workflow’lari bu qiymatlarni avtomatik oladi. Keyin ilova qayta build/deploy qilinadi. `.env.local` faylini repozitoriyga commit qilmang.
7. Birinchi administratorni Supabase SQL Editor’da imtiyozli SQL sessiyasidan tayinlang:

\`\`\`sql
update public.profiles
set role = 'admin'
where phone = '+998XXXXXXXXX';
\`\`\`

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

## Hozirgi integratsiya chegaralari

Supabase URL va public anon key kiritilmaguncha hamda migration SQL bajarilmaguncha haqiqiy bazaga ulanmaydi. SMS OTP uchun Supabase Phone provider va SMS gateway sozlanishi kerak. Jonli GPS/routing, xarita yo‘nalishi va tashqi dispetcher integratsiyasi alohida xizmatlarni talab qiladi.

## Texnologiyalar

- React + Vite
- Leaflet / React Leaflet
- Supabase Auth, Postgres, RLS va Storage
- Vitest
- Lucide React
