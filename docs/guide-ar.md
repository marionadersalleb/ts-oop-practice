# دليل الأسيمنت بالعربي (ليك انت، مش للمصحح)

## 1. التشغيل على VS Code

افتح فولدر `ts-oop-practice` نفسه من **File** ثم **Open Folder**، وبعدين افتح الـ Terminal بـ **Ctrl + `**.

```powershell
npm install
npm run task1
npm run task2
npm run task3
npm run typecheck      # لو مطلعش أي حاجة يبقى صفر errors
npm test               # 21 اختبار PASS
```

لو طلعلك error "running scripts is disabled"، اكتب `npm.cmd` بدل `npm`، أو شغّل مرة واحدة:
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## 2. السكرين شوتس (مطلوبة في التسليم)

1. شغّل `npm run task1`.
2. صوّر الـ Terminal بـ **Win + Shift + S**.
3. احفظ الصورة في فولدر `screenshots` باسم `task1-library.png` بالظبط.
4. كرر نفس الخطوات مع `task2-bank.png` و `task3-payroll.png`.

الـ README بيعرض الصور دي بالأسماء دي، فلو غيرت الاسم الصورة مش هتظهر على GitHub.

## 3. الرفع على GitHub

الأسيمنت طالب **repository واحد** فيه التلات tasks. من VS Code:

1. **Source Control** (Ctrl + Shift + G)، ثم **Publish to GitHub**، واختار **Public**.
2. `node_modules` مش هيترفع، لأنه في `.gitignore`.
3. افتح الريبو على GitHub واتأكد إن الصور ظاهرة في الـ README.

## 4. أسئلة ممكن تتسأل فيها

**ليه `year` مش parameter property زي `title`؟**
لأن فيه `set year` accessor بنفس الاسم، والاتنين مينفعش يتعرّفوا مع بعض. فالـ constructor بيبعت السنة للـ setter (`this.year = year`)، وده نفسه اللي بيخلي السنة الغلط ترمي error جوه الـ constructor.

**ليه الـ `id` بيتحط بعد الـ validation؟**
عشان الكتاب اللي سنته غلط ميخدش رقم، و `getTotalBooks()` تفضل صح. الديمو بيوري ده: الكتاب اللي سنته 2999 اترفض، والعدد فضل 4.

**إيه الفرق بين `private` و `#pin`؟**
`private` بتتأكد منها TypeScript بس، وبتتشال بعد الـ build (سيشن 2). أما `#pin` فهي private حقيقية في JavaScript، ومحدش يقدر يوصلها حتى وقت التشغيل.

**ليه `report()` بيبدأ بالأخطاء الخاصة وآخر حاجة `Error`؟**
لأن كل custom error هو كمان `Error`. لو `instanceof Error` جه الأول، هيمسك كل الأخطاء، والفروع اللي بعده عمرها ما هتشتغل.

**ليه `Employee.create` بيستخدم `register` مش `switch`؟**
لأن الـ `switch` محتاج `employee.ts` يعمل import للـ subclasses، والـ subclasses بتعمل import لـ `employee.ts`، فيبقى عندك circular import (سيشن 4). ساعتها واحد منهم هيشوف `Employee` كـ `undefined` وقت التحميل، والتطبيق يقع بـ "Class extends value undefined". الحل إن كل نوع بيتسجّل في `models/index.ts`، و `employee.ts` مبيعرفش حاجة عن أولاده.

**إيه `@ts-expect-error` اللي في `compile-checks.ts`؟ مش ده ممنوع؟**
الممنوع هو `@ts-ignore`، وده بيخبّي الـ error. أما `@ts-expect-error` فهو العكس: **لازم** يبقى فيه error في السطر اللي بعده، وإلا `tsc` نفسه يفشل. يعني هو إثبات إن كل بند في الـ SELF-CHECK فعلاً بيطلّع compile error. ولو المصحح سأل، قوله افتح `compile-checks.ts` وامسح أي سطر `@ts-expect-error` وشغّل `npm run typecheck`، هيلاقي الـ error اللي في الـ self-check.

**ليه `Object.values(Department)` محتاجة `filter`؟**
الـ numeric enum بيتحوّل لـ object فيه الاتجاهين: `{ 0: "Engineering", Engineering: 0, ... }`. فـ `Object.values` بترجّع الأسماء والأرقام مع بعض، و `filter` بتسيب الأرقام بس.

**ليه الـ `history` بترجّع نسخة؟**
النوع `readonly string[]` بيمنع `push` في TypeScript، والنسخة كمان بتمنع أي حد يعدّل اللستة الحقيقية وقت التشغيل.
