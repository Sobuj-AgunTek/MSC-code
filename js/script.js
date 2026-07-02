// ==================== MAIN MOBILE MENU START ====================
document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const dropdownLinks = document.querySelectorAll('.has-dropdown > a');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if(navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    dropdownLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                e.preventDefault(); 
                const parentLi = this.parentElement;
                document.querySelectorAll('.has-dropdown').forEach(item => {
                    if (item !== parentLi) item.classList.remove('active-dropdown');
                });
                parentLi.classList.toggle('active-dropdown');
            }
        });
    });
});
// ==================== MAIN MOBILE MENU END ====================

// ==================== ABOUT US TABS START ====================
document.addEventListener("DOMContentLoaded", function() {
    const tabButtons = document.querySelectorAll('.about-tab-btn');
    const tabContents = document.querySelectorAll('.about-content-item');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            button.classList.add('active');
            const targetId = button.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
});
// ==================== ABOUT US TABS END ====================

// ==================== PHOTO & VIDEO GALLERY START ====================
// Note: Photo Gallery Logic has been removed temporarily for separate page implementation.
// ==================== PHOTO & VIDEO GALLERY END ====================

// ==================== GET TO KNOW US JS START ====================
document.addEventListener("DOMContentLoaded", function() {
    if(!document.getElementById('get_to_know_us_section')) return; // Run only if section exists

    // ১. শিক্ষকদের সম্পূর্ণ তালিকা
    const teachersData = [
        { name: 'Md. Nasir Uddin', role: 'Lecturer of Bangla', img: 'images/get_to_known_us/teachers/bangla.jpg', varsity: 'University of Dhaka', edu: 'B.A (Honors), M.A in Bangla', facebook: '#', linkedin: '#', email: 'nasir@msc.edu.bd' },
        { name: 'Md. Monjuder Rahman', role: 'Vice Principal & Lecturer of English', img: 'images/get_to_known_us/teachers/english.jpg', varsity: 'University of Dhaka', edu: 'M.Phil, M.A', facebook: '#', linkedin: '#', email: 'monjuder@msc.edu.bd' },
        { name: 'Farhana Akter', role: 'Lecturer of English', img: 'images/get_to_known_us/teachers/english-1.jpg', varsity: 'Jahangirnagar University', edu: 'B.A (Honors), M.A in English', facebook: '#', linkedin: '#', email: 'farhana@msc.edu.bd' },
        { name: 'Md. Toufecul Islam', role: 'Lecturer of ICT', img: 'images/get_to_known_us/teachers/ict.jpg', varsity: 'BUET', edu: 'B.Sc in Computer Science', facebook: '#', linkedin: '#', email: 'toufec@msc.edu.bd' },
        { name: 'Ansar Uddin Emon', role: 'Lecturer of ICT', img: 'images/get_to_known_us/teachers/ict-1.jpg', varsity: 'University of Dhaka', edu: 'B.Sc in ICT', facebook: '#', linkedin: '#', email: 'emon@msc.edu.bd' },
        { name: 'H.M. TAIFUL ISLAM', role: 'Lecturer of Physics', img: 'images/get_to_known_us/teachers/physics.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Physics', facebook: '#', linkedin: '#', email: 'taiful@msc.edu.bd' },
        { name: 'Md. Sanower Hossen Rakib', role: 'Lecturer of Physics', img: 'images/get_to_known_us/teachers/physics-1.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Physics', facebook: '#', linkedin: '#', email: 'rakib@msc.edu.bd' },
        { name: 'Md. Faruk Hossain', role: 'Physics (Lab)', img: 'images/get_to_known_us/teachers/physics-2.jpg', varsity: 'National University', edu: 'B.Sc in Physics', facebook: '#', linkedin: '#', email: 'faruk@msc.edu.bd' },
        { name: 'Ahaduzzaman Rumi', role: 'Lecturer of Chemistry', img: 'images/get_to_known_us/teachers/chemistry.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Chemistry', facebook: '#', linkedin: '#', email: 'rumi@msc.edu.bd' },
        { name: 'Sayed Hassanur Rashid Sayem', role: 'Lecturer of Chemistry', img: 'images/get_to_known_us/teachers/chemistry-1.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Chemistry', facebook: '#', linkedin: '#', email: 'sayem@msc.edu.bd' },
        { name: 'Md. Abdul Hannan', role: 'Chemistry (Lab)', img: 'images/get_to_known_us/teachers/Chemistry-2.jpg', varsity: 'National University', edu: 'B.Sc in Chemistry', facebook: '#', linkedin: '#', email: 'hannan@msc.edu.bd' },
        { name: 'Sirajul Islam (Saikat)', role: 'Lecturer of H.Math', img: 'images/get_to_known_us/teachers/h.math.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Mathematics', facebook: '#', linkedin: '#', email: 'saikat@msc.edu.bd' },
        { name: 'Md. Hasibul Hasan Mollik', role: 'Lecturer of H.Math', img: 'images/get_to_known_us/teachers/h.math-1.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Mathematics', facebook: '#', linkedin: '#', email: 'hasib@msc.edu.bd' },
        { name: 'Dr. Iftekhar Ahmed Bhuiyan', role: 'Lecturer of Biology', img: 'images/get_to_known_us/teachers/biology.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Biology', facebook: '#', linkedin: '#', email: 'iftekhar@msc.edu.bd' },
        { name: 'Md. Rakib Zaman Tusher', role: 'Lecturer of Biology', img: 'images/get_to_known_us/teachers/biology-1.jpg', varsity: 'University of Dhaka', edu: 'B.Sc, M.Sc in Biology', facebook: '#', linkedin: '#', email: 'tusher@msc.edu.bd' },
        { name: 'Taslima Akter', role: 'Biology (Lab)', img: 'images/get_to_known_us/teachers/biology-2.jpg', varsity: 'National University', edu: 'B.Sc in Biology', facebook: '#', linkedin: '#', email: 'taslima@msc.edu.bd' }
    ];

    // ২. স্টাফদের তালিকা
    const staffData = [
        { name: 'Md.Mahmudul Haque Khokan', role: 'Administrative Officer', img: 'images/get_to_known_us/staffs/admin.jpg', facebook: '#', linkedin: '#', email: 'admin@msc.edu.bd' },
        { name: 'Md. Shameem Hossain', role: 'Assistant Administrative Officer', img: 'images/get_to_known_us/staffs/assistant-admin.jpg', facebook: '#', linkedin: '#', email: 'asst.admin@msc.edu.bd' },
        { name: 'Tanvir Siddik Sohan', role: 'Junior Executive (Admin)', img: 'images/get_to_known_us/staffs/junior-admin.jpg', facebook: '#', linkedin: '#', email: 'sohan@msc.edu.bd' },
        { name: 'Md. Abdul Jalil', role: 'Student Co-Ordinator', img: 'images/get_to_known_us/staffs/student-co-ordinator.jpg', facebook: '#', linkedin: '#', email: 'jalil@msc.edu.bd' },
        { name: 'Ummay Salma', role: 'Officer (Admission & Front Desk)', img: 'images/get_to_known_us/staffs/front-desk.jpg', facebook: '#', linkedin: '#', email: 'salma@msc.edu.bd' },
        { name: 'Md. Hafijur Rahman Shiblu', role: 'Manager (Accounts)', img: 'images/get_to_known_us/staffs/accountant.jpg', facebook: '#', linkedin: '#', email: 'shiblu@msc.edu.bd' },
        { name: 'Mokarrimul Islam', role: 'Manager (Accounts)', img: 'images/get_to_known_us/staffs/accountant-1.jpg', facebook: '#', linkedin: '#', email: 'mokarrimul@msc.edu.bd' },
        { name: 'Md. Shimul Parvez', role: 'Librarian', img: 'images/get_to_known_us/staffs/librarian.jpg', facebook: '#', linkedin: '#', email: 'shimul@msc.edu.bd' },
        { name: 'Sagor Sheikh', role: 'Computer Operator', img: 'images/get_to_known_us/staffs/computer-operator.jpg', facebook: '#', linkedin: '#', email: 'sagor@msc.edu.bd' },
        { name: 'Sobuj Islam', role: 'Computer Operator', img: 'images/get_to_known_us/staffs/computer-operator-1.png', facebook: '#', linkedin: '#', email: 'sobuj@msc.edu.bd' },
        { name: 'Md. Attiqur Rahman', role: 'Hostel Super', img: 'images/get_to_known_us/staffs/hostel-super.jpg', facebook: '#', linkedin: '#', email: 'attiqur@msc.edu.bd' },
        { name: 'Md. Shakil Hawlader', role: 'Security Guard', img: 'images/get_to_known_us/staffs/security-guard.jpg', facebook: '#', linkedin: '#', email: 'shakil@msc.edu.bd' },
        { name: 'Aysa Aktar', role: 'MLSS', img: 'images/get_to_known_us/staffs/mlss.jpg', facebook: '#', linkedin: '#', email: 'aysa@msc.edu.bd' },
        { name: 'Md Kawsar Mondol', role: 'MLSS', img: 'images/get_to_known_us/staffs/mlss-1.jpg', facebook: '#', linkedin: '#', email: 'kawsar@msc.edu.bd' },
        { name: 'MST Shila', role: 'MLSS', img: 'images/get_to_known_us/staffs/mlss-2.jpg', facebook: '#', linkedin: '#', email: 'shila@msc.edu.bd' }
    ];

    // ৩. ছাত্রদের তালিকা
    const successStudents = [
        { name: 'আরিফুল ইসলাম', session: 'এইচএসসি ২০২৪', institution: 'BUET (Electrical)', img: '201' },
        { name: 'নুসরাত জাহান', session: 'এইচএসসি ২০২৩', institution: 'Dhaka Medical College', img: '202' },
        { name: 'সাব্বির আহমেদ', session: 'এইচএসসি ২০২৪', institution: 'Dhaka University (CSE)', img: '203' },
        { name: 'আয়েশা আক্তার', session: 'এইচএসসি ২০২২', institution: 'Rajshahi University', img: '204' },
        { name: 'মেহেদী হাসান', session: 'এইচএসসি ২০২৩', institution: 'RUET (Civil)', img: '205' },
        { name: 'তাহমিনা চৌধুরী', session: 'এইচএসসি ২০২৪', institution: 'Jahangirnagar University', img: '206' }
    ];

    // Dynamic Card Creation Function
    function createPersonCard(person) {
        const isStaff = !person.varsity; 
        const card = document.createElement('div');
        card.className = 'person-card' + (isStaff ? ' staff-card' : '');
        
        let eduSection = '';
        if (!isStaff && person.edu) {
            eduSection = `
                <div class="card-edu">
                    <span class="univ-name"><i class="fas fa-university"></i> ${person.varsity}</span>
                    <span class="edu-detail">${person.edu}</span>
                </div>
            `;
        }

        const fbLink = person.facebook ? person.facebook : '#';
        const liLink = person.linkedin ? person.linkedin : '#';
        const emailLink = person.email ? `mailto:${person.email}` : '#';

        card.innerHTML = `
            <div class="card-img">
                <img src="${person.img}" alt="${person.name}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${Math.random()}/300/400'">
            </div>
            <h3>${person.name}</h3>
            <p class="card-role">${person.role}</p>
            ${eduSection}
            
            <div class="card-socials">
                <a href="${fbLink}" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="${liLink}" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                <a href="${emailLink}" aria-label="Email"><i class="fas fa-envelope"></i></a>
            </div>
        `;
        return card;
    }

    // Grid Render Function
    function renderGtkGrids() {
        const teacherGrid = document.getElementById('teacherGrid');
        const staffGrid = document.getElementById('staffGrid');

        if(teacherGrid) {
            teacherGrid.innerHTML = '';
            teachersData.forEach((t, i) => {
                const card = createPersonCard(t);
                teacherGrid.appendChild(card);
                setTimeout(() => card.classList.add('visible'), i * 50);
            });
        }

        if(staffGrid) {
            staffGrid.innerHTML = '';
            staffData.forEach((s, i) => {
                const card = createPersonCard(s);
                staffGrid.appendChild(card);
                setTimeout(() => card.classList.add('visible'), i * 50);
            });
        }
    }

    // Student Marquee Render Function
    function renderStudentScroll() {
        const track = document.getElementById('studentMarqueeTrack');
        if(!track) return;
        let itemsHTML = '';
        successStudents.forEach((s) => {
            itemsHTML += `
                <div class="student-item">
                    <div class="student-img-box"><img src="https://picsum.photos/seed/${s.img}/300/300" alt="${s.name}" loading="lazy"></div>
                    <h3>${s.name}</h3>
                    <p class="student-session"><i class="fas fa-graduation-cap"></i> ${s.session}</p>
                    <div class="institution-badge"><i class="fas fa-university"></i> ${s.institution}</div>
                </div>
            `;
        });
        track.innerHTML = `<div class="marquee-group">${itemsHTML}</div><div class="marquee-group">${itemsHTML}</div>`;
    }

    // Initial Renders
    renderGtkGrids();
    renderStudentScroll();

    // Tab Navigation Logic
    document.querySelectorAll('.gtk-nav .tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.gtk-nav .tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.gtk-content-area .tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
        });
    });

    // Image Modal Logic
    document.addEventListener('click', (e) => {
        if (e.target.closest('.card-img img, .student-img-box img')) {
            const img = e.target.closest('img');
            const modalImg = document.getElementById('modalImg');
            if(modalImg) {
                modalImg.src = img.src;
                document.getElementById('imgModal').classList.add('show');
            }
        }
    });

    const modalCloseBtn = document.getElementById('modalClose');
    if(modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            document.getElementById('imgModal').classList.remove('show');
        });
    }

    // Particles Effect
    const canvas = document.getElementById('particles-canvas');
    if(canvas) {
        const ctx = canvas.getContext('2d');
        const wrapper = document.querySelector('.get-to-know-wrapper');
        let particles = [];
        const count = 40;

        function resize() {
            canvas.width = wrapper.offsetWidth;
            canvas.height = wrapper.offsetHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 2 + 1,
                dx: (Math.random() - 0.5) * 0.5,
                dy: (Math.random() - 0.5) * 0.5,
                alpha: Math.random() * 0.3 + 0.1
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.dx; p.y += p.dy;
                if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 168, 83, ${p.alpha})`;
                ctx.fill();
            });
            requestAnimationFrame(animate);
        }
        animate();
    }
});
// ==================== GET TO KNOW US JS END ====================

// ==================== PREMIUM HERO SLIDER & NOTICE BOARD START ====================
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Auto Slider Logic (2.5 seconds, Fade Effect)
    const heroSlides = document.querySelectorAll('#heroAutoSlider img');
    if(heroSlides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }, 2500); // 2.5 seconds
    }

    // 2. Notice Board Data & Logic
    const notices = [
        { id: 1, title: 'HSC 2026 Batch Admission Extended deadline', date: '15 May, 2026', pdf: '../notice/ক্যান্টিনের খাবারের মূল্য তালিকা.pdf' },
        { id: 2, title: 'Upcoming Mid-Term Exam Routine published', date: '10 May, 2026', pdf: '../notice/ক্যান্টিনের খাবারের মূল্য তালিকা.pdf' },
        { id: 3, title: 'College Closed for Summer Vacation Notice', date: '05 May, 2026', pdf: '../notice/ক্যান্টিনের খাবারের মূল্য তালিকা.pdf' },
        { id: 4, title: 'Science Fair Project Submission Guidelines', date: '01 May, 2026', pdf: '../notice/ক্যান্টিনের খাবারের মূল্য তালিকা.pdf' },
        { id: 5, title: 'Annual Sports Day 2026 Registration Open', date: '28 Apr, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { id: 6, title: 'First Year Orientation Class Schedule', date: '20 Apr, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { id: 7, title: 'Scholarship Form Submission for Session 2025-26', date: '15 Apr, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { id: 8, title: 'Practical Class Routine for Biology & Chemistry', date: '10 Apr, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { id: 9, title: 'Debate Club Membership Registration', date: '05 Apr, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { id: 10, title: 'Monthly Class Test Results Published', date: '01 Apr, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { id: 11, title: 'Old Notice 1 (Show More Test)', date: '25 Mar, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { id: 12, title: 'Old Notice 2 (Show More Test)', date: '20 Mar, 2026', pdf: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' }
    ];

    let visibleNotices = 10;
    const noticeListEl = document.getElementById('heroNoticeList');
    const loadMoreBtn = document.getElementById('noticeLoadMoreBtn');

    function renderNotices() {
        if(!noticeListEl) return;
        noticeListEl.innerHTML = '';
        const toShow = notices.slice(0, visibleNotices);
        
        toShow.forEach(n => {
            const dateParts = n.date.split(' ');
            const day = dateParts[0];
            const monthYear = dateParts[1].replace(',', '') + ' ' + dateParts[2];

            const item = document.createElement('div');
            item.className = 'hero-notice-item';
            item.innerHTML = `
                <div class="notice-date-badge">
                    <span class="day">${day}</span>
                    <span class="month">${monthYear}</span>
                </div>
                <div class="notice-content">
                    <h4>${n.title}</h4>
                    <span class="view-btn"><i class="fa-solid fa-file-pdf"></i> Open PDF</span>
                </div>
            `;
            item.addEventListener('click', () => openPdfModal(n.pdf, n.title));
            noticeListEl.appendChild(item);
        });

        if(loadMoreBtn) {
            if(visibleNotices >= notices.length) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.style.display = 'block';
            }
        }
    }

    if(noticeListEl) {
        renderNotices();
        loadMoreBtn.addEventListener('click', () => {
            visibleNotices += 10;
            renderNotices();
        });
    }

    // 3. Advanced PDF Viewer Modal Logic
    const pdfModal = document.getElementById('pdfModal');
    const pdfIframe = document.getElementById('pdfIframe');
    const pdfTitle = document.getElementById('pdfModalTitle');
    const pdfCloseBtn = document.getElementById('pdfCloseBtn');

    function openPdfModal(pdfUrl, title) {
        if(!pdfModal) return;
        pdfTitle.textContent = title;
        pdfIframe.src = pdfUrl; 
        pdfModal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }

    if(pdfCloseBtn) {
        pdfCloseBtn.addEventListener('click', () => {
            pdfModal.classList.remove('active');
            setTimeout(() => { pdfIframe.src = ''; }, 300); 
            document.body.style.overflow = 'auto';
        });
    }
});
// ==================== PREMIUM HERO SLIDER & NOTICE BOARD END ====================