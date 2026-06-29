// JS Login Page
function toggleMobileMenu() {
    const menu = document.getElementById('nav-links-menu');
    menu.classList.toggle('open');
}

function togglePasswordView() {
    const passwordField = document.getElementById('password');
    const icon = document.querySelector('.password-toggle');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        passwordField.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}


// JS Index Page
const data = {
    emp: [
        { title: "الرعاية الأولية", icon: "fa-solid fa-heart-pulse", bg: "bg-purple" },
        { title: "National Program for Monitoring Epidemic Diseases", icon: "fa-solid fa-shield-virus", bg: "bg-purple" },
        { title: "المراسلات", icon: "fa-solid fa-comments", bg: "bg-orange" },
        { title: "نظام شؤون الموظفين", icon: "fa-solid fa-users", bg: "bg-teal" },
        { title: "نظام رصد كورونا", icon: "fa-solid fa-virus-covid", bg: "bg-pink" },
        { title: "نظام مكافحة العدوى", icon: "fa-solid fa-hands-bubbles", bg: "bg-blue" },
        { title: "نظام الاتصالات", icon: "fa-solid fa-headset", bg: "bg-orange" },
        { title: "Ministry of Health Assessment Tools- MOHT", icon: "fa-solid fa-clipboard-list", bg: "bg-blue" },
        { title: "نظام البروتوكولات", icon: "fa-solid fa-file-contract", bg: "bg-blue" },
        { title: "نظام النقل والمواصلات", icon: "fa-solid fa-bus", bg: "bg-pink" },
        { title: "المراسلات الداخلية", icon: "fa-solid fa-paper-plane", bg: "bg-orange" },
        { title: "شؤون الموظفين - لوحة المعلومات", icon: "fa-solid fa-chart-pie", bg: "bg-teal" }
    ],
    cit: [
        { title: "نظام التطوع", icon: "fa-solid fa-hand-holding-heart", bg: "bg-orange" },
        { title: "مزاولة المهنة", icon: "fa-solid fa-user-doctor", bg: "bg-teal" },
        { title: "تدريب طلبة الجامعات", icon: "fa-solid fa-graduation-cap", bg: "bg-purple" }
    ]
};

const grid = document.getElementById('services-grid');
const header = document.getElementById('main-bar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

function toggleMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('show');
}

function renderCards(type) {
    grid.innerHTML = '';
    data[type].forEach(item => {
        grid.innerHTML += `
                    <a href="#" class="card" data-title="${item.title}">
                        <div class="icon-wrapper ${item.bg}">
                            <i class="${item.icon}"></i>
                        </div>
                        <h3>${item.title}</h3>
                    </a>
                `;
    });
}

function switchTab(type) {
    document.getElementById('btn-emp').classList.remove('active');
    document.getElementById('btn-cit').classList.remove('active');
    document.getElementById('btn-' + type).classList.add('active');
    document.getElementById('search-input').value = '';
    renderCards(type);
}

function filterCards() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const title = card.getAttribute('data-title').toLowerCase();
        card.style.display = title.includes(query) ? 'flex' : 'none';
    });
}

window.onload = () => renderCards('emp');


//  menu toggle 

function toggleProfileMenu() {
    const menu = document.getElementById("profileMenu");

    if (menu.classList.contains("show")) {
        menu.style.maxHeight = "0";
        menu.style.opacity = "0";

        setTimeout(() => {
            menu.classList.remove("show");
        }, 300);

    } else {
        menu.classList.add("show");
        menu.style.maxHeight = menu.scrollHeight + "px";
        menu.style.opacity = "1";
    }
}

/* إغلاق القائمة عند الضغط خارجها */
document.addEventListener("click", function (e) {

    const menu = document.getElementById("profileMenu");
    const userSide = document.querySelector(".user-side");

    if (!userSide.contains(e.target) && menu.classList.contains("show")) {

        menu.style.maxHeight = "0";
        menu.style.opacity = "0";

        setTimeout(() => {
            menu.classList.remove("show");
        }, 300);
    }

});


/* ==========================================
   Show / Hide Password
========================================== */

document.querySelectorAll(".toggle-password").forEach(toggle => {

    toggle.addEventListener("click", function () {

        const input = this.previousElementSibling;
        const icon = this.querySelector("i");

        if (input.type === "password") {
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }

    });

});


/* ==========================================
   Password Strength
========================================== */

const password = document.getElementById("newPassword");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

password.addEventListener("input", function () {

    let value = this.value;
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    switch (score) {

        case 0:
        case 1:
            strengthFill.style.width = "25%";
            strengthFill.style.background = "#ef4444";
            strengthText.innerHTML = "🔴 كلمة المرور ضعيفة";
            break;

        case 2:
        case 3:
            strengthFill.style.width = "60%";
            strengthFill.style.background = "#f59e0b";
            strengthText.innerHTML = "🟠 كلمة المرور متوسطة";
            break;

        case 4:
            strengthFill.style.width = "85%";
            strengthFill.style.background = "#10b981";
            strengthText.innerHTML = "🟢 كلمة المرور قوية";
            break;

        case 5:
            strengthFill.style.width = "100%";
            strengthFill.style.background =
                "linear-gradient(90deg,#16a34a,#22c55e)";
            strengthText.innerHTML = "🟢 كلمة المرور قوية جداً";
            break;
    }

});


/* ==========================================
   Confirm Password
========================================== */

const confirmPassword = document.getElementById("confirmPassword");
const matchText = document.getElementById("matchText");

confirmPassword.addEventListener("input", function () {

    if (this.value === "") {

        matchText.innerHTML = "";
        return;

    }

    if (this.value === password.value) {

        matchText.innerHTML =
            '<i class="fa-solid fa-circle-check success-icon"></i> كلمة المرور متطابقة'; matchText.style.color = "#16a34a";

    } else {

        matchText.innerHTML =
            '<i class="fa-solid fa-circle-xmark error-icon"></i> كلمة المرور غير متطابقة'; matchText.style.color = "#ef4444";

    }

});


/* ==========================================
   Phone Validation
========================================== */

const phone = document.getElementById("phone");
const phoneText = document.getElementById("phoneText");

phone.addEventListener("input", function () {

    this.value = this.value.replace(/\D/g, "");

    if (this.value.length > 10)
        this.value = this.value.substring(0, 10);

    if (this.value.length === 0) {

        phoneText.innerHTML = "";
        return;

    }

    if (/^05\d{8}$/.test(this.value)) {

        phoneText.innerHTML =
            '<i class="fa-solid fa-circle-check success-icon"></i> رقم الهاتف صحيح'; phoneText.style.color = "#16a34a";

    } else {


        phoneText.innerHTML =
            '<i class="fa-solid fa-circle-xmark error-icon"></i> يجب أن يبدأ بـ 05 ويتكون من 10 أرقام';
        phoneText.style.color = "#ef4444";

    }

});


/* ==========================================
   Save
========================================== */

const form = document.getElementById("passwordForm");
const currentPassword = document.getElementById("currentPassword");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // كلمة المرور الحالية
    if (currentPassword.value.trim() === "") {

        alert("يرجى إدخال كلمة المرور الحالية");

        currentPassword.focus();

        return;
    }

    // كلمة المرور الجديدة
    if (password.value.trim() === "") {

        alert("يرجى إدخال كلمة المرور الجديدة");

        password.focus();

        return;
    }

    // الحد الأدنى
    if (password.value.length < 6) {

        alert("يجب أن تكون كلمة المرور 6 أحرف على الأقل");

        password.focus();

        return;
    }

    // تأكيد كلمة المرور
    if (confirmPassword.value.trim() === "") {

        alert("يرجى تأكيد كلمة المرور");

        confirmPassword.focus();

        return;
    }

    // التطابق
    if (confirmPassword.value !== password.value) {

        alert("كلمتا المرور غير متطابقتين");

        confirmPassword.focus();

        return;
    }

    // الهاتف
    if (phone.value.trim() === "") {

        alert("يرجى إدخال رقم الهاتف");

        phone.focus();

        return;
    }

    // التحقق من الهاتف
    if (!/^05\d{8}$/.test(phone.value)) {

        alert("رقم الهاتف يجب أن يبدأ بـ 05 ويتكون من 10 أرقام");

        phone.focus();

        return;
    }

    const btn = document.querySelector(".btn-save");

    btn.disabled = true;

    btn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> جاري الحفظ...';

    setTimeout(() => {

        btn.innerHTML =
            '<i class="fa-solid fa-check"></i> تم الحفظ';

        document.getElementById("toast")
            .classList.add("show");

        setTimeout(() => {

            document.getElementById("toast")
                .classList.remove("show");

            btn.innerHTML =
                '<i class="fa-solid fa-floppy-disk"></i> <span>حفظ التعديلات</span>';

            btn.disabled = false;

        }, 2500);

    }, 1200);

});