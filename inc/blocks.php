<?php
/**
 * Block registration for Fancy Squares Core Block Enhancements.
 */

defined( 'ABSPATH' ) || exit;

// Use the native Dimensions panel for image padding, including viewport overrides.
function fs_core_enhancements_image_padding( $args, $name ) {
	if ( 'core/image' === $name ) {
		$args['supports']['spacing']['padding'] = true;
	}
	return $args;
}
add_filter( 'register_block_type_args', 'fs_core_enhancements_image_padding', 10, 2 );

if ( ! defined( 'FS_CORE_ENHANCEMENTS_OPTION_ENABLED_BLOCKS' ) ) {
	define( 'FS_CORE_ENHANCEMENTS_OPTION_ENABLED_BLOCKS', 'fs_core_enhancements_enabled_blocks' );
}

function fs_core_enhancements_get_custom_blocks() {
	$build_dir = dirname( __DIR__ ) . '/build/blocks';

	return [
		'index-block' => [
			'name' => 'fs-blocks/index-block',
			'label' => __( 'Index Block', 'fancy-squares-core-enhancements' ),
			'description' => __(
				'Shows the column index inside core/columns.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/index-block',
		],
		'content-wrapper' => [
			'name' => 'fs-blocks/content-wrapper',
			'label' => __(
				'Content Wrapper',
				'fancy-squares-core-enhancements'
			),
			'description' => __(
				'Adds a wrapper with selectable HTML tag and utility classes.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/content-wrapper',
		],
		'picture-block' => [
			'name' => 'fs-blocks/dynamic-picture-block',
			'label' => __(
				'Dynamic Picture Block',
				'fancy-squares-core-enhancements'
			),
			'description' => __(
				'Outputs a picture element with responsive image sources.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/picture-block',
		],
		'alert' => [
			'name' => 'fs-blocks/alert',
			'label' => __( 'Alert', 'fancy-squares-core-enhancements' ),
			'description' => __(
				'Alert with selectable variant and spacing.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/alert',
		],
		'tabs-interactive' => [
			'name' => 'fs-blocks/tabs-interactive',
			'label' => __(
				'Tabs (Interactive)',
				'fancy-squares-core-enhancements'
			),
			'description' => __(
				'Interactivity API-driven tabs with local state.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/tabs-interactive',
		],
		'advanced-dropdown' => [
			'name' => 'fs-blocks/advanced-dropdown',
			'label' => __(
				'Advanced Dropdown',
				'fancy-squares-core-enhancements'
			),
			'description' => __(
				'List-based dropdown navigation with per-item links and nested content.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/advanced-dropdown',
		],
		'accordion-interactive' => [
			'name' => 'fs-blocks/accordion-interactive',
			'label' => __(
				'Accordion (Interactive)',
				'fancy-squares-core-enhancements'
			),
			'description' => __(
				'Interactivity API-driven accordion with animated panels.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/accordion-interactive',
		],
		'content-showcase' => [
			'name' => 'fs-blocks/content-showcase',
			'label' => __(
				'Content Showcase',
				'fancy-squares-core-enhancements'
			),
			'description' => __(
				'Syncs an interactive source with a showcase gallery.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/content-showcase',
		],
		'carousel' => [
			'name' => 'fs-blocks/carousel',
			'label' => __( 'Carousel', 'fancy-squares-core-enhancements' ),
			'description' => __(
				'Carousel container with optional navigation and autoplay.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/carousel',
		],
		'modal' => [
			'name' => 'fs-blocks/modal',
			'label' => __( 'Modal (Interactive)', 'fancy-squares-core-enhancements' ),
			'description' => __(
				'Modal dialog using WordPress Interactivity API with a fade transition.',
				'fancy-squares-core-enhancements'
			),
			'path' => $build_dir . '/modal',
		],
	];
}

function fs_core_enhancements_get_enabled_blocks() {
	$enabled = get_option( FS_CORE_ENHANCEMENTS_OPTION_ENABLED_BLOCKS, [] );
	if ( ! is_array( $enabled ) ) {
		return [];
	}

	$blocks = fs_core_enhancements_get_custom_blocks();
	$valid = [];

	foreach ( $enabled as $slug ) {
		$slug = sanitize_key( $slug );
		if ( isset( $blocks[ $slug ] ) ) {
			$valid[] = $slug;
		}
	}

	return array_values( array_unique( $valid ) );
}

function fs_core_enhancements_get_child_block_slugs() {
	return [
		'tabs-interactive' => [ 'tab-item-interactive' ],
		'advanced-dropdown' => [ 'advanced-dropdown-item' ],
		'accordion-interactive' => [ 'accordion-item-interactive' ],
		'content-showcase' => [ 'showcase-gallery' ],
		'carousel' => [ 'carousel-slide' ],
	];
}

function fs_core_enhancements_get_child_block_paths( $parent_slug, $parent_path ) {
	$child_block_slugs = fs_core_enhancements_get_child_block_slugs();

	if ( empty( $child_block_slugs[ $parent_slug ] ) ) {
		return [];
	}

	$parent_directory = dirname( $parent_path );
	$child_paths = [];

	foreach ( $child_block_slugs[ $parent_slug ] as $child_slug ) {
		$child_paths[] = $parent_directory . '/' . $child_slug;
	}

	return $child_paths;
}

function fs_core_enhancements_register_blocks() {
	$blocks = fs_core_enhancements_get_custom_blocks();
	$enabled = fs_core_enhancements_get_enabled_blocks();

	foreach ( $enabled as $slug ) {
		if ( empty( $blocks[ $slug ]['path'] ) ) {
			continue;
		}

		$parent_path = $blocks[ $slug ]['path'];
		if ( file_exists( $parent_path . '/block.json' ) ) {
			// The Showcase supplies context while rendering its own descendants.
			$args = 'content-showcase' === $slug ? [ 'skip_inner_blocks' => true ] : [];
			register_block_type( $parent_path, $args );
		}

		foreach (
			fs_core_enhancements_get_child_block_paths( $slug, $parent_path )
			as $child_path
		) {
			if ( file_exists( $child_path . '/block.json' ) ) {
				register_block_type( $child_path );
			}
		}
	}
}
add_action( 'init', 'fs_core_enhancements_register_blocks' );
