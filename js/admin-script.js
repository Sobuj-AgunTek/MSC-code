document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Sidebar Toggle Logic ---
    const sidebar = document.getElementById('sidebar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');

    hamburgerBtn.addEventListener('click', () => {
        if (window.innerWidth > 768) {
            // Desktop: Collapse mode 
            sidebar.classList.toggle('collapsed');
        } else {
            // Mobile: Drawer mode
            sidebar.classList.toggle('mobile-open');
        }
    });

    // Close sidebar on mobile if clicked outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                sidebar.classList.remove('mobile-open');
            }
        }
    });

    // --- 2. Dynamic Content Switching ---
    const menuItems = document.querySelectorAll('.sidebar-menu .menu-item:not(.logout)');
    const pageSections = document.querySelectorAll('.page-section');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Update active menu style
            menuItems.forEach(m => m.classList.remove('active'));
            this.classList.add('active');

            const targetId = this.getAttribute('data-target');

            // Switch page section
            pageSections.forEach(section => {
                section.classList.remove('active');
            });
            
            const targetSection = document.getElementById(targetId);
            if(targetSection) {
                targetSection.classList.add('active');
            } else {
                // Temporary Placeholder
                const defaultPlc = document.getElementById('documents');
                defaultPlc.querySelector('.page-title').innerText = this.getAttribute('data-title');
                defaultPlc.classList.add('active');
            }

            // Mobile logic: close sidebar after clicking
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('mobile-open');
            }
        });
    });

    // বিঃদ্রঃ: ব্রাউজার লোডিং/ঘুরতে থাকার সমস্যা এড়াতে 3D Tilt JS ফাংশনটি সম্পূর্ণ মুছে ফেলা হয়েছে।
});