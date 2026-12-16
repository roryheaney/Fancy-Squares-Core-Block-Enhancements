<?php

/**
 * Render callback for the Showcase Gallery block.
 *
 * @param array  $attributes Block attributes.
 * @param string $content    Block inner content (unused).
 * @param WP_Block $block    Block instance with the parent Showcase context.
 */

defined('ABSPATH') || exit;

// Standalone gallery renders have no parent and display the existing placeholder.
$accordion_data = $block->context['fs-blocks/content-showcase/accordionData'] ?? null;
$items_data = $accordion_data['itemsData'] ?? [];
$active_item_id = $accordion_data['activeItemId'] ?? '';

$transition_type = isset($attributes['transitionType'])
	? sanitize_key($attributes['transitionType'])
	: 'fade';
$transition_duration = isset($attributes['transitionDuration'])
	? (int) $attributes['transitionDuration']
	: 300;
$classes = fs_core_enhancements_get_sanitized_classes(
	['fs-showcase-gallery'],
	$attributes
);

$items_list = [];
foreach ($items_data as $item_id => $media_data) {
	if (empty($media_data['hasMedia'])) {
		continue;
	}
	$media_id = isset($media_data['id']) ? (int) $media_data['id'] : 0;
	if (! $media_id) {
		continue;
	}

	$media_type = wp_attachment_is('video', $media_id) ? 'video' : 'image';
	$media_url = 'video' === $media_type
		? wp_get_attachment_url($media_id)
		: wp_get_attachment_image_url($media_id, 'large');
	$media_alt = 'image' === $media_type
		? get_post_meta($media_id, '_wp_attachment_image_alt', true)
		: '';
	$media_srcset = 'image' === $media_type
		? wp_get_attachment_image_srcset($media_id, 'large')
		: '';

	$items_list[] = [
		'itemId' => sanitize_html_class($item_id),
		'url' => $media_url ? $media_url : '',
		'type' => $media_type,
		'alt' => $media_alt,
		'srcset' => $media_srcset ? $media_srcset : '',
	];
}

$wrapper_attributes = get_block_wrapper_attributes(
	[
		'class' => implode(' ', $classes),
		'data-transition' => $transition_type,
		'data-transition-duration' => $transition_duration,
		'style' => sprintf(
			'--fs-showcase-transition: %dms;',
			max(100, $transition_duration)
		),
		'aria-live' => 'polite',
	]
);
?>
<div
	<?php echo $wrapper_attributes; ?>
	<?php if (null !== $accordion_data) : ?>
		data-wp-interactive="fancySquaresContentShowcase"
		data-wp-class--has-no-media="!state.hasActiveMedia"
	<?php endif; ?>
>
	<?php if (empty($items_list)) : ?>
		<div class="showcase-gallery__placeholder">
			<p><?php esc_html_e('No media available for this showcase.', 'fancy-squares-core-enhancements'); ?></p>
		</div>
	<?php else : ?>
		<?php foreach ($items_list as $media) : ?>
			<?php $is_initial_active = $media['itemId'] === $active_item_id; ?>
			<div
				class="showcase-gallery__media-wrapper<?php echo $is_initial_active ? ' is-active' : ''; ?>"
				<?php
				echo wp_interactivity_data_wp_context(
					[
						'itemId' => $media['itemId'],
					]
				);
				?>
				data-wp-class--is-active="state.isActiveMedia">
				<?php if ('video' === $media['type']) : ?>
					<video
						class="showcase-gallery__video"
						data-fs-lazy-video="true"
						data-src="<?php echo esc_url($media['url']); ?>"
						autoplay
						muted
						loop
						playsinline
						controlsList="nodownload"
						disablePictureInPicture
						oncontextmenu="return false;"></video>
				<?php else : ?>
					<img
						class="showcase-gallery__image"
						src="<?php echo esc_url($media['url']); ?>"
						alt="<?php echo esc_attr($media['alt']); ?>"
						srcset="<?php echo esc_attr($media['srcset']); ?>"
						loading="lazy"
						decoding="async" />
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	<?php endif; ?>
</div>
