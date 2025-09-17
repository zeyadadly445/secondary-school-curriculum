@echo off
echo ========================================
echo رفع المشروع إلى GitHub
echo ========================================
echo.

echo 1. تأكد من إنشاء repository على GitHub أولاً
echo    الرابط: https://github.com/new
echo    الاسم المقترح: secondary-school-curriculum
echo.

echo 2. انسخ رابط الـ repository من GitHub
echo    مثال: https://github.com/zeyadadly445/secondary-school-curriculum.git
echo.

set /p repo_url="ادخل رابط الـ repository هنا: "

if "%repo_url%"=="" (
    echo خطأ: يجب إدخال رابط الـ repository
    pause
    exit /b 1
)

echo.
echo ========================================
echo إضافة remote origin...
echo ========================================
git remote add origin %repo_url%

echo.
echo ========================================
echo رفع الملفات إلى GitHub...
echo ========================================
git push -u origin master

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✅ تم رفع المشروع بنجاح!
    echo ========================================
    echo يمكنك الآن زيارة المشروع على GitHub
) else (
    echo.
    echo ========================================
    echo ❌ حدث خطأ أثناء الرفع
    echo ========================================
    echo تأكد من:
    echo - صحة رابط الـ repository
    echo - تسجيل الدخول إلى GitHub
    echo - وجود صلاحيات الكتابة
)

echo.
pause
