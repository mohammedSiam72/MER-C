// vildate login
function handleMockSubmit(event) {
    event.preventDefault();

    const idInput = document.querySelector('.field-wrapper input:not([type="password"])');
    const passwordInput = document.querySelector('.field-wrapper input[type="password"]');
    const btn = document.getElementById('submit-btn-text');

    if (!idInput || !passwordInput) return;

    let isFormValid = true;
    clearAllErrors();

    const idValue = idInput.value.trim();
    if (!idValue) {
        showError(idInput, 'يرجى إدخال رقم الهوية');
        isFormValid = false;
    } else if (!/^\d+$/.test(idValue)) {
        showError(idInput, 'رقم الهوية يجب أن يحتوي على أرقام فقط');
        isFormValid = false;
    } else if (idValue.length !== 9) {
        showError(idInput, `رقم الهوية ناقص (أدخلت ${idValue.length} من 9 أرقام)`);
        isFormValid = false;
    }

    const passwordValue = passwordInput.value;
    if (!passwordValue) {
        showError(passwordInput, 'يرجى إدخال كلمة المرور');
        isFormValid = false;
    } else if (passwordValue.length < 6) {
        showError(passwordInput, 'كلمة المرور ضعيفة جداً ولا تقل عن 6 خانات');
        isFormValid = false;
    }

    if (!isFormValid) return;

    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري تشفير بيانات الدخول...';

    setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> <span>تسجيل دخول الموظفين</span>';
        showSuccessModal();
    }, 1400);
}

function showSuccessModal() {
    if (!document.getElementById('modal-glass-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-glass-styles';
        style.innerHTML = `
            .custom-popup-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0, 0, 0, 0.3); backdrop-filter: blur(8px);
                display: flex; align-items: center; justify-content: center;
                z-index: 10000; opacity: 0; transition: opacity 0.3s ease;
            }
            .custom-popup-card {
                background: rgba(255, 255, 255, 0.75); backdrop-filter: blur(16px);
                border: 1px solid rgba(255, 255, 255, 0.5); border-radius: 20px;
                padding: 35px 25px; width: 350px; text-align: center;
                box-shadow: 0 25px 50px rgba(0,0,0,0.1);
                transform: scale(0.7); transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                direction: rtl; font-family: inherit;
            }
            .custom-popup-overlay.active { opacity: 1; }
            .custom-popup-overlay.active .custom-popup-card { transform: scale(1); }
            .popup-icon-box {
                width: 75px; height: 75px; background: rgba(46, 196, 182, 0.15);
                color: linear-gradient(135deg, #009a87 0%, #0e7a8e 70%); border-radius: 50%; display: flex;
                align-items: center; justify-content: center; margin: 0 auto 20px;
                font-size: 38px; animation: popIcon 0.5s ease forwards;
            }
            .custom-popup-card h2 { margin: 0 0 10px; color: #1a1a1a; font-size: 22px; font-weight: 700; }
            .custom-popup-card p { margin: 0 0 25px; color: #555; font-size: 15px; }
            .custom-popup-btn {
                background: linear-gradient(135deg, #009a87 0%, #0e7a8e 70%); color: #fff; border: none; padding: 12px 30px;
                border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer;
                transition: background 0.2s, transform 0.1s; width: 100%;
            }
            .custom-popup-btn:hover { background: #e9f5f500; color: #0e7a8e ; border: 2px solid; border-color: #0e7a8e ; }
            .custom-popup-btn:active { transform: scale(0.98); }
            @keyframes popIcon { from { transform: scale(0); } to { transform: scale(1); } }
        `;
        document.head.appendChild(style);
    }

    const overlay = document.createElement('div');
    overlay.className = 'custom-popup-overlay';
    overlay.innerHTML = `
        <div class="custom-popup-card">
            <div class="popup-icon-box">
                <i class="fa-solid fa-circle-check"></i>
            </div>
            <h2>تم تسجيل الدخول بنجاح</h2>
            <p>مرحباً بك في بوابة الخدمات الرقمية.</p>
            <button class="custom-popup-btn" onclick="closeSuccessModal(this)">موافق</button>
        </div>
    `;

    document.body.appendChild(overlay);
    setTimeout(() => overlay.classList.add('active'), 10);
}

function closeSuccessModal(button) {
    const overlay = button.closest('.custom-popup-overlay');
    overlay.classList.remove('active');
    setTimeout(() => overlay.remove(), 300);
}

function showError(inputElement, message) {
    const fieldWrapper = inputElement.closest('.field-wrapper');
    const formGroup = inputElement.closest('.form-group');

    removeError(inputElement);
    if (fieldWrapper) fieldWrapper.classList.add('has-error');

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message-text';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;

    if (formGroup) formGroup.appendChild(errorDiv);
}

function removeError(inputElement) {
    const fieldWrapper = inputElement.closest('.field-wrapper');
    const formGroup = inputElement.closest('.form-group');

    if (fieldWrapper) fieldWrapper.classList.remove('has-error');
    if (formGroup) {
        const existingError = formGroup.querySelector('.error-message-text');
        if (existingError) {
            existingError.remove();
        }
    }
}

function clearAllErrors() {
    document.querySelectorAll('.field-wrapper').forEach(el => el.classList.remove('has-error'));
    document.querySelectorAll('.error-message-text').forEach(el => el.remove());
}

document.readySetup = (() => {
    const idInput = document.querySelector('.field-wrapper input:not([type="password"])');
    const passwordInput = document.querySelector('.field-wrapper input[type="password"]');

    if (idInput) {
        idInput.addEventListener('input', function () {
            const idValue = this.value.trim();
            removeError(this);
            if (idValue.length === 0) {
                showError(this, 'يرجى إدخال رقم الهوية');
            } else if (idValue.length < 9) {
                showError(this, `رقم الهوية ناقص (أدخلت ${idValue.length} من 9 أرقام)`);
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', function () {
            const passwordValue = this.value;
            removeError(this);
            if (passwordValue.length === 0) {
                showError(this, 'يرجى إدخال كلمة المرور');
            }
        });
    }
})();