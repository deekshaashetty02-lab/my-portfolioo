/* ==========================================================================
   PERSONAL PORTFOLIO - RESUME & BIO-DATA WEBSITE
   Shared JavaScript & jQuery Interactions (js/script.js)
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Display a subtle toast notification using jQuery fade animations.
   * @param {string} message - Message to show inside the toast.
   */
  function showToast(message) {
    var $toast = $('#toast');
    if (!$toast.length) return;

    $toast.find('.toast-text').text(message);
    $toast.stop(true, true).fadeIn(220).css('display', 'flex');

    clearTimeout($toast.data('hideTimer'));
    var timer = setTimeout(function () {
      $toast.fadeOut(300);
    }, 2600);
    $toast.data('hideTimer', timer);
  }

  /**
   * Animate any skill progress bar whose card is visible.
   */
  function animateProgressBars() {
    $('.progress-fill').each(function () {
      var $bar = $(this);
      if ($bar.data('animated')) return;

      var $card = $bar.closest('.skill-card');
      if ($card.is(':visible')) {
        var rect = this.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 60) {
          var targetWidth = $bar.attr('data-level') || '0';
          $bar.css('width', targetWidth + '%');
          $bar.data('animated', true);
        }
      }
    });
  }

  /**
   * Reveal elements smoothly as they enter the viewport using jQuery.
   */
  function revealVisibleElements() {
    var windowBottom = $(window).scrollTop() + $(window).height();

    $('.reveal').each(function () {
      var $el = $(this);
      if ($el.hasClass('visible')) return;

      var elementTop = $el.offset().top;
      if (elementTop <= windowBottom - 40) {
        $el.addClass('visible');
      }
    });

    animateProgressBars();
  }

  /**
   * Ensure every section and skill bar is expanded before printing.
   */
  function prepareDocumentForPrint() {
    $('.reveal').addClass('visible');
    $('.skill-card').show();
    $('.progress-fill').each(function () {
      var level = $(this).attr('data-level') || '0';
      $(this).css('width', level + '%').data('animated', true);
    });
  }

  $(document).ready(function () {
    // 1. Dynamic current year in footer
    var currentYear = new Date().getFullYear();
    $('#currentYear').text(currentYear);

    // 2. Sticky Navbar shadow & Back-to-Top visibility on scroll
    function handleScroll() {
      var scrollTop = $(window).scrollTop();
      if (scrollTop > 20) {
        $('.navbar').addClass('scrolled');
      } else {
        $('.navbar').removeClass('scrolled');
      }

      if (scrollTop > 320) {
        $('#backToTop').fadeIn(220).css('display', 'flex');
      } else {
        $('#backToTop').fadeOut(220);
      }

      revealVisibleElements();
    }

    $(window).on('scroll', handleScroll);
    handleScroll(); // Run once on initial load

    // 3. Mobile Responsive Navigation Menu (jQuery slideToggle)
    var $navToggle = $('#navToggle');
    var $navMenu = $('#navMenu');

    $navToggle.on('click', function () {
      var isExpanded = $(this).attr('aria-expanded') === 'true';
      $(this).attr('aria-expanded', String(!isExpanded));

      var $icon = $(this).find('i');
      if (isExpanded) {
        $navMenu.slideUp(220, function () {
          $(this).removeClass('open').css('display', '');
        });
        $icon.removeClass('fa-xmark').addClass('fa-bars');
      } else {
        $navMenu.addClass('open').hide().slideDown(240);
        $icon.removeClass('fa-bars').addClass('fa-xmark');
      }
    });

    // Close mobile menu when clicking a link
    $navMenu.find('a').on('click', function () {
      if ($(window).width() <= 768 && $navMenu.hasClass('open')) {
        $navMenu.slideUp(180, function () {
          $(this).removeClass('open').css('display', '');
        });
        $navToggle.attr('aria-expanded', 'false');
        $navToggle.find('i').removeClass('fa-xmark').addClass('fa-bars');
      }
    });

    // Reset menu inline styles on desktop resize
    $(window).on('resize', function () {
      if ($(window).width() > 768) {
        $navMenu.removeClass('open').css('display', '');
        $navToggle.attr('aria-expanded', 'false');
        $navToggle.find('i').removeClass('fa-xmark').addClass('fa-bars');
      }
    });

    // Close mobile menu on Escape key
    $(document).on('keydown', function (e) {
      if (e.key === 'Escape' && $navMenu.hasClass('open')) {
        $navToggle.trigger('click');
      }
    });

    // 4. Smooth Scrolling for In-Page Anchor Links
    $('a[href^="#"]').on('click', function (e) {
      var targetId = $(this).attr('href');
      if (!targetId || targetId === '#') return;

      var $target = $(targetId);
      if ($target.length) {
        e.preventDefault();
        var navHeight = $('.navbar').outerHeight() || 74;
        $('html, body').animate(
          { scrollTop: $target.offset().top - navHeight - 16 },
          550
        );
      }
    });

    // 5. Back-to-Top Button
    $('#backToTop').on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 550);
    });

    // 6. Resume Page: Interactive jQuery Skill Category Filter
    $('.filter-btn').on('click', function () {
      var category = $(this).attr('data-filter');

      $('.filter-btn').removeClass('active').attr('aria-pressed', 'false');
      $(this).addClass('active').attr('aria-pressed', 'true');

      if (category === 'all') {
        $('.skill-card').stop(true, true).fadeIn(260, function () {
          animateProgressBars();
        });
      } else {
        $('.skill-card').each(function () {
          var $card = $(this);
          if ($card.attr('data-category') === category) {
            $card.stop(true, true).fadeIn(260, function () {
              animateProgressBars();
            });
          } else {
            $card.stop(true, true).fadeOut(180);
          }
        });
      }
    });

    // 7. Print / Download PDF Resume & Bio-data Buttons
    $('#printResumeBtn, #printBiodataBtn').on('click', function () {
      prepareDocumentForPrint();
      showToast('Opening print dialog — choose "Save as PDF" to download.');
      setTimeout(function () {
        window.print();
      }, 150);
    });

    // Ensure Ctrl+P also prepares all hidden/animated blocks
    window.addEventListener('beforeprint', prepareDocumentForPrint);

    // 8. Copy Contact Information to Clipboard
    $('.copy-btn').on('click', function () {
      var textToCopy = $(this).attr('data-copy');
      var label = $(this).attr('data-label') || 'Text';
      if (!textToCopy) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(
          function () {
            showToast(label + ' copied to clipboard!');
          },
          function () {
            fallbackCopy(textToCopy, label);
          }
        );
      } else {
        fallbackCopy(textToCopy, label);
      }
    });

    function fallbackCopy(text, label) {
      var tempInput = document.createElement('input');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        showToast(label + ' copied to clipboard!');
      } catch (err) {
        showToast('Copy manually: ' + text);
      }
      document.body.removeChild(tempInput);
    }
  });
})();
