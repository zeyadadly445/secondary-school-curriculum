# رفع المشروع على GitHub

## 📋 **الخطوات المطلوبة:**

### 1️⃣ **إنشاء Repository جديد على GitHub:**

1. **اذهب إلى GitHub.com** وسجل الدخول بحسابك `zeyadadly445`
2. **انقر على "New repository"** أو اذهب إلى: https://github.com/new
3. **املأ البيانات التالية:**
   - **Repository name:** `secondary-school-curriculum`
   - **Description:** `موقع ويب تفاعلي لعرض مناهج المرحلة الثانوية - اللغة الإنجليزية والكيمياء`
   - **Visibility:** اختر `Public` أو `Private` حسب رغبتك
   - **لا تضع علامة** على "Add a README file" (لأننا لدينا واحد بالفعل)
   - **لا تضع علامة** على "Add .gitignore" (لأننا لدينا واحد بالفعل)
   - **اختر License:** `MIT License` (أو اتركه فارغ لأننا لدينا واحد)

4. **انقر على "Create repository"**

### 2️⃣ **ربط المشروع المحلي بـ GitHub:**

بعد إنشاء Repository، ستظهر لك صفحة بتعليمات. انسخ الرابط الذي يبدأ بـ `https://github.com/zeyadadly445/secondary-school-curriculum.git`

### 3️⃣ **تنفيذ الأوامر التالية:**

```bash
# إضافة remote origin
git remote add origin https://github.com/zeyadadly445/secondary-school-curriculum.git

# رفع الكود إلى GitHub
git push -u origin master
```

## 🔐 **إذا طُلب منك تسجيل الدخول:**

### الطريقة الأولى - Personal Access Token (الأفضل):
1. اذهب إلى: https://github.com/settings/tokens
2. انقر على "Generate new token (classic)"
3. اختر الصلاحيات المطلوبة (على الأقل `repo`)
4. انسخ الـ Token
5. استخدمه كـ password عند الطلب

### الطريقة الثانية - GitHub Desktop:
1. حمل GitHub Desktop من: https://desktop.github.com/
2. سجل الدخول بحسابك
3. استخدم "Add an Existing Repository from your Hard Drive"

## ✅ **النتيجة المتوقعة:**

بعد تنفيذ الخطوات، ستجد المشروع كاملاً على GitHub مع:
- ✅ جميع الملفات (HTML, CSS, JavaScript)
- ✅ ملفات JSON للمناهج الستة
- ✅ ملفات التوثيق والشرح
- ✅ ملف README شامل
- ✅ License file
- ✅ .gitignore مناسب

## 🌐 **رابط المشروع المتوقع:**
`https://github.com/zeyadadly445/secondary-school-curriculum`

## 📝 **ملاحظات:**
- المشروع جاهز للنشر على GitHub Pages
- يمكن استخدامه مباشرة بدون خادم
- جميع الملفات محفوظة ومنظمة
