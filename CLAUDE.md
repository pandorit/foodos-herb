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
- `הרב שלמה צבי שטרן (דברצינר רב)` — מסומן כ-`mehadrinAgency` על Zahler Junior Melatonin (id 675), לצד OU. שאר קטלוג Zahler בבדיקה (ראו `docs/project-state.md` / משימות פתוחות).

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
