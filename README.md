# هنيدي أوتو — Landing Page

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 · Embla Carousel · Lucide.
صفحة واحدة RTL عربي بهوية MH (الأسود والذهبي من دليل الهوية)، Dark افتراضيًا ومعاه Light mode.

## التشغيل

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npx tsc --noEmit
```

## كل البيانات في مكان واحد

| الملف | فيه إيه |
|---|---|
| `src/config/site.ts` | الاسم، التليفون، واتساب، فيسبوك، إنستجرام، العنوان، رابط الخريطة وإحداثيات الـ pin |
| `src/data/cars.ts` | السيارات وصورها (الترتيب = ترتيب العرض) |
| `src/data/videos.ts` | فيديوهات قسم «شوفها بنفسك» |
| `.env` → `NEXT_PUBLIC_SITE_URL` | الدومين: لازم يتحط علشان canonical وsitemap.xml وروابط OG تبقى صح |

القيم اللي لسه مش متأكدين منها متسابة `null` ومش بتظهر على الموقع:
- `social.instagram`: أيقونة إنستجرام مستخبية لحد ما يتحط الرابط.
- `address.street`: اسم الشارع.

الخريطة: `mapsUrl` هو لينك المشاركة من Google Maps (زرار «افتح الخريطة» وبيتحط كـ `hasMap` في الـ schema)، و`mapPin` إحداثيات نفس الـ pin، ومنها بتتعمل الخريطة المدمجة وزرار «الاتجاهات». لو `mapPin` بقى `null` الخريطة بتختفي ويرجع مكانها صورة شعار MH وزرار «اطلب لوكيشن المعرض» على واتساب.

## تبديل الفيديوهات بالحقيقية

الفيديوهات الموجودة دلوقتي معمولة من صور المعرض الحقيقية (حركة بطيئة وتداخل بين الصور)، لحد ما الفيديوهات الأصلية توصل.

1. حط الفيديو MP4 في `public/media/videos/` وصورة أول فريم (WebP) في `public/media/posters/` **باسم ملف جديد** (المتصفح بيعمل cache لملفات `/media`، فاستبدال ملف بنفس الاسم ممكن يفضل يظهر القديم لحد 30 يوم، وصور `/_next/image` لحد 31 يوم).
2. عدّل `src/data/videos.ts`. للفيديو الطولي من الموبايل خلي `aspect: 9 / 16`.
3. نسخة ويب مضغوطة من فيديو أصلي (الأصل مبيتعدلش):
   ```bash
   ffmpeg -i original.mp4 -vf "scale=-2:1280" -c:v libx264 -crf 26 -preset slow -an -movflags +faststart public/media/videos/car.mp4
   ffmpeg -ss 0.5 -i original.mp4 -frames:v 1 -vf scale=720:-2 public/media/posters/car.webp
   ```

فيديو وصور الـ Hero وصور الواجهة واللوجو مساراتها كلها في `media` جوه `src/config/site.ts`: نسخة عرضية 16:9 للشاشات العريضة ونسخة طولية 4:5 للموبايل، ولكل واحدة poster. الفيديو بيتحمّل بعد ما الصفحة تظهر، ومش بيشتغل مع reduced-motion أو Data Saver.

## صفحات العربيات

- كل عربية ليها صفحة بلينك ثابت: `/cars/<slug>`، زي `/cars/land-cruiser`. ينفع تحطه في الإعلانات والبوستات.
- `/cars` فيها كل العربيات. العربيات اللي `status: "unavailable"` بتظهر تحت عنوان «عربيات غير متوفرة حاليًا» في الرئيسية و`/cars`. `available` = «متاحة للمعاينة» وبتيجي الأول، و`unknown` = «اسأل عن التوافر». الـ C180 حاليًا `unavailable` كمثال لحد ما تتأكد القايمة.
- البيانات في `src/data/cars.ts`. النصوص (الوصف، زرار واتساب، الرسالة) من ملف المحتوى المعتمد `Heneidy-Website-Content/ar-EG.json`.
  - `status`: `"unknown"` (اسأل عن التوافر) لحد ما المبيعات تأكد. `"available"` بس بتأكيد المبيعات. `"sold"` لما تتباع.
  - `specs`: سنة الموديل، الفئة، العداد، المحرك، الفتيس، الدفع، السعر. أي خانة فاضية مش بتظهر، ومتحطش صفر أبدًا.
- صورة المشاركة لكل عربية: `public/media/cars/<slug>/og.jpg` (1200×630).
- قسم آراء العملاء اتشال من الموقع (2027-01-01) لأنه مش متوصل بفيسبوك. لو حبيت ترجعه بتقييمات حقيقية، الكود في الـ git history (`src/components/sections/Reviews.tsx`).
- إجابات لسه جاية من صاحب المعرض في `site.pending` (سنة البداية، الاستبدال، العربيات بالطلب، الفحص). طول ما هي `null` مش بتتذكر في الموقع.

## SEO

- الـ title والـ description والـ keywords في `src/app/layout.tsx` (عربي وإنجليزي: هنيدي أوتو، أبو هنيدي أوتو، Heneidy Auto، معرض سيارات/عربيات مدينة نصر).
- الأسئلة الشائعة في `src/data/faq.ts`، وهي نفس اللي بتظهر في الموقع وفي نسخة الـ Markdown. الإجابات فيها حقايق مؤكدة بس (المكان، الاسم، التليفون، المعاينة). متضيفش أسعار أو مواعيد أو حالة توفر غير لما تتأكد.
- الـ JSON-LD: `AutoDealer` و`WebSite` في `src/app/layout.tsx`، و`BreadcrumbList` و`VideoObject` في صفحات العربيات. الـ schema بتاع العربية (`Car` + `Offer`) بيظهر لوحده أول ما `specs.priceEgp` و`specs.condition` يتحطوا في `src/data/cars.ts`.
- لو ضفت فيديو جديد في `src/data/videos.ts`، حط `uploadDate` (يوم ما اتنشر على الموقع) و`durationSec`.

## للـ AI agents

كل اللي تحت ده بيتبني من نفس بيانات `src/config` و`src/data`، يعني مش محتاج تعدّل فيه حاجة بإيدك:

| الرابط | فيه إيه |
|---|---|
| `/llms.txt` | دليل مختصر للموقع ([llmstxt.org](https://llmstxt.org)) |
| أي صفحة مع `Accept: text/markdown`، أو `/index.md` و`/cars.md` و`/cars/<slug>.md` | نسخة Markdown من الصفحة (`noindex`، ومعاها canonical للصفحة الأصلية) |
| `/.well-known/search?q=...` | بحث في الموقع، والنتيجة Markdown |
| `/.well-known/agent-skills/index.json` | Agent Skill بيشرح إزاي الـ agent يدوّر على عربية ويوصّل العميل للمعرض على واتساب |
| `/.well-known/ard.json` و`/.well-known/ai-catalog.json` و`/.well-known/api-catalog` | ARD v0.91 وAI Catalog وRFC 9727 (نفس القايمة: الـ skill وسيرفر الـ MCP) |
| `/mcp` و`/mcp/server-card` | سيرفر MCP (Streamable HTTP)، stateless وقراءة بس: `search_site` و`list_cars` و`get_page`. الكود في `src/lib/mcp.ts` |
| `src/components/AgentTools.tsx` | أدوات WebMCP، كلها قراءة بس، وبتشتغل بس في المتصفحات اللي بتدعم الـ API |
| `src/app/robots.txt/route.ts` | `Content-Signal: search=yes, ai-input=yes, ai-train=no` |

## الاختبارات

```bash
npm run typecheck && npm run lint
NEXT_PUBLIC_SITE_URL=https://heneidyauto.com npm run build && npx next start -p 3000
BASE_URL=http://localhost:3000 npm test           # أو BASE_URL=https://heneidyauto.com npm test
```

## الثيم (Dark / Light)

- الزرار في الـ Navbar بيبدّل `data-theme` على `<html>` وبيحفظ الاختيار في `localStorage`. أول زيارة Dark.
- الألوان كلها CSS variables في `src/app/globals.css`: `ink` الخلفية، و`paper` الكلام، و`accent` الدهبي اللي بيتكتب بيه كلام (برونزي في الـ Light علشان يتقري)، و`on-gold` الكلام اللي فوق الدهبي.
- أي جزء فوق صورة أو فيديو بياخد `theme-dark` علشان يفضل داكن في الوضعين: الـ Hero، والـ Navbar وهو شفاف، وكروت الفيديو، وصور المعرض، والـ lightbox، ومودال الفيديو.
- اللوجو ليه نسختين من دليل الهوية: `mh-mark.png` للخلفيات الداكنة، و`mh-mark-light.png` للفاتحة.

## سكريبتات الميديا

`scripts/prepare_media.py` بيحوّل الصور الأصلية لـ WebP، ويستخرج شعار MH من ملف الهوية PDF، ويعمل الـ favicon. `scripts/build_reels.py` بيعمل الريلز المؤقتة بـ FFmpeg. الاتنين بيقروا الملفات الأصلية بس ومش بيعدلوها.
