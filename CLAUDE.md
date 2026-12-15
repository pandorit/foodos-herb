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
- `הרב שלמה צבי שטרן (דברצינר רב)` — **תיקון שיטה קריטי מ-2026-12-15:** החותמת כן מופיעה בתמונה רגילה בגלריית iHerb של רוב מוצרי Zahler, אבל **רק בתמונות של תצוגת הסיבוב 360°** (כפתור "View 360° rotation" בגלריה), שהן סט נפרד של כ-8 תמונות רצופות (לדוגמה zah08230 שימוש בתמונות 36-43) שלא תמיד מופיעות בסריקת התמונות הרגילות שנעשתה בעבר (ניווט ישיר ל-URL של מספרי תמונה שנראו "סבירים"). המשתמשת גילתה בעצמה שיטה פשוטה: לפתוח את כפתור ה-360° בדף המוצר ב-iHerb ולסובב, והחותמת מופיעה כמעט תמיד באחד הפריימים. **המסקנה: הסריקה הקודמת (עמודים 1-3, 120 מוצרים, מסומנת למטה כ"הושלמה") הייתה לא אמינה ומוטה לכיוון "לא נמצא" - הרבה מוצרים שסומנו כ"לא נמצא" כנראה כן נושאים את החותמת, היא פשוט לא נבדקה בתצוגת 360°.**
  מוצרים מאומתים ויזואלית נכון ל-2026-12-15 (כולם עם טקסט מודפס מלא וברור "UNDER THE STRICT SUPERVISION OF RABBI SHLOMO STERN AND THE ORTHODOX UNION", רובם דרך תצוגת 360°): Junior Melatonin (id 675), Chapter Six 10-in-1 Mushroom Complex Gummies (id 668), Super Colostrum (id 552, OU-D), ChildCalm (id 960), Multivitamin Energy (id 667, OU-D), Ashwagandha 600 (id 536, OU-D), Methylfolate (id 539, OU-D), Omega 3 Platinum 90 Softgels (id 560, OU-D), TeenFocus (id 579, OU-D), B-Complex 60 Timed Release (id 548, OU-D), Vitamin D3 Advanced 5000IU (id 546, פשוט OU בלי D). שימי לב: חלק נושאים OU-D (יש "D" קטן ליד ה-OU על האריזה, למרות שהטקסט אומר "PAREVE" - זה OU-D לפי ציוד משותף, יש לסמן dairy:true ו-cert:"OU-D" בהתאם למדיניות האתר), וחלק OU רגיל - בודקים כל מוצר לפי מה שבאמת מופיע בתמונה, לא מניחים באופן גורף.
  מוצרים נוספים עם החותמת שהמשתמשת מצאה (מאומתים ויזואלית, אך **עדיין לא קיימים בקטלוג שלנו** - ParaGuard 4 fl oz, Iron Complex 100 Capsules, Junior D3&K2 Peach Apricot 90 Chewable Tablets, Vitamin D3 & K2 נוזלי 1 fl oz/30ml, HeightFactor 120 Capsules, Bioactive B-Complex 120 Time Release Tablets) - אם מתווספים בעתיד, לסמן מיד mehadrinAgency.
  **לשיטת עבודה מעכשיו:** כשבודקים מוצר Zahler לחותמת שטרן, חובה לבדוק את תצוגת ה-360° (לא רק תמונות הגלריה הרגילות/ישירות) לפני שקובעים "לא נמצא". בדיקה שלא כללה 360° אינה אומרת שהחותמת לא קיימת, רק שלא נבדקה כראוי.
- `בד"ץ שיכון סקווירא (ניו סקוור, New Square Beth Din of Kashrus / NSK)` — סטטוס הגוף אושר ב-2026-12-15 על ידי המשתמשת מול רב שהתייעצה איתו: נחשב מהדרין בקרב חרדים בארה"ב. הגוף מופיע ברשימת cRc. יש שתי חותמות מוכרות: לוגו אובלי "NSK New Square Kashrus" ולוגו מעוין עם טקסט עברי "בהשגחת בית דין לענייני כשרות סקווירא" (ראו קובץ ייחוס `Reliable Kosher Marks/New Square Beth Din of Kashrus -NSK.jpg`).
  **2026-12-15: אומת ויזואלית על כל מוצרי Health Garden הרלוונטיים בקטלוג**, כולם עם `mehadrinAgency` מסומן: קטשופ ללא סוכר (id 394), אלולוז 14oz (id 882), סוכר תמרים אורגני 16oz (id 659), סטיביה עם אריתריטול 12oz (id 656), ממתיק וניל טבעי 12oz (id 658), Monk Fruit עם אריתריטול קלאסי (id 226), Monk Fruit 40 שקיקים (id 301), Pure Raw Monk Fruit (id 471), קסיליטול Plant Based (id 654), Monk Fruit עם אלולוז (id 655), Monk Fruit עם אריתריטול גולדן (id 657). וכן 12 מוצרים חדשים שנוספו לקטלוג באותה סבב בדיקות: סטיביה 100 שקיקים (id 970), דבש קסיליטול ללא סוכר 14oz (id 971), אבקת קסיליטול לקינוחים 14oz (id 972), סטיביה עם אלולוז 16oz (id 973), סירופ תמרים טבעי 16oz (id 974), Pure Raw Stevia 4oz (id 975), All-Natural Erythritol 1lb (id 976), Chocolate Chips Sugar-Free (id 977), Allulose 40oz (id 978), Birch Xylitol 50 Packets (id 979), Monk Fruit With Erythritol Cubes (id 980), Pure Allulose liquid 11.5oz (id 981), Sugarless Plant-Based blend 16oz (id 982). לכל אחד מהם יש `certPhotos` עם קישור לתמונת החותמת המדויקת מ-iHerb.
  **אין עוד מועמדים ידועים שלא אומתו** מהרשימה המקורית של 11 מועמדי Health Garden; כל הקטלוג הקיים תחת מותג זה עבר בדיקה. מוצר Health Garden חדש שעולה בעתיד (לא ברשימה הזו) דורש אימות עצמאי לפני סימון mehadrinAgency.
  **תגיות דיאטה (קטו/פליאו/ללא גלוטן):** באותו סבב, נוספו תגיות `tags` מבוססות-ראיה (חותמת מפורשת שנראתה בתמונה בפועל, לא ניחוש) למוצרים הבאים: 882, 471 (קטו), 970, 975 (קטו), 971, 972, 973, 976 (ללא גלוטן), 977 (קטו+ללא גלוטן), 979 (פליאו+קטו), 980 (קטו), 981 (קטו+טבעוני), 982 (ללא גלוטן). לא כל מוצרי Health Garden נבדקו לתגיות אלו, רק אלה שעברו בדיקת NSK בסבב הזה; יתר המוצרים עשויים לשאת את אותן תגיות בפועל אך טרם אומתו.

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
