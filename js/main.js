(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 90) {
            $('.nav-bar').addClass('fixed-top').css('padding', '0');
        } else {
            $('.nav-bar').removeClass('fixed-top').css('padding', '0px 90px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        console.log($videoSrc);

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Donation progress
    $('.donation-item .donation-progress').waypoint(function () {
        $('.donation-item .progress .progress-bar').each(function () {
            $(this).css("height", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Header carousel
    $(".header-carousel").owlCarousel({
        animateOut: 'rotateOutUpRight',
        animateIn: 'rotateInDownLeft',
        items: 1,
        autoplay: true,
        smartSpeed: 1000,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        items: 1,
        autoplay: true,
        smartSpeed: 1000,
        animateIn: 'fadeIn',
        animateOut: 'fadeOut',
        dots: false,
        loop: true,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    //Atom
    function changing(){
        const box = document.getElementById("box");

        setTimeout(function(){
            box.innerHTML= "NGO Organization";
            box.style.opacity = "1";
        },500);
        setTimeout(function(){
            box.style.opacity = "0.8";
        },3300);
        setTimeout(function(){
            box.style.opacity = "0.6";
        },3500);
        setTimeout(function(){
            box.style.opacity = "0.4";
        },3600);
        setTimeout(function(){
            box.style.opacity = "0.2";
        },3700);
        setTimeout(function(){
            box.style.opacity = "0";
        },3800);
        setTimeout(function(){
            box.style.opacity = "0";
        },4000);


        setTimeout(function(){
            box.innerHTML = "Non-Profitable Organization";
            box.style.opacity = "1";
        },4500);
        setTimeout(function(){
            box.style.opacity = "0.8";
        },9300);
        setTimeout(function(){
            box.style.opacity = "0.6";
        },9500);
        setTimeout(function(){
            box.style.opacity = "0.4";
        },9600);
        setTimeout(function(){
            box.style.opacity = "0.2";
        },9700);
        setTimeout(function(){
            box.style.opacity = "0";
        },9800);
        setTimeout(function() {
            box.style.opacity = "0";
        },10000);


        setTimeout(function(){
            box.innerHTML = "Environment and Humanitarian";
            box.style.opacity = "1";
        },10500);
        setTimeout(function(){
            box.style.opacity = "0.8";
        },14300);
        setTimeout(function(){
            box.style.opacity = "0.6";
        },14500);
        setTimeout(function(){
            box.style.opacity = "0.4";
        },14600);
        setTimeout(function(){
            box.style.opacity = "0.2";
        },14700);
        setTimeout(function(){
            box.style.opacity = "0";
        },14800);
        setTimeout(function(){
            box.style.opacity = "0";
        },15000);
    }
    changing();
    setInterval(changing,15000);
    //Atom Ends



    //Paragrafh
    function changingBox(){
        const N_Box = document.getElementById("New-box");

        setTimeout(function(){
            N_Box.innerHTML= "while promoting a sustainable environment, renewable energy and water solutions, climatesmart agriculture, and livelihood opportunitStrengthening community resilience in the face of climate chanies also with the more power.";
            N_Box.style.opacity = "1";
        },500);
        setTimeout(function(){
            N_Box.style.opacity = "0.8";
        },3300);
        setTimeout(function(){
            N_Box.style.opacity = "0.6";
        },3500);
        setTimeout(function(){
            N_Box.style.opacity = "0.4";
        },3600);
        setTimeout(function(){
            N_Box.style.opacity = "0.2";
        },3700);
        setTimeout(function(){
            N_Box.style.opacity = "0";
        },3800);
        setTimeout(function(){
            N_Box.style.opacity = "0";
        },4000);


        setTimeout(function(){
            N_Box.innerHTML = "Strengthening community resilience in the face of climate change and disasters; while promoting a sustainable environment, renewable energy and water solutions, climatesmart agriculture, and livelihood opportunities.";
            N_Box.style.opacity = "1";
        },4500);
        setTimeout(function(){
            N_Box.style.opacity = "0.8";
        },9300);
        setTimeout(function(){
            N_Box.style.opacity = "0.6";
        },9500);
        setTimeout(function(){
            N_Box.style.opacity = "0.4";
        },9600);
        setTimeout(function(){
            N_Box.style.opacity = "0.2";
        },9700);
        setTimeout(function(){
            N_Box.style.opacity = "0";
        },9800);
        setTimeout(function() {
            N_Box.style.opacity = "0";
        },10000);


        setTimeout(function(){
            N_Box.innerHTML = "A national NGO registered with the Afghan Ministry of Economy. It specializes in environmental protection, climate change, disaster risk reduction, and cross-cutting areas such as agriculture, livelihood support, and humanitarian assistance";
            N_Box.style.opacity = "1";
        },10500);
        setTimeout(function(){
            N_Box.style.opacity = "0.8";
        },14300);
        setTimeout(function(){
            N_Box.style.opacity = "0.6";
        },14500);
        setTimeout(function(){
            N_Box.style.opacity = "0.4";
        },14600);
        setTimeout(function(){
            N_Box.style.opacity = "0.2";
        },14700);
        setTimeout(function(){
            N_Box.style.opacity = "0";
        },14800);
        setTimeout(function(){
            N_Box.style.opacity = "0";
        },15000);
    }
    changingBox();
    setInterval(changingBox,15000);
    //Paragraph Ends



})(jQuery);

