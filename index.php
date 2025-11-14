<?php

/**
 * Plugin Name:       FG Offcanvas
 * Description:       An area that slides from outside of the screen and normally used to display menus on mobile devices is used.
 * Version:           1.13
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            Fabian Genthner
 * Author URI:	      https://fabiangenthner.de
 * Text Domain:       fg-offcanvas
 *
 * @package CreateBlock
 */

if (! defined('ABSPATH')) {
	exit;
}

function fg_offcanvas_init()
{
	register_block_type(__DIR__ . '/build/fg-offcanvas');
}
add_action('init', 'fg_offcanvas_init');
