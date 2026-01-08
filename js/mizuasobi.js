/* 画像に水面 */
 $('.mizu-top_img').ripples({
  dropRadius: 80, // 波紋の大きさ（値が大きいほど大きくなる）
});
 /* 波 */
 $('#wave').wavify({
  height: 100,
  bones: 4,
  amplitude: 70,
  color: '#b5dcf2',
  speed: .20
 });
 /* ふわっと表示 */
 $(window).on('scroll', function () {
 $('.inview').each(function() {
      var targetPosition = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if
 (scroll > targetPosition - windowHeight) {
 $(this).addClass('show');
      }
    });
  });