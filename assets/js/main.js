(function ($) {
	"use strict";

	// PRELOADER	
	const intro = document.querySelectorAll('.intro')
	intro.forEach(wrap => {
		let preloader = wrap.querySelector('.preloader')
		let introText = wrap.querySelector('.intro-text')
		let loader = preloader.querySelector('.loader')
		let counter = 0

		setTimeout(() => {
			preloader.classList.remove('hidden')
		}, 1000);

		let countingfunc = ()=>{			
			counter++
			if (counter >= loader.parentElement.clientWidth) {
				loader.style.width = '100%';
				clearInterval(countingfunc)
				setTimeout(() => {
					preloader.classList.add('hidden')
					introText.classList.add('active')
				}, 500);
			}else{				
				loader.style.width = counter + 'px';
			}		
		}
		setInterval(() => {countingfunc()}, 10);
	});

	/*=========================
	product-details-slider
	===========================*/
	$('.product-details-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-angle-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-angle-right"></i></button>',
	});

	/*=========================
	magnificPopup image JS
	===========================*/
	$('.video-btn').magnificPopup({
		type: 'iframe'
	});

	$('.pop-img-btn').magnificPopup({
		type: 'image'
	});
	$('.gallery-item a').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});
	
	// show or hide input password text
	const passwordBx = document.querySelectorAll(".password-bx");

	passwordBx.forEach((bx) => {
		let input = bx.querySelector("input");
		let icon = bx.querySelector("i");

		icon.addEventListener("click", () => {
			if (input.type == "password") {
			input.type = "text";
			icon.classList.remove("fa-eye-slash");
			icon.classList.add("fa-eye");
			} else {
			input.type = "password";
			icon.classList.remove("fa-eye");
			icon.classList.add("fa-eye-slash");
			}
		});
	});


	// qty
	const qty = document.querySelectorAll('.qty')
	qty.forEach(wrap => {
		let up = wrap.querySelector('.qty-up')
		let down = wrap.querySelector('.qty-down')
		let input = wrap.querySelector('input')
		let min = +input.getAttribute('min')
		let max = +input.getAttribute('max')
		input.defaultValue = input.value
		up.addEventListener('click', ()=>{
			if (input.value < max) {
				input.value++;
				input.defaultValue = input.value
			}
		})
		down.addEventListener('click', ()=>{
			if (input.value > min) {
				input.value--;
				input.defaultValue = input.value
			}
		})
	});

	// FAQ
	function accourdion(wrapName, itemName, titleName, bodyName) {

		const accoWrap = document.querySelectorAll(wrapName)

		accoWrap.forEach(wrap => {
			let accoBox = wrap.querySelectorAll(itemName)
			accoBox.forEach(bx => {
				let title = bx.querySelector(titleName)
				let body = bx.querySelector(bodyName)
	
				if (bx.classList.contains('active')) {
					body.style.maxHeight = body.scrollHeight + 'px'
				}
				title.addEventListener('click', ()=>{
					if (bx.classList.contains('active')) {
						bx.classList.remove('active')
						body.style.maxHeight = null;
					}else{
						for (let i = 0; i < accoBox.length; i++) {
							accoBox[i].classList.remove('active')
							accoBox[i].querySelector(bodyName).style.maxHeight = null;
						}
						bx.classList.add('active')
						body.style.maxHeight = body.scrollHeight + 'px';
					}
				})
			});
		});

	}
	accourdion('.faq-box-wrap', '.faq-box', '.faq-box-title', '.faq-box-body')
	accourdion('.profile-options-expandable', '.profile-option', '.profile-option-title', '.profile-option-expand')

	
// custom tab
tabFunc(document.querySelectorAll('.order-links li'), document.querySelectorAll('.order-tab'))

function tabFunc(tabLinks, tabs) {
  tabLinks.forEach((link, index) => {
    link.addEventListener('click', ()=>{
      for (let i = 0; i < tabLinks.length; i++) {
        tabLinks[i].classList.remove('active')
        tabs[i].classList.remove('active')
      }
      link.classList.add('active')
      tabs[index].classList.add('active')
    })
  });
}

// popup Open
popup('.filter-btn', '.product-filter-wrap', '.close')
popup('.popup-open', '.popup-wrap', '.popup-close')
popup('.size-guide-open', '.size-guide-wrap', '.close')
popup('.location-popup-open', '.location-popup-wrap', '.close')

function popup(opeper, wrapper, closer) {
	const popupOpen = document.querySelectorAll(opeper)
	popupOpen.forEach(btn => {
		let wrap = document.querySelector(wrapper)	

		let close = document.querySelector(closer)
		let overlay = wrap.querySelector('.overlay')
		btn.addEventListener('click', ()=>{
			wrap.classList.add('active')
		})
		close.addEventListener('click', ()=>{
			wrap.classList.remove('active')
		})
		overlay.addEventListener('click', ()=>{
			wrap.classList.remove('active')
		})
	});
}



	// CART NUMBERE FORMAT
	const ccInput = document.querySelectorAll('.cc-format')
	ccInput.forEach(input => {
		function cc_format(value) {
			var v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
			var matches = v.match(/\d{4,16}/g);
			var match = matches && matches[0] || ''
			var parts = []
			for (let i = 0, len = match.length; i < len; i += 4) {
			  parts.push(match.substring(i, i+4))
			}
			if (parts.length) {
			  return parts.join(' ')
			} else {
			  return value
			}
		  }
		input.addEventListener('input', ()=>{
			input.value = cc_format(input.value)
		})
	});

	// select sibling child     
	const selectableList = document.querySelectorAll('.choose-size-list li, .choose-color-list li')
	selectableList.forEach((list) => {
		list.addEventListener("click", () => {
			let sibling = list.parentElement.children;
			if (list.classList.contains("active")) {
				for (let i = 0; i < sibling.length; i++) {
					sibling[i].classList.remove("active");
				}
			} else {
				for (let i = 0; i < sibling.length; i++) {
					sibling[i].classList.remove("active");
				}
				list.classList.add("active");
			}
		});
	});

	// class change on click items	
	classChangeItems(document.querySelectorAll('.pay-card-item'), 'active')
	function classChangeItems(items, className) {
		items.forEach(item => {
			item.addEventListener('click', ()=>{
				for (let i = 0; i < item.parentElement.children.length; i++) {
					item.parentElement.children[i].classList.remove(className)
				}
				item.classList.add(className)
			})
		});
	}

   // niceSelect
   $("select").niceSelect();
	
})(jQuery);