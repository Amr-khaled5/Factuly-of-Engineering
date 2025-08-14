// Validation + Navigation for index.html
// لو المستخدم مش في صفحة التسجيل ومش مسجل دخول، رجعه للتسجيل

(function () {
  const form = document.getElementById('registerForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const errorBox = document.getElementById('formError');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = (nameInput.value || '').trim();
    const email = (emailInput.value || '').trim();

    // رسائل مطلوبة
    if (!name && !email) {
      errorBox.textContent = 'Please enter your name and email';
      return;
    }
    if (!name) {
      errorBox.textContent = 'Please enter your name';
      return;
    }
    if (!email) {
      errorBox.textContent = 'Please enter your email';
      return;
    }

    // شرط الإيميل: لازم يحتوي على @ و .com حسب طلبك
    const hasAt = email.includes('@');
    const hasDotCom = /\.com$/i.test(email);
    if (!(hasAt && hasDotCom)) {
      errorBox.textContent = 'Please enter a valid email';
      return;
    }

    errorBox.textContent = '';
    // نجاح -> روح لصفحة الأقسام
    window.location.href = 'departments.html';
  });
})();