
/* ============================================================
   ROHITH M — EMAILJS CONFIGURATION
============================================================ */

const EMAILJS_PUBLIC_KEY = 'rC8_TrYBAyADGwZ5Q';

const EMAILJS_SERVICE_ID = 'service_sds9caq';

// Email sent to Rohith
const EMAILJS_TEMPLATE_ID = 'template_0gsldwt';

// Automatic reply sent to visitor
const EMAILJS_AUTOREPLY_TEMPLATE_ID = 'template_76qcpdm';

const TO_EMAIL = 'rohith08062006@gmail.com';


document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Initialize EmailJS once. The v4 SDK is loaded in index.html.
  let emailjsReady = false;
  try {
    if (window.emailjs && EMAILJS_PUBLIC_KEY) {
      window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      emailjsReady = true;
    } else {
      console.error('EmailJS SDK did not load. Check the EmailJS script tag and internet connection.');
    }
  } catch (initError) {
    console.error('EmailJS initialization failed:', initError);
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const isTouchDevice = window.matchMedia('(hover: none)').matches;

  // 1. PAGE LOADER
  const loader = $('#loader');
  const loaderFill = $('#loader-fill');
  if (loader) {
    let progress = 0;
    const tick = window.setInterval(() => {
      progress = Math.min(100, progress + 12 + Math.random() * 16);
      if (loaderFill) loaderFill.style.width = `${progress}%`;
      if (progress >= 100) {
        window.clearInterval(tick);
        window.setTimeout(() => document.body.classList.add('loaded'), 350);
      }
    }, 70);
    // Never leave the page covered if an animation or timer is interrupted.
    window.setTimeout(() => document.body.classList.add('loaded'), 2200);
  }

  // 2. CUSTOM CURSOR (desktop only)
  const cursor = $('#cursor');
  const follower = $('#cursor-follower');
  if (!isTouchDevice && cursor && follower) {
    let mouseX = 0, mouseY = 0, followX = 0, followY = 0;
    document.addEventListener('mousemove', event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    });
    const animateFollower = () => {
      followX += (mouseX - followX) * 0.12;
      followY += (mouseY - followY) * 0.12;
      follower.style.left = `${followX}px`;
      follower.style.top = `${followY}px`;
      requestAnimationFrame(animateFollower);
    };
    animateFollower();
    $$('a, button, .cert-card, .project-card, .sport-card, .filter-btn, .tech-tag').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); follower.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); follower.classList.remove('hover'); });
    });
  }

  // 3. NAVBAR, ACTIVE SECTION AND BACK-TO-TOP
  const navbar = $('#navbar');
  const navLinks = $$('.nav-link');
  const sections = $$('section[id]');
  const backToTop = $('#back-to-top');
  const onScroll = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 80);
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 140) current = section.id;
    });
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // 4. MOBILE NAVIGATION
  const hamburger = $('#hamburger');
  const navList = $('#nav-links');
  if (hamburger && navList) {
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navList.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    $$('.nav-link', navList).forEach(link => link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navList.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }));
  }

  // 5. TYPING ANIMATION
  const typedElement = $('#typed');
  if (typedElement) {
    const words = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Open Source Contributor', 'Tech Explorer'];
    let wordIndex = 0, charIndex = 0, deleting = false;
    const type = () => {
      const word = words[wordIndex];
      typedElement.textContent = deleting ? word.slice(0, charIndex - 1) : word.slice(0, charIndex + 1);
      charIndex += deleting ? -1 : 1;
      let delay = deleting ? 45 : 85;
      if (!deleting && charIndex === word.length) { deleting = true; delay = 1800; }
      else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; delay = 350; }
      window.setTimeout(type, delay);
    };
    window.setTimeout(type, 900);
  }

  // 6. SCROLL REVEAL
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = parseFloat(getComputedStyle(entry.target).getPropertyValue('--delay')) || 0;
        window.setTimeout(() => entry.target.classList.add('visible'), delay * 1000);
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    $$('.reveal-up, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.style.width = `${entry.target.dataset.width || 0}%`;
        skillObserver.unobserve(entry.target);
      });
    }, { threshold: 0.25 });
    $$('.skill-bar-fill').forEach(el => skillObserver.observe(el));
  } else {
    $$('.reveal-up, .reveal-left, .reveal-right').forEach(el => el.classList.add('visible'));
    $$('.skill-bar-fill').forEach(el => { el.style.width = `${el.dataset.width || 0}%`; });
  }

  // 7. PROJECT FILTER
  const filterButtons = $$('.filter-btn');
  const projectCards = $$('.project-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter || 'all';
    projectCards.forEach(card => {
      const visible = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !visible);
      if (visible) {
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = 'filterReveal .4s ease forwards';
      }
    });
  }));

 
/* ============================================================
   8. CONTACT FORM — EMAILJS + AUTOMATIC REPLY
============================================================ */

const form = $('#contact-form');
const submitButton = $('#submit-btn');
const successMessage = $('#form-success');
const errorMessage = $('#form-error-msg');

if (form && submitButton) {

    const buttonText = $('.btn-text', submitButton);
    const buttonLoading = $('.btn-loading', submitButton);

    const fieldRules = {
        fname: value =>
            value.trim().length >= 2
                ? ''
                : 'Please enter your full name.',

        femail: value =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
                ? ''
                : 'Please enter a valid email address.',

        fsubject: value =>
            value.trim().length >= 3
                ? ''
                : 'Please enter a subject.',

        fmessage: value =>
            value.trim().length >= 10
                ? ''
                : 'Please enter a message (at least 10 characters).'
    };

    const showMessage = (element, visible) => {
        if (element) {
            element.hidden = !visible;
        }
    };

    // Validate individual fields
    const validateField = id => {

        const input = document.getElementById(id);
        const error = document.getElementById(`err-${id}`);

        if (!input) return false;

        const message = fieldRules[id](input.value);

        if (error) error.textContent = message;

        input.setAttribute('aria-invalid', String(Boolean(message)));

        input.style.borderColor = message ? '#e08a7d' : '';

        return !message;
    };

    // Validate while typing and leaving fields
    Object.keys(fieldRules).forEach(id => {

        const field = document.getElementById(id);

        if (field) {

            field.addEventListener('blur', () => validateField(id));

            field.addEventListener('input', () => {

                if (field.getAttribute('aria-invalid') === 'true') {
                    validateField(id);
                }

            });
        }
    });

    // Form submission
    form.addEventListener('submit', async event => {

        event.preventDefault();

        showMessage(successMessage, false);
        showMessage(errorMessage, false);

        // Validate all fields
        const isValid = Object.keys(fieldRules)
            .map(validateField)
            .every(Boolean);

        if (!isValid) {

            const firstInvalid = form.querySelector('[aria-invalid="true"]');

            if (firstInvalid) firstInvalid.focus();

            return;
        }

        // Check EmailJS
        if (!window.emailjs || !emailjsReady) {

            console.error('EmailJS is not initialized.');

            if (errorMessage) {
                errorMessage.textContent =
                    'Email service unavailable. Please try again later.';
            }

            showMessage(errorMessage, true);

            return;
        }

        // Loading state
        submitButton.disabled = true;

        if (buttonText) buttonText.hidden = true;

        if (buttonLoading) buttonLoading.hidden = false;

        // Get form data
        const fromName = $('#fname', form).value.trim();

        const fromEmail = $('#femail', form).value.trim();

        const subject = $('#fsubject', form).value.trim();

        const message = $('#fmessage', form).value.trim();

        // Common parameters for both templates
        const templateParams = {

            from_name: fromName,

            from_email: fromEmail,

            subject: subject,

            message: message,

            to_email: TO_EMAIL,

            reply_to: fromEmail

        };

        try {

            /* =========================================
               EMAIL 1: SEND MESSAGE TO ROHITH
            ========================================= */

            const ownerResponse = await window.emailjs.send(

                EMAILJS_SERVICE_ID,

                EMAILJS_TEMPLATE_ID,

                templateParams

            );

            console.log('Owner email sent:', ownerResponse);


            /* =========================================
               EMAIL 2: AUTOMATIC REPLY TO VISITOR
            ========================================= */

            const autoReplyParams = {

                from_name: fromName,

                from_email: fromEmail,

                subject: subject,

                message: message,

                to_email: fromEmail,

                reply_to: TO_EMAIL

            };

            const replyResponse = await window.emailjs.send(

                EMAILJS_SERVICE_ID,

                EMAILJS_AUTOREPLY_TEMPLATE_ID,

                autoReplyParams

            );

            console.log('Automatic reply sent:', replyResponse);


            /* =========================================
               SUCCESS
            ========================================= */

            form.reset();

            Object.keys(fieldRules).forEach(id => {

                const field = document.getElementById(id);

                const error = document.getElementById(`err-${id}`);

                if (field) {

                    field.style.borderColor = '';

                    field.removeAttribute('aria-invalid');

                }

                if (error) error.textContent = '';

            });

            if (successMessage) {

                successMessage.textContent =
                    'Your message has been sent successfully! A confirmation email has been sent to you.';

            }

            showMessage(successMessage, true);

            window.setTimeout(() => {

                showMessage(successMessage, false);

            }, 7000);

        } catch (error) {

            console.error('EmailJS ERROR:', {

                status: error && error.status,

                text: error && error.text,

                message: error && error.message,

                error

            });

            if (errorMessage) {

                errorMessage.textContent =
                    'Something went wrong. Please try again later.';

            }

            showMessage(errorMessage, true);

            window.setTimeout(() => {

                showMessage(errorMessage, false);

            }, 8000);

        } finally {

            // Restore button
            submitButton.disabled = false;

            if (buttonText) buttonText.hidden = false;

            if (buttonLoading) buttonLoading.hidden = true;

        }

    });
}

  // 9. FOOTER YEAR
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // 10. SMOOTH INTERNAL LINKS
  $$('a[href^="#"]').forEach(anchor => anchor.addEventListener('click', event => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    const navHeight = navbar ? navbar.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  }));

  // 11. HERO ORB PARALLAX
  if (!isTouchDevice) {
    document.addEventListener('mousemove', event => {
      const dx = (event.clientX - window.innerWidth / 2) / window.innerWidth;
      const dy = (event.clientY - window.innerHeight / 2) / window.innerHeight;
      $$('.orb').forEach((orb, index) => {
        const factor = (index + 1) * 18;
        orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
      });
    });
  }

  // 12. CARD TILT (desktop only)
  if (!isTouchDevice) {
    $$('.cert-card, .sport-card').forEach(card => {
      card.addEventListener('mousemove', event => {
        const rect = card.getBoundingClientRect();
        const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
        const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // 13. FILTER ANIMATION KEYFRAME
  try {
    if (document.styleSheets.length) {
      const sheet = document.styleSheets[0];
      sheet.insertRule('@keyframes filterReveal { from { opacity:0; transform:scale(.96) translateY(12px) } to { opacity:1; transform:none } }', sheet.cssRules.length);
    }
  } catch (error) {
    // Cross-origin stylesheets may reject cssRules access; filtering still works.
  }

  console.log('%c Portfolio Ready', 'color:#c9a05c;font-size:14px;font-weight:bold;');
});
