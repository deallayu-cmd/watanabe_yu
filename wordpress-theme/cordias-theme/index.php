<?php
/**
 * The main template file
 */

get_header();
?>

<main id="primary" class="site-main py-32 px-6 max-w-7xl mx-auto">
    <?php
    if ( have_posts() ) :
        while ( have_posts() ) :
            the_post();
            ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class('mb-12'); ?>>
                <header class="entry-header mb-6">
                    <?php the_title( '<h1 class="entry-title text-3xl font-bold text-primary">', '</h1>' ); ?>
                </header>

                <div class="entry-content text-ink/80 leading-loose">
                    <?php
                    the_content();
                    ?>
                </div>
            </article>
            <?php
        endwhile;
    else :
        ?>
        <p>コンテンツが見つかりませんでした。</p>
        <?php
    endif;
    ?>
</main>

<?php
get_footer();
