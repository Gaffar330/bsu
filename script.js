// Function for mobile menu toggle (Basic)
function toggleMenu() {
    const nav = document.getElementById('navbar');
    if (nav.style.display === "block") {
        nav.style.display = "none";
    } else {
        nav.style.display = "block";
    }
}

// Add smooth scrolling for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200; // The lower the slower

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// Trigger animation when scrolling into view
window.addEventListener('scroll', () => {
    const statsSection = document.querySelector('.stats-section');
    const sectionPos = statsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if(sectionPos < screenPos) {
        startCounters();
    }
}, { once: true }); // Runs only once

// FAQ Accordion Logic
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        // Toggle active class
        item.classList.toggle('active');
        
        // Optional: Close other FAQs when one is opened
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
    });
});
// Contact Form Submission Handling
const contactForm = document.getElementById('bcu-contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // কাল্পনিক সাকসেস মেসেজ
        alert('আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।');
        
        // ফরমটি রিসেট করা
        contactForm.reset();
    });
}


// সব টেক্সট ডাটা এখানে থাকবে
const translations = {
    bn: {
        nav_home: "হোম",
        nav_about: "ইতিহাস",
        nav_project: "প্রকল্পসমূহ",
        nav_news: "নিউজ",
        nav_download: "ডাউনলোড",
        nav_member: "সদস্য আবেদন",
        hero_title: "সমবায়ের মাধ্যমে একটি টেকসই ভবিষ্যৎ গড়ি",
        hero_p: "অর্থনৈতিক ও সামাজিক প্রবৃদ্ধির জন্য বাংলাদেশের সমবায়ীদের ক্ষমতায়ন করছি।",
        notice_title: "নোটিশ বোর্ড",
        stats_members: "মোট সদস্য",
        stats_capital: "মোট মূলধন (কোটি টাকা)",
        contact_title: "যোগাযোগ করুন"
    },
    en: {
        nav_home: "Home",
        nav_about: "History",
        nav_project: "Projects",
        nav_news: "News",
        nav_download: "Downloads",
        nav_member: "Become a Member",
        hero_title: "Building a Sustainable Future through Cooperation",
        hero_p: "Empowering cooperatives across Bangladesh for economic and social growth.",
        notice_title: "Notice Board",
        stats_members: "Total Members",
        stats_capital: "Total Capital (Cr BDT)",
        contact_title: "Contact Us"
    }
};

let currentLang = 'bn'; // ডিফল্ট ভাষা বাংলা

function toggleLanguage() {
    currentLang = (currentLang === 'bn') ? 'en' : 'bn';
    updatePageText();
    
    // বাটন টেক্সট আপডেট
    document.getElementById('langBtn').innerText = (currentLang === 'bn') ? 'English' : 'বাংলা';
}

function updatePageText() {
    // HTML-এ প্রতিটি এলিমেন্টের একটি 'data-i18n' এট্রিবিউট থাকতে হবে
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.innerText = translations[currentLang][key];
    });
}

// পেজ লোড হওয়ার সময় ডিফল্ট টেক্সট সেট করা
window.onload = updatePageText;

let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    // আগের স্লাইডগুলো মুছে ফেলা
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // নতুন স্লাইড দেখানো
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentSlideIndex++;
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    showSlide(currentSlideIndex);
}

// প্রতি ৫ সেকেন্ড পর পর স্লাইড পরিবর্তন হবে
let slideInterval = setInterval(nextSlide, 5000);

// ডটে ক্লিক করলে স্লাইড পরিবর্তন
function currentSlide(index) {
    clearInterval(slideInterval); // ক্লিক করলে অটো রোটেশন থামবে
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
    slideInterval = setInterval(nextSlide, 5000); // আবার শুরু হবে
}