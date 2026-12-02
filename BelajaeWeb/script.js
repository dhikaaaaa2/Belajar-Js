const menuToggle = document.getElementById('menuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIcon = document.getElementById('menuIcon');
        const closeIcon = document.getElementById('closeIcon');
        
        // Ketika tombol hamburger diklik
        menuToggle.addEventListener('click', function() {
            // Toggle artinya: kalau hidden jadi tampil, kalau tampil jadi hidden
            mobileMenu.classList.toggle('hidden');
            
            // Ganti icon antara hamburger dan X
            menuIcon.classList.toggle('hidden');
            closeIcon.classList.toggle('hidden');
        });
        
        // Menutup menu mobile ketika link diklik
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            });
        });
        
        
        // ========================================
        // 2. CAROUSEL/SLIDER OTOMATIS
        // ========================================
        // Fungsi untuk membuat slider gambar berpindah otomatis
        
        let currentSlide = 0; // Variabel untuk menyimpan slide yang aktif saat ini
        const slides = document.querySelectorAll('.carousel-slide'); // Ambil semua slide
        const dots = document.querySelectorAll('.carousel-dot'); // Ambil semua dot indikator
        
        // Fungsi untuk menampilkan slide tertentu
        function showSlide(index) {
            // Validasi: kalau index melebihi jumlah slide, kembali ke slide pertama
            if (index >= slides.length) {
                currentSlide = 0;
            } else if (index < 0) {
                // Kalau index negatif, pindah ke slide terakhir
                currentSlide = slides.length - 1;
            } else {
                currentSlide = index;
            }
            
            // Sembunyikan semua slide dulu
            slides.forEach(slide => {
                slide.classList.add('hidden');
            });
            
            // Tampilkan slide yang aktif
            slides[currentSlide].classList.remove('hidden');
            
            // Update dot indikator
            dots.forEach((dot, i) => {
                if (i === currentSlide) {
                    dot.classList.add('active'); // Tambah class active ke dot yang sesuai
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        // Fungsi untuk pindah slide (dipanggil oleh tombol prev/next)
        function changeSlide(direction) {
            showSlide(currentSlide + direction);
        }
        
        // Fungsi untuk langsung ke slide tertentu (dipanggil saat klik dot)
        function goToSlide(index) {
            showSlide(index);
        }
        
        // Auto-play: pindah slide otomatis setiap 5 detik
        setInterval(() => {
            changeSlide(1); // Pindah ke slide berikutnya
        }, 5000); // 5000 milliseconds = 5 detik
        
        
        // ========================================
        // 3. COUNTER ANIMATION (Angka Naik)
        // ========================================
        // Animasi angka yang naik dari 0 ke target number
        
        const counters = document.querySelectorAll('[data-target]'); // Ambil semua elemen dengan atribut data-target
        let hasAnimated = false; // Flag untuk memastikan animasi hanya jalan sekali
        
        function animateCounters() {
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target')); // Ambil angka target
                const duration = 2000; // Durasi animasi 2 detik
                const increment = target / (duration / 16); // Hitung increment per frame (60fps)
                let current = 0;
                
                // Update angka setiap 16ms (sekitar 60fps)
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target; // Set ke target akhir
                        clearInterval(timer); // Stop timer
                    } else {
                        counter.textContent = Math.floor(current); // Update angka saat ini
                    }
                }, 16);
            });
        }
        
        // Jalankan animasi counter saat section prestasi terlihat di layar
        window.addEventListener('scroll', () => {
            const prestasiSection = document.getElementById('prestasi');
            const rect = prestasiSection.getBoundingClientRect();
            
            // Cek apakah section prestasi sudah terlihat di viewport
            if (rect.top < window.innerHeight && rect.bottom >= 0 && !hasAnimated) {
                animateCounters();
                hasAnimated = true; // Set flag agar tidak animasi lagi
            }
        });
        
        
        // ========================================
        // 4. MODAL GALERI
        // ========================================
        // Fungsi untuk membuka dan menutup modal popup galeri
        
        const modal = document.getElementById('galleryModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        
        // Fungsi untuk membuka modal
        function openModal(title, description) {
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modal.classList.remove('hidden'); // Tampilkan modal
        }
        
        // Fungsi untuk menutup modal
        function closeModal() {
            modal.classList.add('hidden'); // Sembunyikan modal
        }
        
        // Menutup modal jika user klik di luar konten modal
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        
        // ========================================
        // 5. FORM VALIDATION & SUBMIT
        // ========================================
        // Fungsi untuk handle submit form kontak
        
        const contactForm = document.getElementById('contactForm');
        const successMessage = document.getElementById('successMessage');
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Mencegah form submit secara default (reload page)
            
            // Ambil nilai dari input
            const nama = document.getElementById('nama').value;
            const email = document.getElementById('email').value;
            const subjek = document.getElementById('subjek').value;
            const pesan = document.getElementById('pesan').value;
            
            // Validasi sederhana
            if (nama && email && subjek && pesan) {
                // Tampilkan pesan sukses
                successMessage.classList.remove('hidden');
                
                // Reset form
                contactForm.reset();
                
                // Sembunyikan pesan sukses setelah 5 detik
                setTimeout(() => {
                    successMessage.classList.add('hidden');
                }, 5000);
                
                // Di sini Anda bisa menambahkan kode untuk mengirim data ke server
                console.log('Form submitted:', { nama, email, subjek, pesan });
            }
        });
        
        
        // ========================================
        // 6. SCROLL TO TOP BUTTON
        // ========================================
        // Tombol untuk scroll kembali ke atas halaman
        
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        
        // Tampilkan tombol saat user scroll ke bawah
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.remove('hidden'); // Tampilkan tombol
            } else {
                scrollTopBtn.classList.add('hidden'); // Sembunyikan tombol
            }
        });
        
        // Scroll ke atas saat tombol diklik
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Smooth scroll animation
            });
        });
        
        
        // ========================================
        // 7. SMOOTH SCROLL TO SECTION
        // ========================================
        // Fungsi helper untuk scroll smooth ke section tertentu
        
        function scrollToSection(sectionId) {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
        
        
        // ========================================
        // 8. ACTIVE MENU HIGHLIGHT
        // ========================================
        // Highlight menu yang aktif berdasarkan posisi scroll
        
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                // Cek section mana yang sedang terlihat
                if (window.pageYOffset >= sectionTop - 100) {
                    current = section.getAttribute('id');
                }
            });
            
            // Update active class pada menu
            navLinks.forEach(link => {
                link.classList.remove('text-blue-600', 'font-bold');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('text-blue-600', 'font-bold');
                }
            });
        });