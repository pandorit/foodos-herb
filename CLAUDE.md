# CLAUDE.md

> תיעוד מלא של מצב הפרויקט, החלטות ארכיטקטוניות ומשימות פתוחות: `docs/project-state.md`

---

## CRITICAL — Domain Name

**הדומיין הנכון והיחיד של האתר: `online.foodos.co.il`**
**הנתיב המאושר על ידי iHerb: `online.foodos.co.il/kosher-iherb`**

- **לעולם אל תשתמש ב-`herb.foodos.co.il`** — זה לא הדומיין, ו-iHerb לא אישרו אותו.
- `herb.foodos.co.il` אינו קיים ואינו בשימוש.
- שם התיקייה הפנימית `/kosher-iherb/` הוא נתיב תוכן בלבד, לא שם הדומיין.
- iHerb אישרו במפורש: "Domain looks good to us" — על `online.foodos.co.il/kosher-iherb`.

---

## CRITICAL — המילה "HERB" אסורה בלוגו ובדומיין

**המילה "HERB" (או "herb") אסורה לחלוטין כחלק מהלוגו, שם המותג, או הדומיין הגלוי.**
שם המותג התקני היחיד הוא **"FOODOS Online"** (עם לוגו העיגול הטיל, קובץ `FOODOS_online2_LOGO.png`).

- אסור: לוגו/כותרת/תגית/aria-label/title-tag עם "FOODOS herb", "herb", או וריאציה דומה.
- `kosher-iherb` הוא שם תיקייה טכני פנימי בלבד ואסור שיופיע ללקוח כשם מותג.

**איפה כן מותר שהמילה "herb"/"iHerb" תופיע:**
- בנתיב ה-URL עצמו: `online.foodos.co.il/kosher-iherb` (אושר על ידי iHerb, זה לא שם המותג אלא נתיב טכני).
- בדף "אודות" (`about.html`), כשמדברים על הקשר לחברת iHerb האמיתית.
- בטקסט תיאורי בעמוד הבית שמסביר את אופי האתר ומניין מגיעים המוצרים (כלומר, אזכור לגיטימי של "iHerb" כחברה/ספק, לא כחלק מהמותג של פודוס עצמו).

נתגלה ותוקן באוקטובר 2026: קבצי `index.html`, `404.html`, `product.html`, `terms.html`, `privacy.html`, `accessibility.html` ו-`about.html` כולם הכילו שרידי לוגו ישנים עם המילה "herb" חשופה (בתג `<title>`, בתווית הלוגו בניווט, ובפירורי לחם). כל אלה הוחלפו בלוגו האמיתי (`<img class="logo-img">`).

---

## Approved Kosher Certifications

**Most Reliable:** OU, OK, KOF-K, Star-K, COR

**Reliable:** CRC, JSOR, MK, Kehilla Kosher, EarthKosher, KVH, MR, KSA, Kosher Scroll K, Kosher Check, KCK, RCC (Rabbinical Council of California, cRc Recommended), Star D (dairy mark of Star-K, same Rabbi Moshe Heinemann, cRc Recommended), KA (Kosher Authority of Australia and NZ, cRc Recommended), Badatz Stern / Rabbi Shlomo Zvi Stern (Debrecener Rav), cRc Recommended, מופיע לרוב כהשגחה משותפת לצד OU, עם לוגו "D" מעוצב המקיף כתב עברי, KLBD (London Beis Din, cRc Recommended), AKC (Atlanta Kashruth Commission, רשום ב-cRc תחת השם הרשמי "Vaad Hakashrus of Atlanta", cRc Recommended)

**OU Variants:** OU-D (dairy — must display "חלבי" badge), OU-P (Passover), OU-M (meat)
Note: All OU variants are approved. OU-D products must be visually flagged as dairy in all card displays.

Policy: certifications rated "Recommended" by cRc ASKcRc are approved. See `docs/project-state.md` for details.

**IMPORTANT:** Do NOT include any product without one of these certifications.

---

## Mehadrin / בד"ץ (שכבת הכשר נוספת, לא תחליף ל-cert)

מוצר יכול לשאת **בנוסף** לכשרות הרגילה שלו (`cert`, למשל OU) גם הכשר מהדרין נוסף מבד"ץ ספציפי. זה מסומן בשדה חדש `mehadrinAgency` (string, שם הגוף המדויק), ולא משנה את `cert`.

**גופי מהדרין מוכרים עד כה (מהקטלוג בפועל):**
- `בד"ץ העדה החרדית` — מותג Maxi Health כמעט כולו (למעלה מ-20 מוצרים, ids 543, 561, 566, 580, 840, 841, 912-913, 915-919, 922-925, 927-929, 931-938). חריגים ללא החותמת למרות שהם מוצרי Maxi Health רגילים: קו הגומי "MaxiYum" (ids 544, 926), Maxi Collagen H.A. (id 534), אבקת קולגן דגים (ids 920-921), אומגה 3 נוזלי Fruity Burst (id 930), KiddieMax Liquid B-Complex (id 914). כל מוצר נבדק ויזואלית בנפרד, אין להניח לפי שם המותג בלבד.
- `הרב וייסמנדל (ניטרא מונסי)` — קהילת "תורת חסד", מוכר ומאושר ע"י הרבנות הראשית לישראל לייבוא מזון. כל קטלוג VitaWorks Kids (12 מוצרים: id 676 + ids 939-949) נושא חותמת זו לצד OU. מוסבר גם בעמוד `certs.html` (סעיף "מה זה מהדרין").
- `הרב שלמה צבי שטרן (דברצינר רב)` — 4 מוצרי Zahler מאומתים ויזואלית נכון ל-2026-12-15: Junior Melatonin (id 675), Chapter Six 10-in-1 Mushroom Complex Gummies (id 668), Super Colostrum (id 552, OU-D), ChildCalm Children's Relaxation Support Formula (id 960, נוסף 2026-12-15 אחרי שהמשתמשת מצאה אותו בעצמה באתר iHerb - התווית מראה טקסט מודפס מלא וברור "UNDER THE STRICT SUPERVISION OF RABBI SHLOMO STERN AND THE ORTHODOX UNION"). הדפוס שהתגלה: החותמת מופיעה רק בתמונות גלריה "זווית 3/4" ספציפיות (לא בתמונת החזית הרגילה ולא בתמונת טבלת התזונה הצידית) - מוצר עם רק 2 תמונות זמינות באתר iHerb כמעט תמיד לא יראה את שורת ההשגחה בכלל, גם אם היא קיימת בפועל על האריזה הפיזית.
  בבדיקה חוזרת ב-2026-12-15 נבדקו ויזואלית (כל התמונות הזמינות לכל מוצר) 16 מוצרי Zahler נוספים מתוך קטלוג iHerb המלא (120 מוצרים, עמוד 1 מתוך 3 ב-https://il.iherb.com/c/zahler): Ashwagandha 600 (id 536), Methylfolate (id 539), Vitamin D3 Advanced 5000IU (id 546), B-Complex (id 548), Omega 3 Platinum (id 560), TeenFocus (id 579), Junior D3&K2 Peach Apricot, HeightFactor, Junior Multi 90ct, Chapter One Magnesium Gummies Apple, Chapter One Sleep Melatonin Gummies, Chapter Six Magnesium Gummies Raspberry, Junior D3 Orange, Chapter One Iron Gummies Grape, Chapter One Vitamin D3&K2 Gummies - באף אחד מהם **לא נמצאה** חותמת שטרן בתמונות הזמינות (כולן בעלות 2-9 תמונות בלבד, ללא זווית 3/4 מגלה). זו עדיין תוצאה לא חד-משמעית (inconclusive) ולא "אומת שאין", בגלל מגבלת הצילום - אם יתגלו תמונות טובות יותר (זווית אחרת, רכישה פיזית) כדאי לבדוק שוב. שדה ה-`cert2`/`certNote` שמופיע על חלק מהמוצרים הללו בקובץ ה-override מזכיר את הרב שטרן, אבל ככל הנראה הגיע מהצהרת השיווק הכללית של Zahler ("כל הקטלוג תחת השגחת הרב שטרן") ולא מאימות תמונה פר-מוצר - **אל תסתמך על cert2/certNote כראיה**, רק על `mehadrinAgency` המאומת ויזואלית.
  סריקה מלאה (עמוד-אחר-עמוד) של קטלוג Zahler המלא באתר iHerb עדיין לא הושלמה - רק חלק מעמוד 1 מתוך 3 נסרק. המשתמשת דיווחה שהיא מוצאת בעצמה עוד מוצרים עם החותמת תוך גלישה ישירה באתר (מעבר ל-ChildCalm); אם רוצים להרחיב את מותג Zahler, זו משימה פתוחה שדורשת המשך סריקה של עמודים 2-3.

כללים:
- **לעולם אל תסמן `mehadrinAgency` בלי ראיה מפורשת** (חותמת/שם גוף מפורש על האריזה או בשדה "Certifications" של iHerb) — בדיוק כמו `cert` הרגיל, אין להסתמך על המילה "Kosher" הגנרית.
- מוצר עם `mehadrinAgency` **חייב** גם `cert` תקין (OU/OK/וכו') כרגיל - זו שכבה נוספת, לא תחליף.
- תצוגה: תג סגול "⭐ מהדרין" על כרטיסי מוצר (class `mehadrin-badge`, מופיע לצד ה-`dairy-badge` הכתום), ובעמוד מוצר בשורת "הכשר נוסף" בסיידבר (ליד שורת "סיווג" החלבי).
- פילטר: ב-category.html, בחירת "⭐ מהדרין (בד"ץ)" בתפריט הכשרות חושפת תת-תפריט "סוג מהדרין" לבחירת הגוף הספציפי.
- כשמוצאים מוצר חדש עם הכשר מהדרין, ודאו קודם אם הגוף כבר ברשימה למעלה; אם זה גוף חדש (למשל בד"ץ בית יוסף, חוג חת"ם סופר), הוסיפו אותו לרשימה כאן בפעם שמוסיפים.

---

## Writing Style

**אסור להשתמש במקף ארוך (em dash): —**
במקומו להשתמש בפסיק, נקודה, או פסיק-נקודה בהתאם להקשר.

---

## Product Card UX Rules

**תמונת מוצר חייבת להיות קליקבילית ולנווט לדף המוצר.**

בכל כרטיס מוצר (homepage, category.html, וכל דף עתידי), ה-`card-img-wrap` חייב לכלול:
- `style="cursor:pointer"`
- `onclick="window.location.href='product.html?id=${p.id}'"` (נתיב יחסי לפי המיקום)

רכיבים פנימיים ב-`card-img-wrap` שאינם חלק מניווט המוצר (כמו כפתור לב וחותמת כשרות) חייבים לכלול `onclick="event.stopPropagation()"` כדי שלא יפעילו את הניווט.

---

## Model

model: claude-sonnet-4-5-20251001
