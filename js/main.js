/**
 * くるみ ワイヤーフレーム 共通JavaScript（v2）
 * ハンバーガーメニュー、FAQアコーディオン、スクロールヘッダー、追従CTA等
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- ヘッダーのスクロール時影追加 ---
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 10) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- ハンバーガーメニュー ---
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.header__nav');
  const overlay = document.querySelector('.overlay');

  if (hamburger && nav) {
    const toggleMenu = () => {
      const isOpen = hamburger.classList.toggle('is-open');
      nav.classList.toggle('is-open');
      if (overlay) overlay.classList.toggle('is-visible');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMenu);

    if (overlay) {
      overlay.addEventListener('click', toggleMenu);
    }

    // ナビリンククリックでメニューを閉じる
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (hamburger.classList.contains('is-open')) {
          toggleMenu();
        }
      });
    });
  }

  // --- FAQアコーディオン ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question');
    if (question) {
      question.addEventListener('click', () => {
        const parent = item.closest('.faq-category');
        if (parent) {
          parent.querySelectorAll('.faq-item').forEach(other => {
            if (other !== item && other.classList.contains('is-open')) {
              other.classList.remove('is-open');
            }
          });
        }
        item.classList.toggle('is-open');
      });
    }
  });

  // --- スムーズスクロール（アンカーリンク） ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- ページ内の現在位置ナビハイライト ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.header__nav-item a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('is-active');
    }
  });

  // --- スクロールアニメーション（フェードイン） ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // --- LPフォームのバリデーション（簡易版） ---
  const lpForm = document.querySelector('.lp-form form');
  if (lpForm) {
    lpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // WFなので送信はしない。確認メッセージだけ表示
      alert('※ワイヤーフレームのため、実際の送信は行われません。');
    });
  }

});
