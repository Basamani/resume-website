$(function () {
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
  });

  // Gentle entrance for content sections as the page loads.
  $(".feature-card, .resume-block, .bio-section").each(function (index) {
    $(this).css("animation", "rise .55s ease both");
    $(this).css("animation-delay", (index * 0.08) + "s");
  });

  // Highlight the current page in the navigation.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === currentPage) $(this).addClass("active");
  });
});