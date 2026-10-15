

window.addEventListener("load", function() {



  $('[data-toggle="tooltip"]').tooltip();
  
  gsap.registerPlugin(ScrollTrigger);


const t = document.querySelector("#e-card-section");
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".e-card-section",
        start: "0 top",
        end: "bottom top",
        scrub: true,
    }
});

tl.fromTo(".ecosystem-wraper", { gap: 0 }, { gap: "0.875em", duration: 0.01 }, 0.01)
    .fromTo(".e-card_backfside", { borderRadius: 0 }, { borderRadius: "1.5em", duration: 0.1 }, 0.01)
    .fromTo(".ecosystem-wraper", { borderRadius: "1.5em", overflow: "hidden" }, { borderRadius: 0, overflow: "visible", duration: 0.01 }, ">")
    .to(".e-card_front_side", { rotateY: "0deg", stagger: { amount: 0.1, from: "edges" } }, ">")
    .to(".e-card_backfside", { rotateY: "-180deg", stagger: { amount: 0.1, from: "edges" } }, "<")
    .to(".ecosystem-card:nth-child(1)", { x: "5em", y: "10em", rotateY: "20deg", rotateX: "5deg", rotateZ: "-20deg" })
    .to(".ecosystem-card:nth-child(2)", { zIndex: 10, x: "5em", y: "-10em", rotateY: "-15deg", rotateX: "-3deg", rotateZ: "10deg" }, "<")
    .to(".ecosystem-card:nth-child(3)", { x: "-3em", y: "5em", rotateY: "10deg", rotateX: "-3deg", rotateZ: "15deg" }, "<")
    .fromTo("[card-light]", { opacity: 0 }, { opacity: 0.2, duration: 1 }, 0);



    $(".custom-tabs a").click(function() {               

      var listItems = $(".custom-tabs a"); 
    
      for (let i = 0; i < listItems.length; i++) { 
          listItems[i].classList.remove("active"); 
      } 
    
      this.classList.add("active"); 
    });
    
    
   

//isotope start ecoystem

var buttonSelected = '*';
$('.filter-button-group').on( 'click', 'button', function() {
  // var filterValue = $(this).attr('data-filter');
  // $grid.isotope({ filter: filterValue });
  var filterValue = $(this).attr('data-filter');
  buttonSelected = filterValue;
  var filterDropdown = $('.cohort-filters option:selected').val();
  $grid.isotope({ filter: filterValue + filterDropdown });

});

    var $grid = $('#porfolio-list').isotope({
    
    });

    $(".filter-btn-wrap button").click(function() {               

      var listItems = $(".filter-btn-wrap button"); 
    
      for (let i = 0; i < listItems.length; i++) { 
          listItems[i].classList.remove("active"); 
      } 
    
      this.classList.add("active"); 
    }); 

    $('.filters-select').on( 'change', function() {
      var filterValue = this.value;
      filterValue = filterFns[ filterValue ] || filterValue;
      buttonSelected = filterValue;
      var filterDropdown = $('.cohort-filters option:selected').val();
      $grid.isotope({ filter: filterValue + filterDropdown });
    });
    
    $('.cohort-filters').on( 'change', function() {
      var filterValue = this.value;
      // filterValue = filterFns[ filterValue ] || filterValue;
      // $grid.isotope({ filter: filterValue });
      // $grid.isotope({ filter: buttonSelected + filterValue });
      $grid.isotope({ filter: buttonSelected + filterValue });
    });




//filter




//newsevents
var $grid1 = $('#news-events').isotope({
    
});
var filterFns = {

  numberGreaterThan50: function() {
    var number = $(this).find('.number').text();
    return parseInt( number, 10 ) > 50;
  },
  // show if name ends with -ium
  ium: function() {
    var name = $(this).find('.name').text();
    return name.match( /ium$/ );
  }
};
 
$('.filters-newsevents').on( 'change', function() {
  var filterValue = this.value;
  // use filterFn if matches value
  filterValue = filterFns[ filterValue ] || filterValue;
  $grid1.isotope({ filter: filterValue });
});


// responsive filter functions

// var filterFns = {
//   numberGreaterThan50: function() {
//     var number = $(this).find('.number').text();
//     return parseInt( number, 10 ) > 50;
//   },

//   // show if name ends with -ium
//   ium: function() {
//     var name = $(this).find('.name').text();
//     return name.match( /ium$/ );
//   }
// };
 

//filter end
    


//zoom




const options = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, options);
document.querySelectorAll('.map-pin_wrapper').forEach((pin, index) => {
  pin.dataset.delay = index * 100; // Adjust delay between each pin (200ms delay between each pin)
  observer.observe(pin);
});
jQuery(document).ready(function() {

  jQuery('.dropdown').hover(function() {
    jQuery(this).addClass('show');
    jQuery(this).find('.dropdown-menu').addClass('show');
  }, function() {
    jQuery(this).removeClass('show');
    jQuery(this).find('.dropdown-menu').removeClass('show');
  });
});





$(window).scroll(function(){
  var sticky = $('.ecosystem-navbar'),
      scroll = $(window).scrollTop();

  if (scroll >= 1000) sticky.addClass('echoheaderFixed');
  else sticky.removeClass('echoheaderFixed');
});


  let currentlyDisplayedModal = null; // Track the currently displayed modal

  // Function to show a modal
  function showModal(modalId) {
      // Hide the currently displayed modal if there is one
      if (currentlyDisplayedModal) {
          hideModal(currentlyDisplayedModal);
      }
      
      const modal = document.querySelector(modalId);
      if (modal) {
          modal.classList.add('show');
          modal.style.display = 'block';
          currentlyDisplayedModal = modalId; // Update the currently displayed modal
      }
  }

  // Function to hide a modal
  function hideModal(modalId) {
      const modal = document.querySelector(modalId);
      if (modal) {
          modal.classList.remove('show');
          modal.style.display = 'none';
          currentlyDisplayedModal = null; // Reset the currently displayed modal
      }
  }

  // Add click event listeners to the pins
  let pins = document.querySelectorAll('[data-modal-target]');
  pins.forEach(pin => {
      pin.addEventListener('mouseover', function () {
          const targetModal = pin.getAttribute('data-modal-target');
          showModal(targetModal);
      });
  });

  // Add click event listeners to the close buttons
  const closeButtons = document.querySelectorAll('[data-modal-close]');
  closeButtons.forEach(button => {
      button.addEventListener('click', function () {
          const targetModal = button.getAttribute('data-modal-close');
          hideModal(targetModal);
         
      });
  });

  

    $('.custom-modal-content').hover(function() {
  if ($(".portfolio-list").hasClass("scrollbar")) {
   
    $(".portfolio-list").removeClass('scrollbar');
  }
  else{
    $(".portfolio-list").addClass('scrollbar');
  }
});








$(".testimonial").owlCarousel({
  items: 4,
  margin:10,
  loop: true,
  nav: true,
  dots: false,
  autoplay:true,
  autoplayTimeout:2000,
  autoplayHoverPause:true,
  responsiveClass: true,
  responsive: {
  0: {
    items: 1,
    nav: false,
    navText:false, 
    dots:true,
    autoplay:true,
    autoplayHoverPause:true,
  },

  600: {
    items: 1,
    nav: false,
    navText:false, 
    dots:true,      
    autoplay:true,
    autoplayHoverPause:true,
  },
  600: {
    items: 2,
  },
 992: {
    items: 2,
  },
  1024: {
    items: 2,
  },

  1400: {
    items: 3,
    nav: true,
  },

  1600: {
    items: 4,
    nav: true,
  }
}
});

$(".insights-carousel").owlCarousel({
  items: 4,
  margin:15,
  loop: true,
  nav: false,
  dots: false,
  autoplay:true,
  autoplayTimeout:2000,
  autoplayHoverPause:true,
  responsiveClass: true,
  responsive: {
  0: {
    items: 1,
    nav: false,
    navText:false, 
    dots:true,
    autoplay:true,
    autoplayHoverPause:true,
  },

  600: {
    items: 1,
    nav: false,
    navText:false, 
    dots:true,      
    autoplay:true,
    autoplayHoverPause:true,
  },
  600: {
    items: 2,
  },
 992: {
    items: 2,
  },
  1024: {
    items: 2,
  },

  1400: {
    items: 3,
    nav: true,
  },

  1600: {
    items: 4,
    nav: true,
  }
}
});


// programmeOfferingGallery

$(".programmeOfferingGallery").owlCarousel({
  items: 3,
  margin:10,
  loop: true,
  nav: true,
  dots: false,
  autoplay:true,
  autoplayTimeout:2000,
  autoplayHoverPause:true,
  responsiveClass: true,
  responsive: {
  0: {
    items: 1,
    nav: false,
    navText:false, 
    dots:true,
    autoplay:true,
    autoplayHoverPause:true,
  },

  600: {
    items: 1,
    nav: false,
    navText:false, 
    dots:true,      
    autoplay:true,
    autoplayHoverPause:true,
  },
  600: {
    items: 2,
  },
 992: {
    items: 2,
  },
  1024: {
    items: 2,
  },

  1400: {
    items: 3,
    nav: true,
  },

  1600: {
    items: 3,
    nav: true,
  }
}
});

  //add all to same gallery
  $(".gallery-lightbox a").attr("data-fancybox","mygallery");
  // assign captions and title from alt-attributes of images:
  $(".gallery-lightbox a").each(function(){
    $(this).attr("data-caption", $(this).find("img").attr("alt"));
    $(this).attr("title", $(this).find("img").attr("alt"));
  });
  // start fancybox:
	$(".gallery-lightbox a").fancybox();
	$(".insights-lightbox a").fancybox();

  
});


