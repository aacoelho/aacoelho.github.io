//Skew Effect Variables
const section = $(".skew-effect");
let currentPixel = $(window).scrollTop();
const range = 5;

$(document).ready(function () {
  //Arrows
  $(".landing-section__corner .arrow").on("click", function () {
    goTo(".selected-works");
  });

  $(".footer__arrow .arrow").on("click", function () {
    goTo("body");
  });

  //Transition Out - Loading
  $(".js-transition-link").click(function (e) {
    e.preventDefault();
    newLocation = this.href;

    $("body").addClass("body--no-scroll");
    $(".main").addClass("main--fade-out");
    $(".loading__text").css("opacity", "0");
    $(".loading")
      .removeClass("loading--hidden")
      .removeClass("loading--out")
      .addClass("loading--in");
    // $("body").css("overflow", "hidden");
    // $(".loading").removeClass("loading--out").removeClass("loading--hidden").addClass("loading--in");

    setTimeout(function () {
      $(location).attr("href", newLocation);
    }, 300);
  });

  //Orientation Title
  orientationScreen();

  $(window).resize(function () {
    orientationScreen();
  });

  $(window).on("orientationchange", function (event) {
    orientationScreen();
  });

  looper();
});

//Transition In - Loading
$(window).on("load", function () {
  $(".loading__text").css("opacity", "0");
  $(".loading").addClass("loading--out");
  $("body").removeClass("body--no-scroll");
  $(".main").addClass("main--fade-in");

  setTimeout(function () {
    $(".loading").addClass("loading--hidden");
  }, 300);
});

//Orientation Mobile Screen
function orientationScreen() {
  if (window.innerHeight < window.innerWidth) {
    $("body").addClass("body--landscape");
  } else {
    $("body").removeClass("body--landscape");
  }
}

//Scroll to Anchor
function goTo(target) {
  $("html, body").animate(
    {
      scrollTop: $(target).offset().top,
    },
    1500,
    "swing"
  );
  return false;
}

//Skew Effect
const looper = function () {
  const newPixel = $(window).scrollTop();
  const diff = newPixel - currentPixel;
  let speed = diff * 0.12;

  if (speed > range) {
    speed = range;
  } else if (speed < -range) {
    speed = -range;
  }

  if (speed != 0) {
    $(".skew-effect img").addClass("skew-effect__img--shadow");
  } else {
    $(".skew-effect img").removeClass("skew-effect__img--shadow");
  }

  if ($(window).width() < 1024) {
    speed = 0;
  }
  section.css("transform", "skewY(" + speed + "deg)");

  currentPixel = newPixel;

  requestAnimationFrame(looper);
};
