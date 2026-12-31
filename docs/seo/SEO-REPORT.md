# هنيدي أوتو: تقرير SEO وربط الدومين (2026-12-31)

## الحالة باختصار

| البند | الحالة |
|---|---|
| Commits | `2d2db25` (SEO + الكلمات)، `a07f843` (og:url يظهر بس لما الدومين يتحدد)، والـ commit الأخير بتاع تحديث التقرير والكلمات |
| Typecheck / Lint / Build | ✅ نجحوا (`tsc --noEmit`، `eslint`، `next build`: 16 صفحة) |
| Vercel Production | ✅ اتعمل deploy واتأكدت منه live على henedy-auto.vercel.app (فيه `@graph`، ومفيش قسم تقييمات، وTwitter بتاع /cars صح) |
| اختبار المتصفح (Chrome headless) | ✅ 9 صفحات × Desktop وMobile: مفيش console errors، ولا requests فاشلة، ولا scroll أفقي، والصور كلها ليها alt. الفيديوهات بتشتغل (currentTime بيتقدم). الفورم بيطلع خطأ لو فاضي، ولما يتملى بيبني رسالة واتساب صح (الإرسال نفسه متجربش). الصفحات المجهولة بترجع 404 + noindex |
| Core Web Vitals (lab) | LCP من 0.3 لـ 1.8 ثانية، وCLS من 0 لـ 0.01، على Desktop وMobile (4G بطيء + CPU ×4). دي أرقام lab مش بيانات مستخدمين حقيقيين |
| DNS / SSL | ✅ اتعمل (2027-01-01): `https://heneidyauto.com` شغال على Vercel، و`www` وhttp بيعملوا 308 للدومين الأساسي |
| Search Console: التحقق + Sitemap | ✅ اتعمل (2027-01-01): Domain property متأكد منها، والـ sitemap اتبعت، والـ 8 صفحات نجحوا في Live test (اتطلبت أرشفتهم، ومش معناه إنهم اتأرشفوا) |
| أدوات SEO | GSC MCP: متركّب بس **مش متوصّل** (ملف `client_secrets.json` ناقص). OpenSEO: **محتاج OAuth** (من `/mcp`). SEO GEO Optimizer: ✅ اشتغل (كل البوتات allow، ومفيش أخطاء schema؛ نتايج author/date متنفعش لمعرض عربيات ومش هنخترع تواريخ) |

## 1. اللي اتنفذ في الكود

| البند | الحالة |
|---|---|
| Canonical, og:url, sitemap, robots, JSON-LD | بتتبني من `NEXT_PUBLIC_SITE_URL`. اتجربت محليًا بـ `https://heneidyauto.com` وطلعت صح في كل الصفحات |
| Structured data | `AutoDealer` + `WebSite` مربوطين بـ `@id`، وفيهم العنوان بالشارع وإحداثيات الخريطة وفيسبوك وإنستجرام وكل أشكال كتابة اسم البراند. `BreadcrumbList` في /cars وصفحات العربيات |
| حاجات متعمدة مش موجودة في الـ schema | مواعيد العمل (ميعاد الفتح مش مؤكد)، التقييمات، الأسعار، العروض، التوافر. `VideoObject` اتضاف بعد كده (2027-01-01) بتاريخ نشر الملف على الموقع ووصف بيقول إن الفيديو معمول من صور حقيقية |
| /cars | كانت بتاخد عنوان ووصف Twitter بتوع الرئيسية، ومكانش ليها صورة OG. اتصلحوا |
| الوصف الرئيسي | اتشالت «فيديوهات حقيقية» (الفيديوهات معمولة من صور حقيقية)، واتضاف «جديدة ومستعملة» و«طريق شينزو آبي» |
| التقييمات | القسم كله مستخبي لحد ما تتحط تقييمات حقيقية في `src/data/reviews.ts`. كروت «نموذج» اتشالت |
| Image sitemap | 44 صورة حقيقية للعربيات في `sitemap.xml` |
| فيسبوك | اتأكدت إن `profile.php?id=100086495135816` بيحوّل على `facebook.com/heneidyauto`، فهي نفس الصفحة |
| الحاجات اللي كانت سليمة ومتغيرتش | H1 واحد في كل صفحة، alt لكل الصور، كل إجابات الأسئلة الشائعة موجودة في الـ HTML (9 tabpanels)، favicon وicon وapple-icon بشعار MH |
| meta keywords | متوسعتش. الـ 200 كلمة في `KEYWORD-STRATEGY.csv` بس |

## 2. سجل DNS الأصلي (قبل أي تعديل)

النيم سيرفرز في الريجستري: `algin.ns.cloudflare.com` و`julissa.ns.cloudflare.com` (اتغيرت 2026-12-31 20:14 UTC). القراءة من سيرفر Cloudflare الأساسي (authoritative):

| الاسم | النوع | القيمة الظاهرة | ملاحظة |
|---|---|---|---|
| `heneidyauto.com` | A (Proxied) | IP بتاع Cloudflare | بيعرض صفحة Hostinger «Parked Domain» وعليها noindex |
| `www` | A/AAAA (Proxied) | IP بتاع Cloudflare | نفس صفحة الركن |
| `heneidyauto.com` | MX | `0 .` (Null MX) | يعني مفيش إيميل |
| `heneidyauto.com` | TXT | `v=spf1 -all` | حماية من انتحال الإيميل، **تفضل زي ما هي** |
| `_dmarc` | TXT | `v=DMARC1; p=reject` | **تفضل زي ما هي** |

من برا مقدرش أشوف كل الريكوردز. قبل أي تعديل اعمل Export من Cloudflare: DNS ← Records ← Import and Export ← Export، واحفظ الملف.

## 3. ربط الدومين (محتاج تسجيل دخول منك)

**Vercel:** المشروع `henedy-auto` ← Settings ← Domains
1. Add ← `heneidyauto.com`، وخليه هو الـ Primary.
2. Add ← `www.heneidyauto.com` ← اختار **Redirect to heneidyauto.com** (308).
3. انسخ القيم اللي Vercel هيعرضها بالظبط (A للـ apex وCNAME للـ www).
4. **لسه متحطش** `NEXT_PUBLIC_SITE_URL`. لو اتحط قبل ما الدومين يشتغل، الـ canonical هيشاور على صفحة الركن اللي عليها noindex.

**Cloudflare:** heneidyauto.com ← DNS ← Records
1. ريكورد `@` من نوع A: عدّل القيمة للي Vercel اداها، وخلي Proxy status = **DNS only** (السحابة رمادي).
2. لو فيه AAAA على `@` أو `www`: **امسحه**. Vercel مش بيستخدم IPv6، ولو فضل جزء من الزوار هيروح لصفحة الركن.
3. `www`: امسح الـ A/AAAA وحط CNAME بالقيمة اللي Vercel اداها، وبرضه **DNS only**.
4. متلمسش MX وSPF وDMARC ولا أي TXT تاني.
5. SSL/TLS: مع DNS only مش مهم الإعداد. لو شغّلت Proxy بعدين لازم يبقى **Full (strict)**، وإلا هيحصل redirect loop.

**الترتيب الإلزامي بعد DNS:**
1. أتحقق إن `https://heneidyauto.com` بيعرض موقع Vercel (من أكتر من resolver، لأن فيه كاش قديم لسه بيرجّع نيم سيرفرز Hostinger)، وإن SSL شغال، وإن `www` بيعمل 308 للدومين الأساسي من غير loop.
2. بعد كده بس: Vercel ← Settings ← Environment Variables ← `NEXT_PUBLIC_SITE_URL` = `https://heneidyauto.com` (Production) ← Redeploy.
3. أتحقق إن الـ canonical وog:url والـ sitemap وrobots طالعين على الدومين الجديد live، وبعدها نبدأ في Search Console.

## 4. Google Search Console (بعد ما الموقع يشتغل على الدومين)

1. Add property ← **Domain** ← `heneidyauto.com` ← انسخ الـ TXT `google-site-verification=...`.
2. Cloudflare ← DNS ← Add record ← TXT، Name `@`، والقيمة هي اللي نسختها ← Save ← Verify (ممكن ياخد دقايق).
3. Sitemaps ← `https://heneidyauto.com/sitemap.xml` ← Submit.
4. URL Inspection ← `https://heneidyauto.com/` ← Test live URL ← Request indexing. وكرر ده لـ `/cars` ولصفحات العربيات الست.
5. طلب الأرشفة معناه إنك طلبت بس، مش إن الصفحة اتأرشفت. راجع Pages وHTTPS وEnhancements بعد 3 لـ 14 يوم.

## 5. Local SEO وخطة النمو

1. **Google Business Profile:** لازم يكون Business Profile حقيقي ومتأكد منه بنفس الاسم «هنيدي أوتو» ونفس الرقم 01016364393 والعنوان «طريق شينزو آبي، مدينة نصر» ونفس الـ pin. التصنيف Car dealer، وUsed car dealer كتصنيف إضافي. أما Toyota dealer فيتحط **بس لو المعرض معتمد رسميًا من تويوتا**. حط رابط الموقع، وصور حقيقية للواجهة والعربيات، وساعات العمل بعد ما تتأكد من ميعاد الفتح.
2. **فيسبوك وإنستجرام:** حط `https://heneidyauto.com` في الـ Website وفي البايو، وفي كل بوست عربية حط رابط صفحتها (مثلًا `heneidyauto.com/cars/land-cruiser`).
3. **الفيديوهات:** الفيديوهات الحقيقية للعربيات تتنشر على فيسبوك وإنستجرام ويوتيوب Shorts، وفي الوصف اسم العربية ومدينة نصر ورابط صفحتها. ولما الفيديوهات الأصلية توصل نبدّلها في الموقع ونحدّث `uploadDate` و`durationSec` في `src/data/videos.ts`.
4. **البراند:** «هنيدي» لوحدها بيطلع فيها الفنان محمد هنيدي، فاكتب دايمًا «هنيدي أوتو | Heneidy Auto» بالشكلين. وكلمة «هنيدي اوتو» لسه ملهاش اقتراحات في جوجل، يعني البراند لسه بيبني حضوره، وتكرار نفس الاسم في كل حتة هو أهم حاجة.
5. **التقييمات:** اطلب تقييم على Google Maps من كل عميل اشترى، من غير مقابل ومن غير ما تكتب التقييم بداله. ولما يبقى فيه تقييمات بإذن أصحابها تتحط في `reviews.ts` والقسم هيظهر لوحده.
6. **المتابعة في GSC كل أسبوع:** Impressions، Clicks، CTR، Queries، Average position، وفلتر على الكلمات اللي فيها «هنيدي» و«مدينة نصر». ممنوع backlinks مدفوعة أو spam أو تقييمات مزيفة.

## 6. محتاج منك

- تسجيل الدخول على Vercel وCloudflare وSearch Console (الخطوات في 3 و4).
- ميعاد الفتح عشان تتحط ساعات العمل في الـ schema وGBP.
- حالة كل عربية (زيرو/مستعمل)، وسنة الموديل، والعداد، والسعر، لو حابب يظهروا. الكلمات اللي عليها ⚠ في ملف الكلمات مستنية التأكيد ده.
- التقسيط، واستبدال العربية القديمة، وجلب عربية مش موجودة، والفحص قبل البيع: كلهم `null` ومش متكتبين لحد ما تأكدهم.
- هل المعرض وكيل معتمد ولا معرض مستقل؟
- رابط TikTok لو موجود.
