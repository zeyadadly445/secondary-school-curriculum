@echo off
echo ======================================
echo    تشغيل موقع منهج الصف الأول الثانوي
echo ======================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo تم العثور على Python، جاري تشغيل الخادم...
    echo الموقع سيكون متاح على: http://localhost:8000
    echo اضغط Ctrl+C لإيقاف الخادم
    echo.
    start http://localhost:8000
    python -m http.server 8000
    goto :end
)

REM Check if Node.js is available  
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo تم العثور على Node.js، جاري تشغيل الخادم...
    echo الموقع سيكون متاح على: http://localhost:8080
    echo اضغط Ctrl+C لإيقاف الخادم
    echo.
    start http://localhost:8080
    npx http-server -p 8080
    goto :end
)

REM Check if PHP is available
php --version >nul 2>&1
if %errorlevel% == 0 (
    echo تم العثور على PHP، جاري تشغيل الخادم...
    echo الموقع سيكون متاح على: http://localhost:8000
    echo اضغط Ctrl+C لإيقاف الخادم
    echo.
    start http://localhost:8000
    php -S localhost:8000
    goto :end
)

echo لم يتم العثور على Python أو Node.js أو PHP
echo يرجى تثبيت أحد هذه البرامج لتشغيل الخادم المحلي
echo أو استخدم Live Server في VS Code
echo.
pause

:end
