<?php

/**
 * Plugin Name: Fancy Squares - Core Block Enhancements
 * Description: Adds responsive controls and theme-defined utilities to core blocks, plus interactive blocks such as accordions, tabs and modals.
 * Version: 2.0.0
 * Requires at least: 7.2
 * Tested up to: 7.2
 * Requires PHP: 7.4
 * Author: Rory Heaney
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: fancy-squares-core-enhancements
 * Domain Path: /languages
 */

defined('ABSPATH') || exit;

/**
 * Load plugin translations.
 */
function fs_core_enhancements_load_textdomain()
{
	load_plugin_textdomain(
		'fancy-squares-core-enhancements',
		false,
		dirname(plugin_basename(__FILE__)) . '/languages'
	);
}
add_action('init', 'fs_core_enhancements_load_textdomain');

require_once plugin_dir_path(__FILE__) . 'inc/blocks.php';
require_once plugin_dir_path(__FILE__) . 'inc/render-helpers.php';
require_once plugin_dir_path(__FILE__) . 'inc/assets.php';
require_once plugin_dir_path(__FILE__) . 'inc/admin.php';
require_once plugin_dir_path(__FILE__) . 'inc/render-filters.php';
