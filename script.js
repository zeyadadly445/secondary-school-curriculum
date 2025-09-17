// Course data will be loaded here
let coursesData = {
    grade1: null,
    grade2: null,
    grade1_term2: null,
    grade2_term2: null,
    grade3: null,
    grade3_chemistry: null
};
let currentGrade = 'grade1';

// DOM Elements
const loadingElement = document.getElementById('loading');
const unitsContainer = document.getElementById('units-container');
const modal = document.getElementById('lesson-modal');
const modalTitle = document.getElementById('modal-title');
const modalType = document.getElementById('modal-type');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');

// Statistics counters
let statistics = {
    grade1: { lessons: 0, pdfs: 0, months: 0 },
    grade2: { lessons: 0, pdfs: 0, months: 0 },
    grade1_term2: { lessons: 0, pdfs: 0, months: 0 },
    grade2_term2: { lessons: 0, pdfs: 0, months: 0 },
    grade3: { lessons: 0, pdfs: 0, months: 0 },
    grade3_chemistry: { lessons: 0, pdfs: 0, months: 0 }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', async function() {
    try {
        await loadAllCourseData();
        renderCurrentCourse();
        updateStatistics();
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing application:', error);
        showError('حدث خطأ في تحميل البيانات. يرجى المحاولة مرة أخرى.');
    } finally {
        hideLoading();
    }
});

// Load all course data from JSON files
async function loadAllCourseData() {
    try {
        // Load Grade 1 Term 1 data
        const response1 = await fetch('منهج اولي ث ترم اول.json');
        if (!response1.ok) {
            throw new Error(`HTTP error loading grade 1 term 1! status: ${response1.status}`);
        }
        const data1 = await response1.json();
        coursesData.grade1 = data1.d.b.d;
        
        // Load Grade 2 Term 1 data
        const response2 = await fetch('منهج تانية ث ترم اول.json');
        if (!response2.ok) {
            throw new Error(`HTTP error loading grade 2 term 1! status: ${response2.status}`);
        }
        const data2 = await response2.json();
        coursesData.grade2 = data2.d.b.d;
        
        // Load Grade 1 Term 2 data
        const response1Term2 = await fetch('1ث ترم تاني.json');
        if (!response1Term2.ok) {
            throw new Error(`HTTP error loading grade 1 term 2! status: ${response1Term2.status}`);
        }
        const data1Term2 = await response1Term2.json();
        coursesData.grade1_term2 = data1Term2.d.b.d;
        
        // Load Grade 2 Term 2 data
        const response2Term2 = await fetch('2ث ترم تاني كامل.json');
        if (!response2Term2.ok) {
            throw new Error(`HTTP error loading grade 2 term 2! status: ${response2Term2.status}`);
        }
        const data2Term2 = await response2Term2.json();
        coursesData.grade2_term2 = data2Term2.d.b.d;
        
        // Load Grade 3 data
        const response3 = await fetch('3ث كامل.json');
        if (!response3.ok) {
            throw new Error(`HTTP error loading grade 3! status: ${response3.status}`);
        }
        const data3 = await response3.json();
        coursesData.grade3 = data3.d.b.d;
        
        // Load Grade 3 Chemistry data
        const response3Chem = await fetch('3ث كيميا.json');
        if (!response3Chem.ok) {
            throw new Error(`HTTP error loading grade 3 chemistry! status: ${response3Chem.status}`);
        }
        const data3Chem = await response3Chem.json();
        coursesData.grade3_chemistry = data3Chem.d.b.d;
        
        console.log('All course data loaded successfully:', coursesData);
        
        // Calculate statistics for all grades
        calculateStatistics();
    } catch (error) {
        console.error('Error loading course data:', error);
        throw error;
    }
}

// Calculate statistics for all grades
function calculateStatistics() {
    Object.keys(coursesData).forEach(gradeKey => {
        const courseData = coursesData[gradeKey];
        if (!courseData) return;
        
        let lessons = 0, exams = 0, pdfs = 0;
        const months = Object.keys(courseData).length;
        
        Object.values(courseData).forEach(unit => {
            if (unit.list) {
                // Regular unit with lessons
                Object.values(unit.list).forEach(lesson => {
                    // Only count lessons, not exams in main lessons count
                    if (lesson.type === 'lesson') lessons++;
                    if (lesson.type === 'exam') exams++;
                    if (lesson.pdf && lesson.pdf !== '0') pdfs++;
                    if (lesson.parts) {
                        Object.values(lesson.parts).forEach(part => {
                            if (part.type === 'pdf') pdfs++;
                            if (part.type === 'exam') exams++;
                        });
                    }
                });
            } else if (unit.cats) {
                // Unit with categories (like معسكر شادر السمك)
                Object.values(unit.cats).forEach(category => {
                    if (category.list) {
                        Object.values(category.list).forEach(lesson => {
                            // Only count lessons, not exams in main lessons count
                            if (lesson.type === 'lesson') lessons++;
                            if (lesson.type === 'exam') exams++;
                            if (lesson.pdf && lesson.pdf !== '0') pdfs++;
                            if (lesson.parts) {
                                Object.values(lesson.parts).forEach(part => {
                                    if (part.type === 'pdf') pdfs++;
                                    if (part.type === 'exam') exams++;
                                });
                            }
                        });
                    }
                });
            }
        });
        
        statistics[gradeKey] = { lessons, pdfs, months };
    });
}

// Render the current course
function renderCurrentCourse() {
    const courseData = coursesData[currentGrade];
    if (!courseData) {
        console.error('No course data available for grade:', currentGrade);
        return;
    }

    const unitsHTML = Object.keys(courseData)
        .sort((a, b) => {
            // Sort units by their ID to maintain order
            const unitAId = parseInt(courseData[a].id.replace('unit_', ''));
            const unitBId = parseInt(courseData[b].id.replace('unit_', ''));
            return unitAId - unitBId;
        })
        .map(unitKey => renderUnit(unitKey, courseData[unitKey]))
        .join('');

    unitsContainer.innerHTML = unitsHTML;
}

// Render a single unit
function renderUnit(unitKey, unit) {
    // Check if unit has categories (like "معسكر شادر السمك") or regular lessons
    if (unit.cats) {
        // Handle units with categories (like معسكر شادر السمك)
        return renderUnitWithCategories(unitKey, unit);
    } else {
        // Handle regular units with lessons
        const allLessons = unit.list || {};
        // Filter out exam type lessons
        const lessons = Object.fromEntries(
            Object.entries(allLessons).filter(([key, lesson]) => lesson.type !== 'exam')
        );
        const lessonCount = Object.keys(lessons).length;
        const pdfCount = countPDFs(lessons);

        return `
            <div class="unit" data-unit="${unitKey}">
                <div class="unit-header" onclick="toggleUnit('${unitKey}')">
                    <div class="unit-title">
                        <i class="fas fa-calendar-week"></i>
                        <div>
                            <h3>${unit.title}</h3>
                            <p style="margin: 0; font-size: 0.9rem; opacity: 0.8;">${unit.desc}</p>
                        </div>
                    </div>
                    <div class="unit-stats">
                        <div class="unit-stat">
                            <i class="fas fa-play-circle"></i>
                            <span>${lessonCount} محاضرة</span>
                        </div>
                        <div class="unit-stat">
                            <i class="fas fa-file-pdf"></i>
                            <span>${pdfCount} ملف PDF</span>
                        </div>
                    </div>
                    <i class="fas fa-chevron-down toggle-icon"></i>
                </div>
                <div class="unit-content">
                    <div class="lessons-grid">
                        ${renderLessons(lessons)}
                    </div>
                </div>
            </div>
        `;
    }
}

// Render unit with categories (like معسكر شادر السمك)
function renderUnitWithCategories(unitKey, unit) {
    const categories = unit.cats || {};
    const totalLessons = calculateTotalLessonsInCategories(categories);
    const totalPDFs = calculateTotalPDFsInCategories(categories);
    
    return `
        <div class="unit" data-unit="${unitKey}">
            <div class="unit-header" onclick="toggleUnit('${unitKey}')">
                <div class="unit-title">
                    <i class="fas fa-star"></i>
                    <div>
                        <h3>${unit.title}</h3>
                        <p style="margin: 0; font-size: 0.9rem; opacity: 0.8;">${unit.desc}</p>
                    </div>
                </div>
                <div class="unit-stats">
                    <div class="unit-stat">
                        <i class="fas fa-play-circle"></i>
                        <span>${totalLessons} محاضرة</span>
                    </div>
                    <div class="unit-stat">
                        <i class="fas fa-file-pdf"></i>
                        <span>${totalPDFs} ملف PDF</span>
                    </div>
                    <div class="unit-stat">
                        <i class="fas fa-layer-group"></i>
                        <span>${Object.keys(categories).length} قسم</span>
                    </div>
                </div>
                <i class="fas fa-chevron-down toggle-icon"></i>
            </div>
            <div class="unit-content">
                <div class="categories-grid">
                    ${renderCategories(categories)}
                </div>
            </div>
        </div>
    `;
}

// Calculate total lessons in all categories
function calculateTotalLessonsInCategories(categories) {
    let total = 0;
    Object.values(categories).forEach(category => {
        if (category.list) {
            const lessons = Object.fromEntries(
                Object.entries(category.list).filter(([key, lesson]) => lesson.type !== 'exam')
            );
            total += Object.keys(lessons).length;
        }
    });
    return total;
}

// Calculate total PDFs in all categories
function calculateTotalPDFsInCategories(categories) {
    let total = 0;
    Object.values(categories).forEach(category => {
        if (category.list) {
            const lessons = Object.fromEntries(
                Object.entries(category.list).filter(([key, lesson]) => lesson.type !== 'exam')
            );
            total += countPDFs(lessons);
        }
    });
    return total;
}

// Render categories within a unit
function renderCategories(categories) {
    return Object.keys(categories)
        .sort((a, b) => {
            // Sort categories by their ID to maintain order
            const catAId = parseInt(categories[a].id.replace('unit_', ''));
            const catBId = parseInt(categories[b].id.replace('unit_', ''));
            return catAId - catBId;
        })
        .map(catKey => renderCategory(catKey, categories[catKey]))
        .join('');
}

// Render a single category
function renderCategory(catKey, category) {
    const allLessons = category.list || {};
    // Filter out exam type lessons
    const lessons = Object.fromEntries(
        Object.entries(allLessons).filter(([key, lesson]) => lesson.type !== 'exam')
    );
    const lessonCount = Object.keys(lessons).length;
    const pdfCount = countPDFs(lessons);

    return `
        <div class="category" data-category="${catKey}">
            <div class="category-header" onclick="toggleCategory('${catKey}')">
                <div class="category-title">
                    <i class="fas fa-folder-open"></i>
                    <div>
                        <h4>${category.title}</h4>
                        <p style="margin: 0; font-size: 0.8rem; opacity: 0.7;">${category.desc}</p>
                    </div>
                </div>
                <div class="category-stats">
                    <div class="category-stat">
                        <i class="fas fa-play-circle"></i>
                        <span>${lessonCount} محاضرة</span>
                    </div>
                    <div class="category-stat">
                        <i class="fas fa-file-pdf"></i>
                        <span>${pdfCount} ملف PDF</span>
                    </div>
                </div>
                <i class="fas fa-chevron-down toggle-icon"></i>
            </div>
            <div class="category-content">
                <div class="lessons-grid">
                    ${renderLessons(lessons)}
                </div>
            </div>
        </div>
    `;
}

// Render lessons within a unit
function renderLessons(lessons) {
    return Object.keys(lessons)
        .sort((a, b) => {
            // Sort lessons by their key (which represents order)
            return parseInt(a) - parseInt(b);
        })
        .map(lessonKey => renderLesson(lessonKey, lessons[lessonKey]))
        .join('');
}

// Render a single lesson
function renderLesson(lessonKey, lesson) {
    const lessonType = getLessonType(lesson);
    const hasYouTube = lesson.yttype1 && lesson.yttype1 !== '0';
    const hasPDF = lesson.pdf && lesson.pdf !== '0';
    // Filter out exam type parts for display
    const nonExamParts = lesson.parts ? Object.keys(lesson.parts).filter(partKey => lesson.parts[partKey].type !== 'exam') : [];
    const hasParts = nonExamParts.length > 0;
    const partsCount = nonExamParts.length;

    // Statistics are now calculated separately in calculateStatistics()

    return `
        <div class="lesson-card" onclick="showLessonDetails('${lessonKey}', ${JSON.stringify(lesson).replace(/"/g, '&quot;')})">
            <div class="lesson-header">
                <div class="lesson-title">${lesson.title || lesson.title1 || 'بدون عنوان'}</div>
                <span class="lesson-type ${lessonType.class}">${lessonType.text}</span>
            </div>
            
            ${lesson.description ? `<div class="lesson-description">${lesson.description}</div>` : ''}
            
            <div class="lesson-meta">
                ${lesson.maxDate ? `
                    <div class="lesson-date">
                        <i class="fas fa-calendar"></i>
                        <span>${lesson.maxDate}</span>
                    </div>
                ` : ''}
                
                <div class="lesson-features">
                    ${hasYouTube ? '<i class="fab fa-youtube" style="color: #ff0000;" title="فيديو يوتيوب"></i>' : ''}
                    ${hasPDF ? '<i class="fas fa-file-pdf" style="color: #dc3545;" title="ملف PDF"></i>' : ''}
                    ${hasParts ? `<span class="lesson-parts"><i class="fas fa-puzzle-piece"></i> ${partsCount} جزء</span>` : ''}
                </div>
            </div>
            
            ${hasParts ? renderLessonParts(lesson.parts) : ''}
        </div>
    `;
}

// Render lesson parts (excluding exam type parts)
function renderLessonParts(parts) {
    const partsHTML = Object.keys(parts)
        .filter(partKey => parts[partKey].type !== 'exam') // Filter out exam type parts
        .map(partKey => {
            const part = parts[partKey];
            return `
                <div class="part-item">
                    <div class="part-title">${part.title || part.desc}</div>
                    <span class="part-type ${part.type}">${getPartTypeText(part.type)}</span>
                </div>
            `;
        })
        .join('');

    // Only show parts section if there are non-exam parts
    if (partsHTML.trim() === '') {
        return '';
    }
    
    return `
        <div class="parts-section">
            <div class="parts-title">
                <i class="fas fa-list"></i>
                الأجزاء الإضافية
            </div>
            ${partsHTML}
        </div>
    `;
}

// Get lesson type information
function getLessonType(lesson) {
    if (lesson.type === 'exam') {
        return { text: 'امتحان', class: 'exam' };
    } else if (lesson.type === 'pdf') {
        return { text: 'PDF', class: 'pdf' };
    } else {
        return { text: 'محاضرة', class: 'lesson' };
    }
}

// Get part type text
function getPartTypeText(type) {
    const typeMap = {
        'youtube': 'يوتيوب',
        'pdf': 'PDF',
        'exam': 'امتحان',
        'webview': 'عرض ويب'
    };
    return typeMap[type] || type;
}

// Count PDFs in lessons
function countPDFs(lessons) {
    let count = 0;
    Object.values(lessons).forEach(lesson => {
        if (lesson.pdf && lesson.pdf !== '0') count++;
        if (lesson.parts) {
            Object.values(lesson.parts).forEach(part => {
                if (part.type === 'pdf') count++;
            });
        }
    });
    return count;
}

// Toggle unit expansion
function toggleUnit(unitKey) {
    const unit = document.querySelector(`[data-unit="${unitKey}"]`);
    if (unit) {
        const unitContent = unit.querySelector('.unit-content');
        const isExpanded = unit.classList.contains('expanded');
        
        if (isExpanded) {
            // Collapsing
            unitContent.style.maxHeight = '0px';
            unit.classList.remove('expanded');
        } else {
            // Expanding
            unit.classList.add('expanded');
            // Calculate the actual content height
            const scrollHeight = unitContent.scrollHeight;
            unitContent.style.maxHeight = scrollHeight + 'px';
            
            // After animation, remove max-height restriction for dynamic content
            setTimeout(() => {
                if (unit.classList.contains('expanded')) {
                    unitContent.style.maxHeight = 'none';
                }
            }, 500); // Match the CSS transition duration
        }
    }
}

// Toggle category expansion (for معسكر شادر السمك categories)
function toggleCategory(catKey) {
    const category = document.querySelector(`[data-category="${catKey}"]`);
    if (category) {
        const categoryContent = category.querySelector('.category-content');
        const isExpanded = category.classList.contains('expanded');
        
        if (isExpanded) {
            // Collapsing
            categoryContent.style.maxHeight = '0px';
            category.classList.remove('expanded');
        } else {
            // Expanding
            category.classList.add('expanded');
            // Calculate the actual content height
            const scrollHeight = categoryContent.scrollHeight;
            categoryContent.style.maxHeight = scrollHeight + 'px';
            
            // After animation, remove max-height restriction for dynamic content
            setTimeout(() => {
                if (category.classList.contains('expanded')) {
                    categoryContent.style.maxHeight = 'none';
                }
            }, 500); // Match the CSS transition duration
        }
    }
}

// Convert YouTube URL to embed URL
function getYouTubeEmbedUrl(videoId) {
    if (!videoId || videoId === '0') return null;
    return `https://www.youtube.com/embed/${videoId}`;
}

// Show lesson details in modal
function showLessonDetails(lessonKey, lesson) {
    modalTitle.textContent = lesson.title || lesson.title1 || 'بدون عنوان';
    modalType.textContent = getLessonType(lesson).text;
    modalType.className = `lesson-type ${getLessonType(lesson).class}`;
    
    let modalContent = '';
    
    // Description
    if (lesson.description) {
        modalContent += `
            <div class="mb-3">
                <h4><i class="fas fa-info-circle"></i> الوصف</h4>
                <p>${lesson.description}</p>
            </div>
        `;
    }
    
    // Date and metadata
    if (lesson.maxDate) {
        modalContent += `
            <div class="mb-3">
                <h4><i class="fas fa-calendar"></i> التاريخ</h4>
                <p>${lesson.maxDate}</p>
            </div>
        `;
    }
    
    // YouTube video embed
    if (lesson.yttype1 && lesson.yttype1 !== '0') {
        const embedUrl = getYouTubeEmbedUrl(lesson.yttype1);
        modalContent += `
            <div class="mb-3">
                <h4><i class="fab fa-youtube"></i> فيديو المحاضرة</h4>
                <div class="video-container">
                    <iframe 
                        src="${embedUrl}" 
                        title="YouTube video player" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowfullscreen>
                    </iframe>
                </div>
            </div>
        `;
    }
    
    // PDF link
    if (lesson.pdf && lesson.pdf !== '0') {
        modalContent += `
            <div class="mb-3">
                <h4><i class="fas fa-file-pdf"></i> ملف PDF</h4>
                <a href="${lesson.pdf}" target="_blank" class="pdf-link">
                    <i class="fas fa-file-pdf"></i>
                    تحميل الملف
                </a>
            </div>
        `;
    }
    
    // Parts (excluding exam type parts)
    if (lesson.parts) {
        const nonExamParts = Object.keys(lesson.parts).filter(partKey => lesson.parts[partKey].type !== 'exam');
        if (nonExamParts.length > 0) {
            modalContent += `
                <div class="mb-3">
                    <h4><i class="fas fa-puzzle-piece"></i> الأجزاء الإضافية</h4>
                    ${renderModalParts(lesson.parts)}
                </div>
            `;
        }
    }
    
    // Exam ID
    if (lesson.examId && lesson.examId !== '0') {
        modalContent += `
            <div class="mb-3">
                <h4><i class="fas fa-clipboard-check"></i> معرف الامتحان</h4>
                <p>${lesson.examId}</p>
            </div>
        `;
    }
    
    modalBody.innerHTML = modalContent || '<p>لا توجد تفاصيل إضافية متاحة.</p>';
    modal.style.display = 'block';
}

// Render parts in modal (excluding exam type parts)
function renderModalParts(parts) {
    return Object.keys(parts)
        .filter(partKey => parts[partKey].type !== 'exam') // Filter out exam type parts
        .map(partKey => {
            const part = parts[partKey];
            let partHTML = `
                <div class="part-item mb-2">
                    <div class="part-title">${part.title || part.desc}</div>
                    <span class="part-type ${part.type}">${getPartTypeText(part.type)}</span>
            `;
        
        // Add embedded content based on part type
        if (part.type === 'youtube' && part.url) {
            const embedUrl = getYouTubeEmbedUrl(part.url);
            partHTML += `
                <div class="mt-2">
                    <div class="video-container">
                        <iframe 
                            src="${embedUrl}" 
                            title="YouTube video player" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            allowfullscreen>
                        </iframe>
                    </div>
                </div>
            `;
        } else if (part.type === 'pdf' && part.url) {
            partHTML += `
                <div class="mt-1">
                    <a href="${part.url}" target="_blank" class="pdf-link">
                        <i class="fas fa-file-pdf"></i>
                        تحميل الملف
                    </a>
                </div>
            `;
        } else if (part.type === 'exam' && part.url) {
            partHTML += `
                <div class="mt-1">
                    <p><strong>معرف الامتحان:</strong> ${part.url}</p>
                </div>
            `;
        }
        
        partHTML += '</div>';
        return partHTML;
    }).join('');
}

// Update statistics in header
function updateStatistics() {
    const currentStats = statistics[currentGrade];
    if (currentStats) {
        document.getElementById('total-months').textContent = `${currentStats.months} شهور دراسية`;
        document.getElementById('total-lessons').textContent = `${currentStats.lessons} محاضرة`;
        document.getElementById('total-pdfs').textContent = `${currentStats.pdfs} ملف PDF`;
    }
}

// Switch between grades
function switchGrade(gradeKey) {
    if (gradeKey === currentGrade) return;
    
    currentGrade = gradeKey;
    
    // Update tab buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.grade === gradeKey) {
            btn.classList.add('active');
        }
    });
    
    // Re-render course and update statistics
    renderCurrentCourse();
    updateStatistics();
}

// Setup event listeners
function setupEventListeners() {
    // Tab buttons for grade switching
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            const gradeKey = this.dataset.grade;
            switchGrade(gradeKey);
        });
    });
    
    // Close modal when clicking X
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
    
    // Handle window resize for expanded units
    window.addEventListener('resize', function() {
        const expandedUnits = document.querySelectorAll('.unit.expanded');
        expandedUnits.forEach(unit => {
            const unitContent = unit.querySelector('.unit-content');
            if (unitContent.style.maxHeight !== 'none') {
                // Recalculate height after resize
                const scrollHeight = unitContent.scrollHeight;
                unitContent.style.maxHeight = scrollHeight + 'px';
            }
        });
    });
}

// Show error message
function showError(message) {
    const errorHTML = `
        <div style="text-align: center; padding: 2rem; color: #dc3545;">
            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
            <h3>خطأ</h3>
            <p>${message}</p>
            <button onclick="location.reload()" style="background: #667eea; color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer; margin-top: 1rem;">
                إعادة تحميل الصفحة
            </button>
        </div>
    `;
    unitsContainer.innerHTML = errorHTML;
}

// Hide loading spinner
function hideLoading() {
    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
}

// Utility function to format dates
function formatDate(dateString) {
    if (!dateString) return '';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-EG');
    } catch (error) {
        return dateString;
    }
}

// Search functionality (can be extended later)
function searchLessons(query) {
    // This can be implemented later for search functionality
    console.log('Search query:', query);
}

// Print functionality
function printCourse() {
    window.print();
}

// Export functionality (can be extended later)
function exportCourse() {
    console.log('Export functionality can be added here');
}

// Console log for debugging
console.log('Course website script loaded successfully');
