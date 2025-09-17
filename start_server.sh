#!/bin/bash

echo "======================================"
echo "   تشغيل موقع منهج الصف الأول الثانوي"
echo "======================================"
echo

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "تم العثور على Python3، جاري تشغيل الخادم..."
    echo "الموقع سيكون متاح على: http://localhost:8000"
    echo "اضغط Ctrl+C لإيقاف الخادم"
    echo
    
    # Try to open in default browser (works on most systems)
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000 &
    elif command -v open &> /dev/null; then
        open http://localhost:8000 &
    fi
    
    python3 -m http.server 8000
    exit 0
fi

# Check if Python 2 is available
if command -v python &> /dev/null; then
    echo "تم العثور على Python، جاري تشغيل الخادم..."
    echo "الموقع سيكون متاح على: http://localhost:8000"
    echo "اضغط Ctrl+C لإيقاف الخادم"
    echo
    
    # Try to open in default browser
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000 &
    elif command -v open &> /dev/null; then
        open http://localhost:8000 &
    fi
    
    python -m SimpleHTTPServer 8000
    exit 0
fi

# Check if Node.js is available
if command -v node &> /dev/null; then
    echo "تم العثور على Node.js، جاري تشغيل الخادم..."
    echo "الموقع سيكون متاح على: http://localhost:8080"
    echo "اضغط Ctrl+C لإيقاف الخادم"
    echo
    
    # Try to open in default browser
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8080 &
    elif command -v open &> /dev/null; then
        open http://localhost:8080 &
    fi
    
    npx http-server -p 8080
    exit 0
fi

# Check if PHP is available
if command -v php &> /dev/null; then
    echo "تم العثور على PHP، جاري تشغيل الخادم..."
    echo "الموقع سيكون متاح على: http://localhost:8000"
    echo "اضغط Ctrl+C لإيقاف الخادم"
    echo
    
    # Try to open in default browser
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000 &
    elif command -v open &> /dev/null; then
        open http://localhost:8000 &
    fi
    
    php -S localhost:8000
    exit 0
fi

echo "لم يتم العثور على Python أو Node.js أو PHP"
echo "يرجى تثبيت أحد هذه البرامج لتشغيل الخادم المحلي"
echo "أو استخدم Live Server في VS Code"
echo
read -p "اضغط Enter للمتابعة..."
