// حالة التطبيق
let isLoggedIn = false;
let currentUsername = "";
let userReports = JSON.parse(localStorage.getItem('userReports')) || [];

// عناصر واجهة المستخدم
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const logoutBtn = document.getElementById('logoutBtn');
const userInfo = document.getElementById('userInfo');
const usernameDisplay = document.getElementById('usernameDisplay');

// نظام المصادقة المحسن
const loginContainer = document.getElementById('loginContainer');
const registerContainer = document.getElementById('registerContainer');
const forgotPasswordContainer = document.getElementById('forgotPasswordContainer');
const closeLogin = document.getElementById('closeLogin');
const closeRegister = document.getElementById('closeRegister');
const closeForgotPassword = document.getElementById('closeForgotPassword');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const forgotPasswordLink = document.getElementById('forgotPasswordLink');
const backToLogin = document.getElementById('backToLogin');

// عناصر التنقل
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const homeLink = document.getElementById('homeLink');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// عناصر أخرى
const heroReportBtn = document.getElementById('heroReportBtn');
const pageReportBtn = document.getElementById('pageReportBtn');
const reportContainer = document.getElementById('reportContainer');

// أحداث نظام المصادقة
loginBtn.addEventListener('click', () => {
    loginContainer.style.display = 'flex';
});

registerBtn.addEventListener('click', () => {
    registerContainer.style.display = 'flex';
});

closeLogin.addEventListener('click', () => {
    loginContainer.style.display = 'none';
});

closeRegister.addEventListener('click', () => {
    registerContainer.style.display = 'none';
});

closeForgotPassword.addEventListener('click', () => {
    forgotPasswordContainer.style.display = 'none';
});

switchToRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.style.display = 'none';
    registerContainer.style.display = 'flex';
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerContainer.style.display = 'none';
    loginContainer.style.display = 'flex';
});

forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.style.display = 'none';
    forgotPasswordContainer.style.display = 'flex';
});

backToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    forgotPasswordContainer.style.display = 'none';
    loginContainer.style.display = 'flex';
});

// معالجة تسجيل الدخول
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (validateLogin(email, password)) {
        loginUser(email);
        loginContainer.style.display = 'none';
        showNotification('تم تسجيل الدخول بنجاح!', 'success');
    } else {
        showNotification('يرجى التحقق من البيانات المدخلة', 'error');
    }
});

// معالجة إنشاء حساب
document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const phone = document.getElementById('registerPhone').value;
    
    if (validateRegister(name, email, password, confirmPassword, phone)) {
        registerUser(name, email, phone);
        registerContainer.style.display = 'none';
        showNotification('تم إنشاء الحساب بنجاح!', 'success');
    } else {
        showNotification('يرجى التحقق من البيانات المدخلة', 'error');
    }
});

// معالجة استعادة كلمة المرور
document.getElementById('forgotPasswordForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('forgotPasswordEmail').value;
    
    if (validateEmail(email)) {
        showNotification('تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني', 'success');
        forgotPasswordContainer.style.display = 'none';
        loginContainer.style.display = 'flex';
    } else {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
    }
});

// وظائف التحقق من الصحة
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function validatePassword(password) {
    return password.length >= 8;
}

function validateLogin(email, password) {
    return validateEmail(email) && validatePassword(password);
}

function validateRegister(name, email, password, confirmPassword, phone) {
    return name.length >= 3 && 
           validateEmail(email) && 
           validatePassword(password) && 
           password === confirmPassword && 
           phone.length >= 10;
}

// وظائف المستخدم
function loginUser(email) {
    isLoggedIn = true;
    currentUsername = email.split('@')[0];
    updateAuthUI();
}

function registerUser(name, email, phone) {
    isLoggedIn = true;
    currentUsername = name;
    updateAuthUI();
    
    // حفظ بيانات المستخدم
    const userData = {
        name: name,
        email: email,
        phone: phone,
        joinDate: new Date().toISOString()
    };
    localStorage.setItem('userData', JSON.stringify(userData));
}

function logoutUser() {
    isLoggedIn = false;
    currentUsername = "";
    updateAuthUI();
    showNotification('تم تسجيل الخروج بنجاح', 'info');
}

function updateAuthUI() {
    if (isLoggedIn) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        userInfo.style.display = 'flex';
        usernameDisplay.textContent = 'مرحباً، ' + currentUsername;
    } else {
        loginBtn.style.display = 'inline-flex';
        registerBtn.style.display = 'inline-flex';
        userInfo.style.display = 'none';
    }
}

// أحداث التنقل
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        changePage(pageId);
    });
});

homeLink.addEventListener('click', (e) => {
    e.preventDefault();
    changePage('home');
});

function changePage(pageId) {
    // إخفاء جميع الصفحات
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // إلغاء تنشيط جميع روابط التنقل
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // إظهار الصفحة المطلوبة
    document.getElementById(pageId).classList.add('active');
    
    // تفعيل رابط التنقل المناسب
    const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // إغلاق القائمة المتحركة إذا كانت مفتوحة
    navMenu.classList.remove('active');
}

// القائمة المتحركة للهواتف
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// أحداث الإبلاغ
heroReportBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
        showNotification('يجب تسجيل الدخول أولاً للإبلاغ عن حالة', 'error');
        loginContainer.style.display = 'flex';
        return;
    }
    reportContainer.style.display = 'flex';
});

pageReportBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
        showNotification('يجب تسجيل الدخول أولاً للإبلاغ عن حالة', 'error');
        loginContainer.style.display = 'flex';
        return;
    }
    reportContainer.style.display = 'flex';
});

// وظائف المساعدة
function showNotification(message, type = 'info') {
    // إنشاء إشعار بسيط
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// إغلاق النوافذ عند النقر خارجها
window.addEventListener('click', (e) => {
    if (e.target === loginContainer) {
        loginContainer.style.display = 'none';
    }
    if (e.target === registerContainer) {
        registerContainer.style.display = 'none';
    }
    if (e.target === forgotPasswordContainer) {
        forgotPasswordContainer.style.display = 'none';
    }
    if (e.target === reportContainer) {
        reportContainer.style.display = 'none';
    }
    if (!e.target.closest('#navMenu') && e.target !== navToggle) {
        navMenu.classList.remove('active');
    }
});

// التهيئة الأولية
document.addEventListener('DOMContentLoaded', function() {
    updateAuthUI();
    
    // التحقق من وجود بيانات مستخدم محفوظة
    const savedUserData = localStorage.getItem('userData');
    if (savedUserData) {
        const userData = JSON.parse(savedUserData);
        isLoggedIn = true;
        currentUsername = userData.name;
        updateAuthUI();
    }
    
    // إضافة مستمع لتسجيل الخروج
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutUser);
    }
});

// إضافة أنماط للرسوم المتحركة
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .notification {
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
`;
document.head.appendChild(style);
// الجولة التعريفية
const tourContainer = document.getElementById('tourContainer');
const tourLauncher = document.getElementById('tourLauncher');
const tourSkip = document.getElementById('tourSkip');
const tourPrev = document.getElementById('tourPrev');
const tourNext = document.getElementById('tourNext');
const tourFinish = document.getElementById('tourFinish');
const tourTitle = document.getElementById('tourTitle');
const tourDescription = document.getElementById('tourDescription');
const tourProgressBar = document.querySelector('.tour-progress-bar');
const tourProgressSteps = document.querySelector('.tour-progress-steps');

// خطوات الجولة
const tourSteps = [
    {
        title: "مرحباً بك في منصة أبطال الوعي",
        description: "سنأخذك في جولة سريعة لتتعرف على أهم الميزات التي نقدمها",
        element: null,
        position: "center"
    },
    {
        title: "التنقل بين الصفحات",
        description: "استخدم القائمة الرئيسية للتنقل بين أقسام المنصة المختلفة",
        element: document.querySelector('nav'),
        position: "bottom"
    },
    {
        title: "الإبلاغ عن حالة",
        description: "يمكنك الإبلاغ عن حالات التنمر أو التحرش من خلال هذا الزر",
        element: document.getElementById('heroReportBtn'),
        position: "top"
    },
    {
        title: "أرقام الطوارئ",
        description: "هنا ستجد أهم أرقام الطوارئ للاتصال في الحالات الحرجة",
        element: document.querySelector('.emergency-numbers'),
        position: "top"
    },
    {
        title: "فحص الأمان",
        description: "يمكنك فحص الروابط والملفات للتأكد من سلامتها قبل استخدامها",
        element: document.querySelector('.security-check'),
        position: "top"
    },
    {
        title: "المساعد الافتراضي",
        description: "مساعدنا الافتراضي جاهز لمساعدتك في أي وقت",
        element: document.querySelector('.chatbot-container'),
        position: "left"
    }
];

let currentStep = 0;
let tourActive = false;

// بدء الجولة
function startTour() {
    tourActive = true;
    currentStep = 0;
    tourContainer.style.display = 'flex';
    showStep(currentStep);
}

// عرض خطوة الجولة
function showStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= tourSteps.length) return;
    
    const step = tourSteps[stepIndex];
    tourTitle.textContent = step.title;
    tourDescription.textContent = step.description;
    
    // تحديث شريط التقدم
    const progressPercent = ((stepIndex + 1) / tourSteps.length) * 100;
    tourProgressBar.style.width = `${progressPercent}%`;
    
    // تحديث أزرار التنقل
    tourPrev.style.display = stepIndex > 0 ? 'inline-block' : 'none';
    tourNext.style.display = stepIndex < tourSteps.length - 1 ? 'inline-block' : 'none';
    tourFinish.style.display = stepIndex === tourSteps.length - 1 ? 'inline-block' : 'none';
    
    // إخفاء جميع عناصر التظليل السابقة
    document.querySelectorAll('.tour-highlight').forEach(el => el.remove());
    
    // إذا كانت الخطوة مرتبطة بعنصر معين
    if (step.element) {
        // إنشاء عنصر التظليل
        const highlight = document.createElement('div');
        highlight.className = 'tour-highlight';
        
        // حساب موضع العنصر
        const rect = step.element.getBoundingClientRect();
        highlight.style.width = `${rect.width}px`;
        highlight.style.height = `${rect.height}px`;
        highlight.style.top = `${rect.top + window.scrollY}px`;
        highlight.style.left = `${rect.left + window.scrollX}px`;
        
        document.body.appendChild(highlight);
        
        // تمرير العنصر إلى منتصف الشاشة إذا لزم الأمر
        if (step.position !== "center") {
            step.element.scrollIntoView({ 
                behavior: 'smooth', 
                block: step.position === "top" ? 'start' : 
                       step.position === "bottom" ? 'end' : 'center'
            });
        }
    }
}

// الانتقال للخطوة التالية
function nextStep() {
    if (currentStep < tourSteps.length - 1) {
        currentStep++;
        showStep(currentStep);
    }
}

// الانتقال للخطوة السابقة
function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
    }
}

// إنهاء الجولة
function finishTour() {
    tourActive = false;
    tourContainer.style.display = 'none';
    document.querySelectorAll('.tour-highlight').forEach(el => el.remove());
    
    // حفظ في localStorage أن المستخدم قد أكمل الجولة
    localStorage.setItem('tourCompleted', 'true');
}

// تخطي الجولة
function skipTour() {
    finishTour();
}

// أحداث الجولة
tourLauncher.addEventListener('click', startTour);
tourSkip.addEventListener('click', skipTour);
tourPrev.addEventListener('click', prevStep);
tourNext.addEventListener('click', nextStep);
tourFinish.addEventListener('click', finishTour);

// إغلاق الجولة بالنقر خارجها
tourContainer.addEventListener('click', (e) => {
    if (e.target === tourContainer) {
        finishTour();
    }
});

// التحقق مما إذا كانت هذه هي المرة الأولى للمستخدم
document.addEventListener('DOMContentLoaded', function() {
    // انتظر قليلاً لتحميل الصفحة بالكامل
    setTimeout(() => {
        const tourCompleted = localStorage.getItem('tourCompleted');
        
        // إذا كانت هذه هي المرة الأولى، ابدأ الجولة تلقائياً بعد 3 ثوانٍ
        if (!tourCompleted) {
            setTimeout(() => {
                // اسأل المستخدم إذا كان يريد بدء الجولة
                if (confirm('مرحباً بك في منصة أبطال الوعي! هل تريد بدء جولة تعريفية بالمنصة؟')) {
                    startTour();
                } else {
                    localStorage.setItem('tourCompleted', 'true');
                }
            }, 3000);
        }
    }, 1000);
});

  // إدارة الشات بوت المحسن
        chatbotToggle.addEventListener('click', () => {
            chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
        });
        
        closeChatbot.addEventListener('click', () => {
            chatbotWindow.style.display = 'none';
        });
        
        sendMessage.addEventListener('click', sendChatMessage);
        
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
        
        // إدارة تسجيل الصوت في الشات بوت
        let mediaRecorder = null;
let currentStream = null;
let audioChunks = [];
let isRecording = false;

chatVoiceRecord.addEventListener('click', async () => {
    if (isRecording) {
        await stopRecording();
    } else {
        await startRecording();
    }
});

async function startRecording() {
    try {
        // التحقق من الدعم
        if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error('المتصفح لا يدعم التسجيل الصوتي');
        }

        showNotification('جاري تفعيل تسجيل الصوت...', 'info');
        
        // إغلاق أي stream سابق
        if (currentStream) {
            currentStream.getTracks().forEach(track => track.stop());
        }

        // طلب إذن الميكروفون
        currentStream = await navigator.mediaDevices.getUserMedia({ 
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            }
        });

        // إعداد MediaRecorder
        mediaRecorder = new MediaRecorder(currentStream);
        audioChunks = [];

        // معالجة البيانات
        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                audioChunks.push(event.data);
            }
        };

        // معالجة الانتهاء
        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { 
                type: mediaRecorder.mimeType || 'audio/webm' 
            });
            const audioUrl = URL.createObjectURL(audioBlob);
            
            addMessageToChat('', 'user', [], null, audioUrl);
            showNotification('تم إرسال التسجيل', 'success');
            
            // تنظيف
            currentStream.getTracks().forEach(track => track.stop());
            currentStream = null;
            isRecording = false;
            chatVoiceRecord.textContent = '🎤 تسجيل صوت';
        };

        // بدء التسجيل
        mediaRecorder.start();
        isRecording = true;
        chatVoiceRecord.textContent = '⏹️ إيقاف التسجيل';
        showNotification('جاري التسجيل... انقر للإيقاف', 'info');

    } catch (error) {
        console.error('خطأ في التسجيل:', error);
        showNotification('تعذر الوصول إلى الميكروفون', 'error');
        isRecording = false;
        chatVoiceRecord.textContent = '🎤 تسجيل صوت';
    }
}

async function stopRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
    }
}
        
        // إدارة إرفاق الملفات في الشات بوت
        chatAttachment.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    addMessageToChat(`تم إرفاق الملف: ${file.name}`, 'user');
                }
            };
            input.click();
        });
        // إرسال رسالة في الشات بوت
        function sendChatMessage() {
            const message = chatbotInput.value.trim();
            if (message) {
                addMessageToChat(message, 'user');
                chatbotInput.value = '';
                
                // إظهار مؤشر الكتابة
                const typingIndicator = document.createElement('div');
                typingIndicator.classList.add('chatbot-typing');
                typingIndicator.innerHTML = '<span></span><span></span><span></span>';
                chatbotMessages.appendChild(typingIndicator);
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                
                // محاكاة رد المساعد
                setTimeout(() => {
                    chatbotMessages.removeChild(typingIndicator);
                    
                    let response = "";
                    let options = [];
                    
                    if (message.includes('بلاغ') || message.includes('إبلاغ') || message.includes('أبلغ')) {
                        response = "للتقديم على بلاغ، يرجى تسجيل الدخول أولاً ثم النقر على زر 'الإبلاغ عن حالة' في الأعلى أو في الصفحة الرئيسية. هل تريد المساعدة في شيء آخر؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else if (message.includes('تنمر') || message.includes('تحرش') || message.includes('ابتزاز')) {
                        response = "أنا آسف لسماع أنك تواجه هذه المشكلة. يمكنني مساعدتك في تقديم بلاغ رسمي أو توجيهك إلى الجهات المختصة. هل تريد البدء في عملية الإبلاغ؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else if (message.includes('مساعدة') || message.includes('مساعده') || message.includes('مساعدة')) {
                        response = "يمكنني مساعدتك في: الإبلاغ عن حالات التنمر والتحرش، تقديم معلومات عن الجهات الداعمة، الإجابة على استفساراتك. ما هي المساعدة التي تحتاجها بالتحديد؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else if (message.includes('رقم') || message.includes('هاتف') || message.includes('اتصال')) {
                        response = "يمكنك الاتصال بأرقام الطوارئ الظاهرة على الموقع: الشرطة (122)، الإسعاف (123)، المركز القومي للطفولة (16000)، خط مساعدة مكافحة التنمر (16528).";
                        options = ['أرقام الطوارئ', 'كيف أقدم بلاغ؟', 'الدعم النفسي'];
                    } else if (message.includes('دعم') || message.includes('نفسي') || message.includes('الإستشاري المتخصص')) {
                        response = "نوفر خدمات الدعم النفسي من خلال مستشارين متخصصين على مدار الساعة. يمكنك طلب التحدث مع مستشار بالنقر على زر 'التحدث مع الإستشاري المتخصص' في الصفحة الرئيسية.";
                        options = ['الدعم النفسي', 'كيف أقدم بلاغ؟', 'أرقام الطوارئ'];
                    } else if (message.includes('بث') || message.includes('مباشر')) {
                        response = "خاصية البث المباشر متاحة للبلاغات العاجلة فقط. عند تقديم بلاغ عاجل، سيتم تفعيل البث المباشر تلقائياً لتوثيق الواقعة في الوقت الفعلي.";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else {
                        response = "أنا هنا لمساعدتك في أي استفسار يتعلق بالتنمر أو التحرش. يمكنني مساعدتك في تقديم بلاغ، أو إرشادك إلى جهات الدعم، أو الإجابة على أسئلتك. كيف يمكنني مساعدتك؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    }
                    
                    addMessageToChat(response, 'bot', options);
                }, 1500);
            }
        }
        
        // إضافة خيارات إلى رسالة البوت
        function addOptionsToChat(options) {
            const optionsContainer = document.createElement('div');
            optionsContainer.classList.add('chatbot-options');
            
            options.forEach(option => {
                const button = document.createElement('button');
                button.classList.add('chatbot-option');
                button.textContent = option;
                button.setAttribute('data-option', option);
                button.addEventListener('click', () => {
                    addMessageToChat(option, 'user');
                    
                    // محاكاة رد البوت على الخيار
                    setTimeout(() => {
                        let response = "";
                        if (option === 'كيف أقدم بلاغ؟') {
                            response = "للتقديم على بلاغ، يرجى تسجيل الدخول أولاً ثم النقر على زر 'الإبلاغ عن حالة' في الأعلى أو في الصفحة الرئيسية. ستجد هناك نموذجاً مفصلاً لتعبئة البيانات المطلوبة.";
                        } else if (option === 'أرقام الطوارئ') {
                            response = "أرقام الطوارئ الهامة: الشرطة (122)، الإسعاف (123)، المركز القومي للطفولة (16000)، خط مساعدة مكافحة التنمر (16528). لا تتردد في الاتصال بهم في الحالات الطارئة.";
                        } else if (option === 'الدعم النفسي') {
                            response = "نوفر خدمات الدعم النفسي من خلال مستشارين متخصصين على مدار الساعة. يمكنك طلب التحدث مع مستشار بالنقر على زر 'التحدث مع الإستشاري المتخصص' في الصفحة الرئيسية.";
                        }
                        
                        addMessageToChat(response, 'bot', ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي']);
                    }, 500);
                });
                
                optionsContainer.appendChild(button);
            });
            
            return optionsContainer;
        }
        
        function addMessageToChat(message, sender, options = [], image = null, audio = null) {
            const messageElement = document.createElement('div');
            messageElement.classList.add('message');
            messageElement.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
            
            if (image) {
                const imgElement = document.createElement('img');
                imgElement.src = image;
                imgElement.style.maxWidth = '100%';
                imgElement.style.borderRadius = '10px';
                imgElement.style.marginBottom = '10px';
                messageElement.appendChild(imgElement);
            }
            
            if (audio) {
                const audioElement = document.createElement('audio');
                audioElement.controls = true;
                audioElement.src = audio;
                audioElement.style.width = '100%';
                audioElement.style.marginBottom = '10px';
                messageElement.appendChild(audioElement);
            }
            
            if (message) {
                const messageText = document.createElement('div');
                messageText.textContent = message;
                messageElement.appendChild(messageText);
            }
            
            const messageTime = document.createElement('div');
            messageTime.classList.add('message-time');
            messageTime.textContent = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
            messageElement.appendChild(messageTime);
            
            if (sender === 'bot' && options.length > 0) {
                const optionsContainer = addOptionsToChat(options);
                messageElement.appendChild(optionsContainer);
            }
            
            chatbotMessages.appendChild(messageElement);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            
            // تفعيل القارئ الصوتي إذا كان مفعلاً
            if (sender === 'bot' && message && textToSpeechToggle.checked) {
                speakText(message);
            }
        }

          // إدارة إمكانية الوصول
        accessibilityBtn.addEventListener('click', () => {
            accessibilityPanel.style.display = accessibilityPanel.style.display === 'block' ? 'none' : 'block';
        });
        
        fontSizeSelect.addEventListener('change', () => {
            document.body.classList.remove('text-large', 'text-xlarge');
            
            if (fontSizeSelect.value === 'large') {
                document.body.classList.add('text-large');
            } else if (fontSizeSelect.value === 'xlarge') {
                document.body.classList.add('text-xlarge');
            }
        });
        
        highContrastToggle.addEventListener('change', () => {
            document.body.classList.toggle('high-contrast');
        });
        
        textToSpeechToggle.addEventListener('change', () => {
            if (textToSpeechToggle.checked) {
                initTextToSpeech();
                showNotification('تم تفعيل القارئ الصوتي', 'success');
            } else {
                if (speechSynthesis) {
                    speechSynthesis.cancel();
                }
                showNotification('تم إيقاف القارئ الصوتي', 'info');
            }
        });
        
        // تهيئة القارئ الصوتي
function initTextToSpeech() {
    if ('speechSynthesis' in window) {
        return true;
    } else {
        showNotification('المتصفح لا يدعم القارئ الصوتي', 'error');
        return false;
    }
}

// دالة القراءة الصوتية
function speakText(text) {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.8;
    utterance.pitch = 1;
    
    speechSynthesis.speak(utterance);
}

// إضافة مستمعي الأحداث المفقودين
document.addEventListener('DOMContentLoaded', function() {
    // تأكد من وجود العناصر قبل إضافة المستمعين
    const accessibilityBtn = document.getElementById('accessibilityBtn');
    const accessibilityPanel = document.getElementById('accessibilityPanel');
    const fontSizeSelect = document.getElementById('fontSizeSelect');
    const highContrastToggle = document.getElementById('highContrastToggle');
    const textToSpeechToggle = document.getElementById('textToSpeechToggle');
    
    if (accessibilityBtn && accessibilityPanel) {
        accessibilityBtn.addEventListener('click', () => {
            const isVisible = accessibilityPanel.style.display === 'block';
            accessibilityPanel.style.display = isVisible ? 'none' : 'block';
        });
    }
    
    if (fontSizeSelect) {
        fontSizeSelect.addEventListener('change', (e) => {
            document.body.className = document.body.className.replace(/text-\w+/g, '');
            if (e.target.value !== 'normal') {
                document.body.classList.add(`text-${e.target.value}`);
            }
        });
    }
    
    if (highContrastToggle) {
        highContrastToggle.addEventListener('change', (e) => {
            document.body.classList.toggle('high-contrast', e.target.checked);
        });
    }
    
    if (textToSpeechToggle) {
        textToSpeechToggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                if (initTextToSpeech()) {
                    showNotification('تم تفعيل القارئ الصوتي', 'success');
                }
            } else {
                speechSynthesis.cancel();
                showNotification('تم إيقاف القارئ الصوتي', 'info');
            }
        });
    }
});
        // إدارة القائمة المتحركة
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });


         // فحص الروابط والملفات (محاكاة)
        function checkSecurity(input) {
            return new Promise((resolve) => {
                // محاكاة عملية الفحص
                setTimeout(() => {
                    const random = Math.random();
                    if (random < 0.7) {
                        resolve({ safe: true, message: "✓ الرابط/الملف آمن ولا يحتوي على تهديدات" });
                    } else if (random < 0.9) {
                        resolve({ safe: false, message: "⚠️ تحذير: هذا الرابط/الملف قد يحتوي على محتوى مشبوه" });
                    } else {
                        resolve({ safe: false, message: "✗ خطر: تم اكتشاف تهديد محتمل في هذا الرابط/الملف" });
                    }
                }, 2000);
            });
        }
