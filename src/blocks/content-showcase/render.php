<?php
/**
 * Render callback for the Content Showcase block.
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Empty until the gallery context is available.
 * @param WP_Block $block      Block instance.
 */

defined( 'ABSPATH' ) || exit;

$block_id_source = isset( $attributes['blockId'] ) ? $attributes['blockId'] : '';
$block_id = '' !== $block_id_source
	? sanitize_html_class( $block_id_source )
	: wp_unique_id( 'showcase-' );

$layout_type = isset( $attributes['layoutType'] )
	? sanitize_key( $attributes['layoutType'] )
	: 'two-column';
$hide_gallery = ! empty( $attributes['hideGalleryOnMobile'] );
$source_event_name = isset( $attributes['sourceEventName'] )
	? sanitize_text_field( $attributes['sourceEventName'] )
	: 'shown.fs.accordion';

$classes = [ 'fs-content-showcase', 'd-block' ];
if ( $layout_type ) {
	$classes[] = 'fs-content-showcase--layout-' . $layout_type;
}
if ( $hide_gallery ) {
	$classes[] = 'fs-content-showcase--hide-gallery-mobile';
}
$classes = fs_core_enhancements_get_sanitized_classes( $classes, $attributes );

$accordion_data = fs_showcase_collect_accordion_data( $block->parsed_block ) ?? [
	'activeItemId' => '',
	'itemsData' => [],
];
$initial_context = [
	'blockId' => $block_id,
	'activeItemId' => $accordion_data['activeItemId'],
	'itemsData' => $accordion_data['itemsData'],
	'sourceEventName' => $source_event_name,
];

wp_interactivity_state( 'fancySquaresContentShowcase', [
	'isActiveMedia' => static function () {
		$context = wp_interactivity_get_context();
		return $context['activeItemId'] === $context['itemId'];
	},
	'hasActiveMedia' => static function () {
		$context = wp_interactivity_get_context();
		return ! empty( $context['itemsData'][ $context['activeItemId'] ]['hasMedia'] );
	},
] );

// Post Template recreates its descendants, so provide gallery context throughout this render.
$provide_gallery_context = static function ( $context, $parsed_block ) use ( $accordion_data ) {
	if ( 'fs-blocks/showcase-gallery' === $parsed_block['blockName'] ) {
		$context['fs-blocks/content-showcase/accordionData'] = $accordion_data;
	}
	return $context;
};
add_filter( 'render_block_context', $provide_gallery_context, 10, 2 );
try {
	// Preserve inherited child context without applying Showcase layout to the first child.
	$inner = clone $block;
	$inner->name = 'core/null';
	$inner->parsed_block['blockName'] = 'core/null';
	$content = $inner->render( [ 'dynamic' => false ] );
} finally {
	remove_filter( 'render_block_context', $provide_gallery_context );
}

$wrapper_attributes = get_block_wrapper_attributes(
	[
		'class' => implode( ' ', $classes ),
	]
);
?>
<div
	<?php echo $wrapper_attributes; ?>
	data-wp-interactive="fancySquaresContentShowcase"
	<?php echo wp_interactivity_data_wp_context( $initial_context ); ?>
	data-wp-init="callbacks.initShowcase"
>
	<?php echo $content; ?>
</div>
