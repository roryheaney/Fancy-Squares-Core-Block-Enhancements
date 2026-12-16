<?php
/**
 * Share each Showcase's accordion data with its gallery through block context.
 */

defined( 'ABSPATH' ) || exit;

if ( ! function_exists( 'fs_showcase_collect_accordion_data' ) ) {
	function fs_showcase_collect_accordion_data( array $block ) {
		$block_name = isset( $block['blockName'] ) ? $block['blockName'] : '';
		if ( 'fs-blocks/accordion-interactive' === $block_name ) {
			$items_data = [];
			$first_media_item_id = '';
			$inner_blocks = isset( $block['innerBlocks'] ) && is_array( $block['innerBlocks'] )
				? $block['innerBlocks']
				: [];

			foreach ( $inner_blocks as $accordion_item ) {
				if ( empty( $accordion_item['blockName'] ) || 'fs-blocks/accordion-item-interactive' !== $accordion_item['blockName'] ) {
					continue;
				}
				$item_attrs = isset( $accordion_item['attrs'] ) && is_array( $accordion_item['attrs'] )
					? $accordion_item['attrs']
					: [];
				$item_id = isset( $item_attrs['itemId'] )
					? sanitize_html_class( $item_attrs['itemId'] )
					: '';
				if ( '' === $item_id ) {
					continue;
				}
				$media_id = ! empty( $item_attrs['showcaseMediaId'] )
					? (int) $item_attrs['showcaseMediaId']
					: 0;

				if ( $media_id ) {
					$items_data[ $item_id ] = [
						'id' => $media_id,
						'hasMedia' => true,
					];
					if ( '' === $first_media_item_id ) {
						$first_media_item_id = $item_id;
					}
				} else {
					$items_data[ $item_id ] = [
						'hasMedia' => false,
					];
				}
			}

			return [
				'itemsData' => $items_data,
				'activeItemId' => $first_media_item_id,
			];
		}

		$inner_blocks = isset( $block['innerBlocks'] ) && is_array( $block['innerBlocks'] )
			? $block['innerBlocks']
			: [];
		foreach ( $inner_blocks as $inner_block ) {
			if ( 'fs-blocks/content-showcase' === $inner_block['blockName'] ) {
				continue;
			}
			$result = fs_showcase_collect_accordion_data( $inner_block );
			if ( null !== $result ) {
				return $result;
			}
		}

		return null;
	}
}
