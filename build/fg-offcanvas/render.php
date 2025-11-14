<?php
// => $animateIn
extract($attributes);

$animateIn = $animateIn ?? 'right';
?>

<button type="button" class="hamburger">
    <span class="top"></span>
    <span class="middle"></span>
    <span class="bottom"></span>
</button>

<div <?php echo get_block_wrapper_attributes([
            'class' => 'hidden ' . $animateIn
        ]); ?>>
    <?php echo $content; ?>
</div>