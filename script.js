// =====================================================
// 1. MOBILE NAVIGATION TOGGLE
// =====================================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', navMenu.classList.contains('active'));
    });
}

// Close menu on link click (for mobile)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
});

// =====================================================
// 2. BOOK CATALOGUE – data + search/filter
// =====================================================
const booksData = [
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', available: true, img: 'https://picsum.photos/seed/gatsby/300/400' },
    { title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', available: true, img: 'https://picsum.photos/seed/time/300/400' },
    { title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', available: false, img: 'https://picsum.photos/seed/clean/300/400' },
    { title: 'The Lean Startup', author: 'Eric Ries', category: 'Business', available: true, img: 'https://picsum.photos/seed/lean/300/400' },
    { title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', available: true, img: 'https://picsum.photos/seed/sapiens/300/400' },
    { title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Literature', available: false, img: 'https://picsum.photos/seed/pride/300/400' },
    { title: 'Atomic Habits', author: 'James Clear', category: 'Self Development', available: true, img: 'https://picsum.photos/seed/atomic/300/400' },
    { title: 'The Art of War', author: 'Sun Tzu', category: 'History', available: true, img: 'https://picsum.photos/seed/war/300/400' },
    { title: 'Introduction to Algorithms', author: 'Cormen et al.', category: 'Technology', available: true, img: 'https://picsum.photos/seed/algo/300/400' },
    { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', category: 'Self Development', available: false, img: 'https://picsum.photos/seed/thinking/300/400' },
];

const catalogueEl = document.getElementById('bookCatalogue');
const searchInput = document.getElementById('bookSearch');
const filterSelect = document.getElementById('categoryFilter');
const noBooksMsg = catalogueEl?.querySelector('.no-books');

function renderBooks(books) {
    if (!catalogueEl) return;
    // Remove all child nodes except the no-books message (if exists)
    const items = catalogueEl.querySelectorAll('.book-item');
    items.forEach(el => el.remove());

    if (books.length === 0) {
        if (noBooksMsg) noBooksMsg.style.display = 'block';
        return;
    }
    if (noBooksMsg) noBooksMsg.style.display = 'none';

    books.forEach(book => {
        const div = document.createElement('div');
        div.className = 'book-item';
        div.innerHTML = `
            <img src="${book.img}" alt="${book.title} cover" />
            <h3>${book.title}</h3>
            <p class="author">${book.author}</p>
            <span class="category">${book.category}</span>
            <p class="availability ${book.available ? 'available' : 'unavailable'}">
                ${book.available ? '✅ Available' : '❌ Unavailable'}
            </p>
            <button class="btn btn-outline" style="margin-top:8px; padding:6px 16px; font-size:0.85rem;">
                ${book.available ? 'Borrow' : 'Notify Me'}
            </button>
        `;
        catalogueEl.appendChild(div);
    });
}

function filterBooks() {
    if (!catalogueEl) return;
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const category = filterSelect ? filterSelect.value : 'all';

    const filtered = booksData.filter(book => {
        const matchSearch = book.title.toLowerCase().includes(searchTerm) ||
                           book.author.toLowerCase().includes(searchTerm);
        const matchCategory = category === 'all' || book.category === category;
        return matchSearch && matchCategory;
    });
    renderBooks(filtered);
}

// Initial render
if (catalogueEl) {
    // Check URL param for category (from homepage links)
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    if (filterSelect && catParam) {
        filterSelect.value = catParam;
    }
    renderBooks(booksData);
    // Event listeners
    if (searchInput) searchInput.addEventListener('input', filterBooks);
    if (filterSelect) filterSelect.addEventListener('change', filterBooks);
}

// =====================================================
// 3. GALLERY – lightbox
// =====================================================
const galleryData = [
    {
        src: 'spaciousarea.jpg',
        alt: 'Modern library interior with bookshelves',
        caption: 'Spacious reading area'
    },
    {
        src: 'quietarea.jpg',
        alt: 'Students reading in the library',
        caption: 'Students enjoying a quiet moment'
    },
    {
        src: 'thousandbooks.jpg',
        alt: 'Collection of books on library shelves',
        caption: 'Thousands of books at your fingertips'
    },
    {
        src: 'extendedseating.jpg',
        alt: 'Comfortable library reading area',
        caption: 'Comfortable seating for extended reading'
    },
    {
        src: 'diglib.png',
        alt: 'Digital resources section with computers',
        caption: 'Access digital resources 24/7'
    }
];

const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentIndex = 0;

function renderGallery() {
    if (!galleryGrid) return;
    galleryData.forEach((item, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'gallery-thumb';
        thumb.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy" />`;
        thumb.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(thumb);
    });
}

function openLightbox(index) {
    currentIndex = index;
    const item = galleryData[index];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    const newIndex = (currentIndex + direction + galleryData.length) % galleryData.length;
    openLightbox(newIndex);
}

// Event listeners
if (galleryGrid) renderGallery();

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});
if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(-1);
});
if (lightboxNext) lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(1);
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});

// =====================================================
// 4. CONTACT FORM VALIDATION
// =====================================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Reset errors
        document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

        let isValid = true;

        // Full Name
        const fullName = document.getElementById('fullName');
        if (!fullName.value.trim()) {
            setError(fullName, 'fullNameError');
            isValid = false;
        }

        // Email
        const email = document.getElementById('email');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailPattern.test(email.value.trim())) {
            setError(email, 'emailError');
            isValid = false;
        }

        // Subject
        const subject = document.getElementById('subject');
        if (!subject.value.trim()) {
            setError(subject, 'subjectError');
            isValid = false;
        }

        // Message
        const message = document.getElementById('message');
        if (!message.value.trim()) {
            setError(message, 'messageError');
            isValid = false;
        }

        if (isValid) {
            // Show success
            const successEl = document.getElementById('formSuccess');
            if (successEl) {
                successEl.style.display = 'block';
                contactForm.reset();
                // Hide after 5 seconds
                setTimeout(() => { successEl.style.display = 'none'; }, 5000);
            }
        }
    });

    function setError(input, errorId) {
        const group = input.closest('.form-group');
        if (group) group.classList.add('error');
        // Optionally focus first error
    }

    // Reset errors on input
    contactForm.querySelectorAll('input, textarea, select').forEach(el => {
        el.addEventListener('input', function() {
            const group = this.closest('.form-group');
            if (group) group.classList.remove('error');
        });
    });
}