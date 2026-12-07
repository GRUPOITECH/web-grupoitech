
$(document).ready(function(){

	// Sticky Menu
    var wind = $(window);
    var sticky = $('.menu-bar');
    wind.on('scroll', function () {
        var scroll = wind.scrollTop();
        if (scroll < 100) {
            sticky.removeClass('sticky-menu');
        } else {
            sticky.addClass('sticky-menu');
        }
    });

	// Menu
	$('.menu-toggle').click(function(){
		$('.menu-toggle').toggleClass('active');
		$('.main-menu').toggleClass('active');
		$('.sub-menu').hide();
	});

	$('.menu-item-has-children a').click(function(){
		$(this).siblings(".sub-menu").slideToggle();
	});

	// Slider
	$('.banner-carousel').owlCarousel({
		items:1,
		autoplay:true,
		autoplayTimeout:5000,
		loop:true,
		animateOut: 'fadeOut',
		dots: false,
	});

	// Feature Box Slider
	$('.feature-slider').slick({
		vertical: true,
		slidesToShow: 3,
		slidesToScroll: 1,
		autoplay: true,
		arrows: false,
		dots: false,
		prevArrow: '<div class="slick-prev"></div>',
		nextArrow: '<div class="slick-next"></div>',
	});

	// Service
	$('.service-carousel').owlCarousel({
		autoplay:true,
		autoplayTimeout:5000,
		dots: true,
		loop:true,
		dotsEach:1,
		responsive:{
	        0:{
	            items:1,
	        },
	        768:{
	            items:2,
	        },
			992:{
				items:3,
			},
			1920:{
				items:4,
			}
	    }
	});

	// Testimonial
	$('.testimonial-carousel').owlCarousel({
		items:1,
		autoplay:true,
		autoplayTimeout:5000,
		loop:true,
	});

	// Counter Up
	$('.counter').counterUp({
		delay: 10,
		time: 1000
	});

	// Blog
	$('.blog-carousel').owlCarousel({
		items:3,
		autoplay:true,
		autoplayTimeout:5000,
		loop:true,
		responsive:{
	        0:{
	            items:1,
	        },
	        768:{
	            items:2,
	        },
			992:{
				items:3,
			},
			1920:{
				items:3,
			}
	    }
	});

	// About Tab
	let tabs = document.querySelectorAll('.tab');
    let content = document.querySelectorAll('.content-item');
    for (let i = 0; i < tabs.length; i++) {            
        tabs[i].addEventListener('click', () => tabClick(i));
    }

    function tabClick(currentTab) {
        removeActive();
        tabs[currentTab].classList.add('active');
        content[currentTab].classList.add('active');
        console.log(currentTab);
    }

    function removeActive() {
        for (let i = 0; i < tabs.length; i++) {
            tabs[i].classList.remove('active');
            content[i].classList.remove('active');
        }
    }

	/*================
	 Accordion
	==================*/
	
	$('.accordion > li:eq(0) a').addClass('active').next().slideDown();

	$('.accordion a').click(function(j) {
		var dropDown = $(this).closest('li').find('p');

		$(this).closest('.accordion').find('p').not(dropDown).slideUp();

		if ($(this).hasClass('active')) {
			$(this).removeClass('active');
		} else {
			$(this).closest('.accordion').find('a.active').removeClass('active');
			$(this).addClass('active');
		}

		dropDown.stop(false, true).slideToggle();

		j.preventDefault();
	});


	/*================
	 Search Popup
	==================*/

	if($('.search-icon').length) {
		$('.search-icon').on('click', function() {
			$('body').addClass('search-active');
		});
		$('.close-search').on('click', function() {
			$('body').removeClass('search-active');
		});
	}

	

});