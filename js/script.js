const toggleMenu = $(".toggler");
const sideNav = $("nav");
const links = $(".nav-links a");

// Nav
function closeSideNav() {
  toggleMenu.removeClass("active");
  const navWidth = sideNav.outerWidth();
  sideNav.animate({ left: -navWidth }, 500);
  links.animate({ top: 300, opacity: 0 }, 500);
}
function openSideNav() {
  toggleMenu.addClass("active");
  sideNav.animate({ left: 0 }, 500);
  for (let i = 0; i < links.length; i++) {
    links.eq(i).animate({ top: 0, opacity: 1 }, (i + links.length) * 100);
  }
}
function getSectionTop(section) {
  const sectionTop = $(section).offset().top;
  return sectionTop;
}
function getSectionHeight(section) {
  const sectionHeight = $(section).outerHeight();
  return sectionHeight;
}

$(window).click((e) => {
  if ($(e.target).closest(sideNav).length) return;
  closeSideNav();
});
toggleMenu.click(() => {
  toggleMenu.hasClass("active") ? closeSideNav() : openSideNav();
});
// links.click((e) => {
//   $(e.target).addClass("active");
//   $(e.target).siblings().removeClass("active");
// });

// Back To Top
$(window).scroll(() => {
  $(window).scrollTop() > getSectionTop("#details") - 100
    ? $(".back-to-top").addClass("show")
    : $(".back-to-top").removeClass("show");

  for (let i = 0; i < links.length; i++) {
    const scrollTop = $(window).scrollTop();
    const id = links.eq(i).attr("href");
    const sectionTop = getSectionTop(id);
    const sectionHeight = getSectionHeight(id);
    const scrollPoint = scrollTop + Math.min($(window).height() / 2, sectionHeight / 2);
    if (scrollPoint >= sectionTop && scrollPoint < sectionTop + sectionHeight) {
      links.eq(i).addClass("active");
      links.eq(i).siblings().removeClass("active");
    }
  }
});
$(".back-to-top").click(() => {
  $("html, body").animate({ scrollTop: 0 }, 200);
});

// Details
for (let i = 1; i < 6; i++) {
  const h3 = document.createElement("h3");
  $(h3).text(`Singer ${i}`);
  const p = document.createElement("p");
  $(p).text(
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptas, obcaecati porro illo impedit doloribus ex debitis officiis asperiores nihil facere error molestias. Temporibus similique culpa repudiandae impedit ducimus vitae accusantium architecto quo molestias deserunt debitis optio veritatis, aperiam mollitia totam reiciendis ex iure dolores assumenda blanditiis dolor delectus pariatur! Repellat ea omnis veritatis totam aliquid. Dolorum maxime aliquid officiis quam similique excepturi numquam in ab. Dolorem nihil minus voluptates illo nesciunt exercitationem tempora nisi pariatur ex a ut, modi fugiat laudantium eum inventore in consequuntur. Quo, aut numquam commodi unde cum voluptates sed mollitia debitis consequatur eaque facere hic ut."
  );
  $("#details .container").append(h3, p);
}

$("#details h3").click(function (e) {
  // $(e.target).siblings().not("p").next().slideUp(300);
  $("#details p").not($(this).next()).slideUp(300);
  $(this).next().slideToggle(300);
});

// Duration
const pad = (n) => String(n).padStart(2, "0");
function countDown(to) {
  const deadline = new Date(to);
  const now = new Date();
  const diff = Math.max(0, Math.floor((deadline - now) / 1000));

  const days = Math.floor(diff / 86400);
  const hours = Math.floor(diff / 3600) % 24;
  const minutes = Math.floor(diff / 60) % 60;
  const seconds = diff % 60;

  $(".days").text(`${pad(days)} d`);
  $(".hours").text(`${pad(hours)} h`);
  $(".minutes").text(`${pad(minutes)} m`);
  $(".seconds").text(`${pad(seconds)} s`);

  return diff > 0;
}

countDown("2026-12-25 15:00:00");
$(window).on("load", () => {
  const interval = setInterval(() => {
    const isRunning = countDown("2026-12-25 15:00:00");
    if (!isRunning) clearInterval(interval);
  }, 1000);
});

// Contact
$("#contact textarea").on("input", function (e) {
  const remaining = 100 - $(this).val().length;
  if (remaining <= 0) {
    $(".remaining").text(0);
    $(this).addClass("limit");
  } else {
    $(".remaining").text(remaining);
    $(this).removeClass("limit");
  }
});
