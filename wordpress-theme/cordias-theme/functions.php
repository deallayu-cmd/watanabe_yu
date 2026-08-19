<?php
/**
 * Cordias Cooperative Theme functions and definitions
 */

if ( ! function_exists( 'cordias_setup' ) ) :
	function cordias_setup() {
		// Add default posts and comments RSS feed links to head.
		add_theme_support( 'automatic-feed-links' );

		// Let WordPress manage the document title.
		add_theme_support( 'title-tag' );

		// Enable support for Post Thumbnails on posts and pages.
		add_theme_support( 'post-thumbnails' );

		// This theme uses wp_nav_menu() in one location.
		register_nav_menus(
			array(
				'menu-1' => esc_html__( 'Primary', 'cordias' ),
			)
		);

		// Switch default core markup for search form, comment form, and comments to output valid HTML5.
		add_theme_support(
			'html5',
			array(
				'search-form',
				'comment-form',
				'comment-list',
				'gallery',
				'caption',
				'style',
				'script',
			)
		);
	}
endif;
add_action( 'after_setup_theme', 'cordias_setup' );

/**
 * Enqueue scripts and styles.
 */
function cordias_scripts() {
	// Enqueue main stylesheet
	wp_enqueue_style( 'cordias-style', get_stylesheet_uri(), array(), wp_get_theme()->get( 'Version' ) );

	// Enqueue Tailwind CSS via CDN for easy migration
	wp_enqueue_script( 'tailwindcss', 'https://cdn.tailwindcss.com', array(), null, false );

    // Add Tailwind Config
    wp_add_inline_script( 'tailwindcss', '
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: "#1A3622",
                        secondary: "#D4AF37",
                        base: "#F8F9F5",
                        ink: "#1A1A1A"
                    },
                    fontFamily: {
                        sans: ["ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"]
                    }
                }
            }
        }
    ', 'before' );

    // Enqueue AOS for animations (Replacing Framer Motion)
    wp_enqueue_style( 'aos-css', 'https://unpkg.com/aos@2.3.1/dist/aos.css', array(), '2.3.1' );
    wp_enqueue_script( 'aos-js', 'https://unpkg.com/aos@2.3.1/dist/aos.js', array(), '2.3.1', true );
    
    // Initialize AOS and Navigation script
    wp_add_inline_script( 'aos-js', '
        document.addEventListener("DOMContentLoaded", function() {
            AOS.init({
                once: true,
                duration: 800,
                easing: "ease-out-cubic",
                offset: 50
            });
            
            // Header scroll effect
            const header = document.getElementById("main-header");
            const navLinks = document.querySelectorAll(".nav-link");
            const logoSub = document.getElementById("logo-sub");
            const logoMain = document.getElementById("logo-main");
            const menuBtnIcon = document.getElementById("mobile-menu-icon");
            
            window.addEventListener("scroll", () => {
                if (window.scrollY > 50) {
                    header.classList.add("bg-white/95", "backdrop-blur-md", "shadow-sm", "py-4");
                    header.classList.remove("bg-transparent", "py-6");
                    
                    navLinks.forEach(link => {
                        link.classList.add("text-primary");
                        link.classList.remove("text-white/90", "text-white");
                    });
                    
                    logoSub.classList.add("text-primary");
                    logoSub.classList.remove("text-white");
                    logoMain.style.color = "#1A3622";
                    
                    if (menuBtnIcon) {
                        menuBtnIcon.setAttribute("stroke", "#1A3622");
                    }
                } else {
                    header.classList.add("bg-transparent", "py-6");
                    header.classList.remove("bg-white/95", "backdrop-blur-md", "shadow-sm", "py-4");
                    
                    navLinks.forEach(link => {
                        link.classList.remove("text-primary");
                        link.classList.add("text-white/90");
                    });
                    
                    logoSub.classList.remove("text-primary");
                    logoSub.classList.add("text-white");
                    logoMain.style.color = "#FFFFFF";
                    
                    if (menuBtnIcon) {
                        menuBtnIcon.setAttribute("stroke", "#FFFFFF");
                    }
                }
            });

            // Mobile menu toggle
            const mobileMenuBtn = document.getElementById("mobile-menu-btn");
            const mobileMenu = document.getElementById("mobile-menu");
            if(mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.addEventListener("click", () => {
                    if (mobileMenu.style.opacity === "1") {
                        mobileMenu.style.opacity = "0";
                        mobileMenu.style.pointerEvents = "none";
                    } else {
                        mobileMenu.style.opacity = "1";
                        mobileMenu.style.pointerEvents = "auto";
                    }
                });
            }
            
            // Mobile menu links hide menu
            const mobileLinks = mobileMenu.querySelectorAll("a");
            mobileLinks.forEach(link => {
                link.addEventListener("click", () => {
                    mobileMenu.style.opacity = "0";
                    mobileMenu.style.pointerEvents = "none";
                });
            });

            // Sponsor Modal toggle
            const sponsorBtn = document.getElementById("sponsor-btn");
            const sponsorModal = document.getElementById("sponsor-modal");
            const sponsorCloseBtns = document.querySelectorAll(".sponsor-close");
            
            if(sponsorBtn && sponsorModal) {
                sponsorBtn.addEventListener("click", () => {
                    sponsorModal.classList.remove("hidden");
                    sponsorModal.classList.add("flex");
                });
            }
            
            sponsorCloseBtns.forEach(btn => {
                btn.addEventListener("click", () => {
                    sponsorModal.classList.add("hidden");
                    sponsorModal.classList.remove("flex");
                });
            });
        });
    ' );
}
add_action( 'wp_enqueue_scripts', 'cordias_scripts' );

// Add SVG support to Media Library
function cordias_mime_types($mimes) {
    $mimes['svg'] = 'image/svg+xml';
    return $mimes;
}
add_filter('upload_mimes', 'cordias_mime_types');
