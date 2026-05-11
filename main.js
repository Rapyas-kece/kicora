/* =====================================================
   KICORA – main.js
   Logika: Close Top-Banner saat tombol ✕ diklik
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ── Top-Banner: Close Button ──
    const banner      = document.querySelector('.Top-Banner');
    const closeButton = document.querySelector('.Top-Banner__close');

    if (closeButton && banner) {
        closeButton.addEventListener('click', () => {
            // Animasi slide-up lalu hilang
            banner.style.transition  = 'max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease';
            banner.style.maxHeight   = '0';
            banner.style.opacity     = '0';
            banner.style.paddingTop  = '0';
            banner.style.paddingBottom = '0';
            banner.style.overflow    = 'hidden';
        });
    }

    const bookingForm = document.querySelector('.Booking-Form');
    const fieldInput  = document.getElementById('select-field');
    const dateInput   = document.getElementById('booking-date');
    const timeInput   = document.getElementById('booking-time');
    
    const fpModal     = document.getElementById('fp-modal');
    const dpModal     = document.getElementById('dp-modal');
    const tpModal     = document.getElementById('tp-modal');

    // ── Helper to Close All Modals ──
    const closeAllModals = () => {
        if (fpModal) fpModal.style.display = 'none';
        if (dpModal) dpModal.style.display = 'none';
        if (tpModal) tpModal.style.display = 'none';
    };

    // ── Field Picker Logic ──
    if (fieldInput && fpModal) {
        fieldInput.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllModals();
            fpModal.style.display = 'block';
        });
        const fpItems = fpModal.querySelectorAll('.FieldPicker-Item');
        fpItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                fieldInput.value = item.getAttribute('data-value');
                fpModal.style.display = 'none';
            });
        });
    }

    // ── Date Picker Logic ──
    if (dateInput && dpModal) {
        dateInput.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllModals();
            dpModal.style.display = 'block';
        });
        const dpDays = dpModal.querySelectorAll('.DatePicker-Day');
        dpDays.forEach(day => {
            day.addEventListener('click', (e) => {
                e.stopPropagation();
                dpModal.querySelectorAll('.DatePicker-Day').forEach(d => d.classList.remove('selected'));
                day.classList.add('selected');
                dateInput.value = `0${day.innerText}/06/2026`.replace('00', '0'); // Simple mockup logic
                dpModal.style.display = 'none';
            });
        });
    }

    // ── Time Picker Logic ──
    if (timeInput && tpModal) {
        timeInput.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllModals();
            tpModal.style.display = 'block';
        });
        const tpSlots = tpModal.querySelectorAll('.TimePicker-Slot.available');
        tpSlots.forEach(slot => {
            slot.addEventListener('click', (e) => {
                e.stopPropagation();
                tpModal.querySelectorAll('.TimePicker-Slot').forEach(s => s.classList.remove('selected'));
                slot.classList.add('selected');
                timeInput.value = slot.innerText;
                tpModal.style.display = 'none';
            });
        });
    }

    // Close when clicking anywhere else
    document.addEventListener('click', () => {
        closeAllModals();
    });

    // Klik container field agar input terpicu
    const fields = document.querySelectorAll('.Booking-Form__field');
    fields.forEach(field => {
        field.addEventListener('click', (e) => {
            // Jika yang diklik adalah bagian dari modal, jangan picu click input
            if (fpModal && fpModal.contains(e.target)) return;
            if (tpModal && tpModal.contains(e.target)) return;
            
            const input = field.querySelector('input');
            if (input) {
                e.stopPropagation(); // Cegah bubble ke document yang akan menutup modal
                input.click();
                
                // Jika input adalah date, paksa buka picker (beberapa browser butuh ini)
                if (input.type === 'date' && typeof input.showPicker === 'function') {
                    input.showPicker();
                }
            }
        });
    });

    // ── Time Picker Modal Logic ──
    if (timeInput && tpModal) {
        timeInput.addEventListener('click', () => {
            tpModal.style.display = 'block';
            tpOverlay.style.display = 'block';
        });

        tpOverlay.addEventListener('click', () => {
            tpModal.style.display = 'none';
            tpOverlay.style.display = 'none';
        });

        tpSlots.forEach(slot => {
            slot.addEventListener('click', () => {
                // Remove selected class from others
                tpSlots.forEach(s => s.classList.remove('selected'));
                slot.classList.add('selected');
            });
        });

        tpDone.addEventListener('click', () => {
            const selectedSlot = document.querySelector('.TimePicker-Slot.selected');
            if (selectedSlot) {
                timeInput.value = selectedSlot.textContent;
            }
            tpModal.style.display = 'none';
            tpOverlay.style.display = 'none';
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fieldInput = document.getElementById('select-field');
            const dateInput  = document.getElementById('booking-date');
            const timeInputVal  = document.getElementById('booking-time');

            if (!fieldInput.value || !dateInput.value || !timeInputVal.value) {
                alert('Harap lengkapi semua field sebelum mencari lapangan!');
                return;
            }

            console.log('Booking Search:', { field: fieldInput.value, date: dateInput.value, time: timeInputVal.value });
            
            // ── Tampilkan Bagian Hasil Pencarian ──
            const resultsSection = document.getElementById('results-section');
            const navAuth = document.getElementById('nav-auth');
            const navUser = document.getElementById('nav-user');
            const scrollHint = document.querySelector('.Hero-Scroll-Hint');

            if (resultsSection) {
                resultsSection.classList.remove('hidden');
                
                // Toggle Navbar State
                if (navAuth) navAuth.classList.add('hidden');
                if (navUser) navUser.classList.remove('hidden');

                // Tampilkan Scroll Hint
                if (scrollHint) scrollHint.classList.remove('hidden');

                // Scroll halus ke arah hasil
                resultsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ── Auth Modal: Sign In ──
    const signInBtn = document.querySelector('.Navbar__btn-signin');
    const authModal = document.getElementById('auth-modal');
    const authOverlay = document.getElementById('auth-overlay');
    const authClose = document.getElementById('auth-close');

    if (signInBtn && authModal) {
        signInBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authModal.style.display = 'block';
            authOverlay.style.display = 'block';
        });

        const closeAuth = () => {
            authModal.style.display = 'none';
            authOverlay.style.display = 'none';
        };

        authClose.addEventListener('click', closeAuth);
        authOverlay.addEventListener('click', closeAuth);
    }

    // ── Auth Modal: Sign Up ──
    const signUpBtn = document.getElementById('btn-signup');
    const signupModal = document.getElementById('signup-modal');
    const signupOverlay = document.getElementById('signup-overlay');
    const signupClose = document.getElementById('signup-close');

    if (signUpBtn && signupModal) {
        signUpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.style.display = 'block';
            signupOverlay.style.display = 'block';
        });

        const closeSignup = () => {
            signupModal.style.display = 'none';
            signupOverlay.style.display = 'none';
        };

        signupClose.addEventListener('click', closeSignup);
        signupOverlay.addEventListener('click', closeSignup);
    }

});
