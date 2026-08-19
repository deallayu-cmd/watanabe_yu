<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>
<body <?php body_class("min-h-screen bg-base text-ink font-sans selection:bg-secondary selection:text-white"); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">

<!-- Navbar -->
<header id="main-header" class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-transparent py-6">
    <div class="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="group flex items-center gap-3 transition-colors duration-500 nav-link text-white">
            <div class="flex flex-col">
                <span id="logo-sub" class="text-[10px] md:text-xs font-medium tracking-widest leading-tight transition-colors duration-500 text-white">一般社団法人</span>
                <span id="logo-main" class="font-bold tracking-widest text-sm md:text-base leading-tight transition-colors duration-500" style="color: #FFFFFF;">コーディアス・コーポレーティブ</span>
            </div>
        </a>
        
        <!-- Desktop Nav -->
        <nav class="hidden lg:flex gap-4 xl:gap-8 items-center">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>#top" class="nav-link text-sm font-medium tracking-widest hover:text-secondary transition-colors text-white/90">TOP</a>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>#services" class="nav-link text-sm font-medium tracking-widest hover:text-secondary transition-colors text-white/90">事業案内</a>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>#membership" class="nav-link text-sm font-medium tracking-widest hover:text-secondary transition-colors text-white/90">会員制度</a>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>#company" class="nav-link text-sm font-medium tracking-widest hover:text-secondary transition-colors text-white/90">法人案内</a>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>#contact" class="nav-link text-sm font-medium tracking-widest hover:text-secondary transition-colors text-white/90">お問い合わせ/お申込み</a>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button id="mobile-menu-btn" class="lg:hidden z-50 transition-colors duration-500">
            <svg id="mobile-menu-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
            </svg>
        </button>
    </div>
</header>

<!-- Mobile Menu -->
<div id="mobile-menu" class="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center gap-8 transition-opacity duration-300" style="opacity: 0; pointer-events: none;">
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>#top" class="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">TOP</a>
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>#services" class="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">事業案内</a>
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>#membership" class="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">会員制度</a>
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>#company" class="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">法人案内</a>
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>#contact" class="text-2xl font-light tracking-widest text-primary hover:text-secondary transition-colors">お問い合わせ/お申込み</a>
</div>
