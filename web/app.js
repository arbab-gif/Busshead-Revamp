(function () {
  const screens = document.querySelectorAll('.screen');
  const history = [];
  let otpContext = 'signup'; // 'signup' | 'reset'
  let otpTimerInterval = null;

  function showScreen(id, opts) {
    opts = opts || {};
    const current = document.querySelector('.screen.active');
    if (current && !opts.skipHistory) history.push(current.id);
    screens.forEach((s) => s.classList.remove('active'));
    const next = document.getElementById(id);
    next.classList.add('active');
    next.querySelector('.screen') // no-op guard
    const viewport = document.querySelector('.viewport');
    viewport.scrollTop = 0;
  }

  function goBack() {
    const prev = history.pop();
    if (prev) showScreen(prev, { skipHistory: true });
  }

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => showScreen('screen-' + el.dataset.nav));
  });
  document.querySelectorAll('[data-back]').forEach((el) => {
    el.addEventListener('click', goBack);
  });

  // Splash auto-advance
  setTimeout(() => showScreen('screen-login', { skipHistory: true }), 1900);

  // Password visibility toggles
  document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      input.type = input.type === 'password' ? 'text' : 'password';
    });
  });

  // Checkbox rows
  document.querySelectorAll('[data-checkbox]').forEach((row) => {
    const checkboxInput = row.querySelector('input[type="checkbox"]');
    row.addEventListener('click', (e) => {
      if (e.target === checkboxInput) return;
      checkboxInput.checked = !checkboxInput.checked;
      row.classList.toggle('checked', checkboxInput.checked);
    });
  });

  // Confirm-password live validation
  document.querySelectorAll('[data-confirm-of]').forEach((confirmInput) => {
    const form = confirmInput.closest('form');
    const sourceInput = form.querySelector(`[name="${confirmInput.dataset.confirmOf}"]`);
    const errorEl = form.querySelector(`[data-error-for="${confirmInput.name}"]`);
    function validate() {
      if (confirmInput.value && confirmInput.value !== sourceInput.value) {
        confirmInput.classList.add('error');
        if (errorEl) errorEl.textContent = 'Passwords do not match';
        return false;
      }
      confirmInput.classList.remove('error');
      if (errorEl) errorEl.textContent = '';
      return true;
    }
    confirmInput.addEventListener('input', validate);
    sourceInput.addEventListener('input', validate);
    confirmInput._validate = validate;
  });

  function submitWithLoading(button, delay, onDone) {
    button.classList.add('loading');
    button.disabled = true;
    setTimeout(() => {
      button.classList.remove('loading');
      button.disabled = false;
      onDone();
    }, delay);
  }

  // LOGIN
  document.querySelector('[data-form="login"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    submitWithLoading(btn, 700, () => showScreen('screen-home'));
  });

  // SIGN UP
  document.querySelector('[data-form="signup"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const confirmInput = form.querySelector('[data-confirm-of]');
    if (confirmInput && !confirmInput._validate()) return;
    const btn = form.querySelector('button[type="submit"]');
    submitWithLoading(btn, 700, () => showScreen('screen-profile'));
  });

  // COMPLETE PROFILE
  document.querySelector('[data-form="profile"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    submitWithLoading(btn, 700, () => {
      otpContext = 'signup';
      openOtp('abc@gmail.com');
    });
  });

  // Avatar upload
  const avatarInput = document.getElementById('avatarInput');
  const avatarCircle = document.getElementById('avatarCircle');
  document.getElementById('uploadBtn').addEventListener('click', () => avatarInput.click());
  avatarCircle.addEventListener('click', (e) => {
    if (e.target === avatarInput) return;
  });
  avatarInput.addEventListener('change', () => {
    const file = avatarInput.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    avatarCircle.innerHTML = `<img src="${url}" alt="Avatar preview" />`;
    avatarCircle.appendChild(avatarInput);
    document.getElementById('uploadBtn').textContent = 'Change';
  });

  // FORGOT PASSWORD
  document.querySelector('[data-form="forgot"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    submitWithLoading(btn, 700, () => {
      otpContext = 'reset';
      openOtp('abc@gmail.com');
    });
  });

  // SET NEW PASSWORD
  document.querySelector('[data-form="reset"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const confirmInput = form.querySelector('[data-confirm-of]');
    if (confirmInput && !confirmInput._validate()) return;
    const btn = form.querySelector('button[type="submit"]');
    submitWithLoading(btn, 700, () => showScreen('screen-login', { skipHistory: true }));
  });

  // OTP screen
  const otpBoxes = Array.from(document.querySelectorAll('.otp-box'));
  const verifyBtn = document.getElementById('verifyBtn');
  const resendBtn = document.getElementById('resendBtn');
  const otpTimerEl = document.getElementById('otpTimer');
  const otpSubtitle = document.getElementById('otpSubtitle');

  function openOtp(email) {
    otpSubtitle.innerHTML = `Enter a verification code send to <b>${email}</b>`;
    otpBoxes.forEach((b) => { b.value = ''; b.classList.remove('filled'); });
    verifyBtn.disabled = true;
    startOtpTimer();
    showScreen('screen-otp');
    setTimeout(() => otpBoxes[0].focus(), 300);
  }

  function startOtpTimer() {
    clearInterval(otpTimerInterval);
    let seconds = 59;
    resendBtn.disabled = true;
    otpTimerEl.textContent = `(00:${String(seconds).padStart(2, '0')})`;
    otpTimerInterval = setInterval(() => {
      seconds -= 1;
      if (seconds <= 0) {
        clearInterval(otpTimerInterval);
        otpTimerEl.textContent = 'Code expired';
        resendBtn.disabled = false;
        return;
      }
      otpTimerEl.textContent = `(00:${String(seconds).padStart(2, '0')})`;
    }, 1000);
  }

  resendBtn.addEventListener('click', () => startOtpTimer());

  function checkOtpComplete() {
    verifyBtn.disabled = !otpBoxes.every((b) => b.value.length === 1);
  }

  otpBoxes.forEach((box, i) => {
    box.addEventListener('input', () => {
      box.value = box.value.replace(/\D/g, '').slice(-1);
      box.classList.toggle('filled', !!box.value);
      if (box.value && i < otpBoxes.length - 1) otpBoxes[i + 1].focus();
      checkOtpComplete();
    });
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !box.value && i > 0) otpBoxes[i - 1].focus();
    });
    box.addEventListener('paste', (e) => {
      e.preventDefault();
      const digits = (e.clipboardData.getData('text').match(/\d/g) || []).slice(0, otpBoxes.length);
      digits.forEach((d, idx) => {
        otpBoxes[idx].value = d;
        otpBoxes[idx].classList.add('filled');
      });
      checkOtpComplete();
      otpBoxes[Math.min(digits.length, otpBoxes.length - 1)].focus();
    });
  });

  document.querySelector('[data-form="otp"]').addEventListener('submit', (e) => {
    e.preventDefault();
    submitWithLoading(verifyBtn, 700, () => {
      clearInterval(otpTimerInterval);
      if (otpContext === 'reset') showScreen('screen-reset');
      else showScreen('screen-home', { skipHistory: true });
    });
  });
})();
