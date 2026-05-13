document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('payment-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    const totalDisplay = document.querySelector('.total-amount');
    const addonChecks = document.querySelectorAll('.addon-item input[type="checkbox"]');
    
    let basePrice = 12950;

    addonChecks.forEach(check => {
        check.addEventListener('change', () => {
            updateTotal();
        });
    });

    function updateTotal() {
        let extra = 0;
        addonChecks.forEach(check => {
            if (check.checked) {
                const priceText = check.closest('.addon-item').querySelector('span').innerText;
                extra += parseInt(priceText.replace(/[^0-9]/g, ''));
            }
        });
        totalDisplay.innerText = `$ ${ (basePrice + extra).toLocaleString() }`;
    }

    // Dynamic Arrival Estimate
    const shippingRadios = document.querySelectorAll('input[name="shipping"]');
    const arrivalDateDisplay = document.getElementById('arrival-date');

    shippingRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'cyber') {
                arrivalDateDisplay.innerText = '2026-05-15 // APPROX_48H';
                arrivalDateDisplay.style.color = 'var(--neon-lime)';
            } else {
                arrivalDateDisplay.innerText = '2026-05-20 // APPROX_7_DAYS';
                arrivalDateDisplay.style.color = '#888';
            }
        });
    });

    // Add real-time validation feedback
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });

        input.addEventListener('input', () => {
            if (input.classList.contains('invalid-input')) {
                input.classList.remove('invalid-input');
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        inputs.forEach(input => {
            if (!validateInput(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            handleSuccess();
        } else {
            console.warn('SYSTEM_ERROR: INVALID_INPUT_DETECTED');
        }
    });

    function validateInput(input) {
        let isValid = true;
        const value = input.value.trim();

        // Basic check for empty fields
        if (!value || (input.type === 'checkbox' && !input.checked)) {
            isValid = false;
        }

        // Email specific check
        if (input.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
            }
        }

        // Phone specific check (Taiwan format 09xxxxxxxx)
        if (input.type === 'tel' && value) {
            const phoneRegex = /^09\d{8}$/;
            if (!phoneRegex.test(value.replace(/-/g, ''))) {
                isValid = false;
            }
        }

        // Password specific check (min 6 chars)
        if (input.type === 'password' && value) {
            if (value.length < 6) {
                isValid = false;
            }
        }

        // Apply visual feedback
        if (!isValid) {
            input.classList.add('invalid-input');
        } else {
            input.classList.remove('invalid-input');
        }

        return isValid;
    }

    function handleSuccess() {
        const btn = document.getElementById('submit-btn');
        const overlay = document.getElementById('success-overlay');
        
        btn.innerText = 'PROCESSING_PAYMENT...';
        btn.style.pointerEvents = 'none';
        btn.style.backgroundColor = '#9000FF';

        setTimeout(() => {
            overlay.classList.remove('hidden');
            btn.innerText = 'INITIALIZE_PAYMENT';
            btn.style.pointerEvents = 'auto';
            btn.style.backgroundColor = '';
        }, 1500);
    }

    // Interactive Glitch Effect on Title
    const title = document.querySelector('.glitch-text');
    setInterval(() => {
        title.style.transform = `translate(${Math.random() * 2 - 1}px, ${Math.random() * 2 - 1}px)`;
        setTimeout(() => {
            title.style.transform = 'translate(0,0)';
        }, 50);
    }, 3000);
});
