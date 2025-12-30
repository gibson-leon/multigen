(function ($) {
  'use strict';

  // Preloader
  $(window).on('load', function () {
    const preload = $('.preloader');

    if (!$('body').hasClass('preloader-hide')) {
      preload.find('.preloader__spinner').fadeOut(300);

      setTimeout(function () {
        preload.addClass('closed');
        $('body').addClass('animated--swiper--active');
      }, 300);

      setTimeout(function () {
        preload.addClass('loaded');
        $('body').addClass('animated--active');

        // Initialize ScrollOut AFTER preloader finishes
        ScrollOut({
          targets: '[data-onovo-scroll],   [data-main-scroll], [data-green-scroll], [data-zoom-out]',
          once: true,
          threshold: 0.5
        });

        ScrollOut({
          targets: '[data-tracking-contract]',
          threshold: 0.3,
          once: true,
          onShown: function (el) {
            el.classList.add('tracking-in-contract');
          }
        });

        // ✅ Optional: Refresh ScrollOut in case layout shifted
        ScrollOut.update();
      }, 1100);
    } else {
      $('body').addClass('animated--active animated--swiper--active');


    }
  });

  // Splitting
  Splitting({ by: 'lines' });

  // Wrap words
  $('.word').wrap('<span></span>');

  // Append overlays
  $('[data-onovo-overlay]').append('<div class="onovo-overlay"></div>');
  $('[data-main-overlay]').append('<div class="main-overlay"></div>');
  $('[data-green-overlay]').append('<div class="green-overlay"></div>');

})(jQuery);