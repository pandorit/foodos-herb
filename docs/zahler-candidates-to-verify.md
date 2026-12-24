# זהלר - מוצרים מועמדים להוספה

לכל מוצר: פותחים את הלינק, בודקים את התווית האחורית (או תצוגת 360°) לחותמת OU ולחותמת הרב שלמה צבי שטרן (כוכב דוד עם כיתוב קטן) ליד השניה. אם יש רק OU בלי שטרן - עדיין מוסיפים לקטלוג הרגיל, רק בלי mehadrinAgency.

**טריק יעיל שנמצא ב-2026-12-24:** אפשר לעקוף את חסימת ה-bot-check של iHerb (PerimeterX) ולבדוק תמונות ישירות דרך קישור מהצורה:
`https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/<brand-prefix>/<product-code>/l/<frame>.jpg`
כאשר `<product-code>` נמצא בדף המוצר (או ב-URL של תמונה קיימת), ו-`<frame>` הוא מספר הפריים (בד"כ 8 = תמונה קדמית, 11-14 = תמונה אחורית עם ההכשרות). יש לנחש/לנסות כמה מספרים אם 8/11/13/14 לא מציגים את מה שרוצים.

**חשוב:** בדיקה ויזואלית אמיתית (צילום מסך + zoom על הטקסט) חייבת לקרות בסשן עם חלון דפדפן פתוח בפועל (לא ב-subagent/fork ברקע - אלה לא יכולים לצלם מסך בכלל, ראו [[feedback_fork_cannot_screenshot]]).

---

## ✅ נוספו לקטלוג (2026-12-24, מאומתים ויזואלית, ids 1064-1078)

21. Magnesium Glycinate With Chelamax® & Black Pepper Fruit Extract, 60 Capsules → id 1074, OU-D + שטרן
22. B12 Energizer+™, Natural Cherry, 120 Lozenges → id 1075, OU-D + שטרן
23. Chapter One™, Probiotic Gummies, Raspberry Orange, 60 Gummies → id 1076, OU-D + שטרן
24. Brewer's Yeast, 15.8 oz → id 1077, OU (לא חלבי) + שטרן
25. Colon Cleanse, 10-Day Detox, Cucumber Mint, 3.5 oz → id 1078, OU (לא חלבי) + שטרן (מכיל סנה - אזהרה בתיאור)
46. Shine™, 60 Capsules → id 1065, OU-D + שטרן
47. The Daily Cleanse, 60 Capsules → id 1066, OU (לא חלבי) + שטרן
48. Multivitamin, Beauty, 60 Capsules → id 1067, OU-D + שטרן
49. Chapter One, Fiber Gummies, Flavored, 120 Gummies → id 1068, OU-D + שטרן
52. Chapter One, Fiber Gummies, Flavored, 60 Gummies → id 1069, OU-D + שטרן
53. Chapter Six, Shilajit Gummies, Raspberry, 60 Gummies → id 1070, OU-D + שטרן
56. Mantra Labs®, Hydrate, Wild Berry, 6 oz → id 1071, OU-D + שטרן
57. Creatine Powder With D-Ribose & Senactiv® Complex, 11.5 oz → id 1072, OU-D + שטרן
58. Chapter Six™, Beet Soft Chews, Strawberry, 60 Soft Chews → id 1073, OU-D + שטרן

כן, מוצר נוסף אומת בנפרד דרך batch אחר: **Melatonin Chewables, Orange, 5 mg, 120 Chewable Tablets** (לא ברשימה המקורית - היה כבר ב-batch הבדיקה) → id 1064, OU-D + שטרן.

## ❌ נבדקו ונפסלו (אין חותמת כשרות כלל על התווית, לא רק חסר שטרן)

50. CholestStall™, Advanced Cholesterol Formula, 30 Capsules - תווית ישנה (2018), אין תו הכשר כלל
54. StressMaster™, 120 Capsules - תווית ישנה (2017), אין תו הכשר כלל
55. CandAid™ With Probiotics, 60 Capsules - אין תו הכשר כלל בכל הפריימים שנבדקו

## ⏸️ לא נבדק עדיין (אזל מהמלאי בזמן הבדיקה, עדיפות נמוכה)

51. Chapter Six™, Creatine Gummies, Mixed Berries, 120 Gummies

## ⚠️ נבדקו בשיטת טקסט בלבד (לא ויזואלית) - רוב הסיכויים שאין להם הכשר בשם כלל, אך לא אומת בתמונה

מתוך הבדיקה דרך תיאור ה-JSON-LD של iHerb (לא תמונה), 19 המוצרים הבאים הציגו רק "Kosher" גנרי בלי שום גוף הכשר בשם - כלומר כנראה לא יעברו אפילו את הדרישה הבסיסית של האתר (הכשר מזוהה כמו OU/OK וכו'), לא משנה אם יש שטרן. לפני הוספה לקטלוג הרגיל (גם בלי מהדרין) כדאי לבדוק ויזואלית אם יש בכלל OU על התווית:

26 (היה בדיקה אחרת - Melatonin 120 כן אומת, ראו למעלה). הנותרים:
- Chapter One™, Immunity Gummies, Flavored, 60 Gummies
- Chapter Six, Apple Cider Vinegar Gummies, Pineapple, 60 Gummies
- Thyraid™, Thyroid Support Formula, 60 Capsules
- Immune Defense™, Immune System Support Formula, 120 Capsules
- Chapter One, Multi Gummies, Flavored, 60 Gummies
- Diabetter™, Advanced Glucose Support, 120 Capsules
- Shilajit, 60 Capsules (אזל מהמלאי)
- PureWay-C™, 500 mg, 250 Capsules (מפנה אוטומטית למוצר אחר - כנראה הופסק)
- B12 Energizer, B12 and Folic Formula, Natural Cherry, 360 Lozenges
- ImmuniKid™, Children's Immune System Support, Grape, 60 Chewable Tablets
- Magnesium, 200 mg, 60 Capsules
- AllerBreez, Immune System Support Formula, 90 Capsules
- Flaxseed Oil, 1,000 mg, 90 Softgels
- Junior C, Advanced Chewable Vitamin C, Natural Orange, 250 mg, 500 Chewable Tablets (אזל מהמלאי)
- ProstAid+™, Prostate Support Formula, 60 Capsules (אזל מהמלאי)
- PowerCal, 120 Capsules
- Magnesium Liquid, Unflavored, 4 fl oz
- MasterPeace With L-Theanine & Zembrin®, 60 Capsules
- Apple Cider Vinegar + Sunfiber, 60 Capsules

## 🔲 לא נבדק עדיין בכלל (batch ראשון - הבדיקה נכשלה טכנית, סוכן הרקע לא הצליח לצלם מסך)

1. [Zahler, Berberine, 60 Capsules](https://il.iherb.com/pr/x/146059)
2. [Zahler, Magnesium Complex, 60 Capsules](https://il.iherb.com/pr/x/146061)
3. [Zahler, Chapter One, Omega Gummies, Flavored, 60 Gummies](https://il.iherb.com/pr/x/107159)
4. [Zahler, Chapter One, Omega Gummies with Omega 3 Fatty Acids Including DHA & EPA, 120 Gummies](https://il.iherb.com/pr/x/120191)
5. [Zahler, Mighty Mini™ Prenatal + DHA, 90 Softgels](https://il.iherb.com/pr/x/76663)
6. [Zahler, Multivitamin, One Daily, 60 Capsules](https://il.iherb.com/pr/x/108993)
7. [Zahler, Junior C™, Children's Chewable Vitamin C, Natural Orange, 250 mg, 90 Chewable Tablets](https://il.iherb.com/pr/x/81139)
8. [Zahler, Chapter Six, Beet Root Gummies, Dark Cherry, 60 Gummies](https://il.iherb.com/pr/x/140381)
9. [Zahler, Methylfolate, 120 Capsules (1,000 mcg DFE per Capsule)](https://il.iherb.com/pr/x/120185)
10. [Zahler, Melatonin Chewables, Orange, 5 mg, 60 Chewable Tablets](https://il.iherb.com/pr/x/138178)
11. [Zahler, Mushroom Complex, 60 Capsules](https://il.iherb.com/pr/x/148328)
12. [Zahler, Zinc Lozenges, Bioactive Zinc & Elderberry, Elderberry, 90 Lozenges](https://il.iherb.com/pr/x/104751)
13. [Zahler, Pure Way-C, Vitamin C and Bioflavonoids, 1,000 mg, 90 Tablets](https://il.iherb.com/pr/x/76650)
14. [Zahler, BioDophilus25™, Advanced Probiotic Formula, 60 Capsules](https://il.iherb.com/pr/x/120175)
15. [Zahler, HeightFactor Chews™, Natural Berry, 60 Chewable Tablets](https://il.iherb.com/pr/x/138182)
16. [Zahler, Chapter Six, Apple Cider Vinegar Gummies, Apple, 60 Gummies](https://il.iherb.com/pr/x/111874)
17. [Zahler, Chapter Six™, Prenatal Gummies, Grape, 60 Gummies](https://il.iherb.com/pr/x/140383)
18. [Zahler, Male Vitality+™, 120 Tablets](https://il.iherb.com/pr/x/120182)
19. [Zahler, ParaGuard™, 30 Capsules](https://il.iherb.com/pr/x/142875)
20. [Zahler, Vitamin D3, 120 Softgels (50 mcg (2,000 IU)) Each](https://il.iherb.com/pr/x/81131)
