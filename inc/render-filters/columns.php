<?php

/**
 * Columns block render filter for Fancy Squares Core Block Enhancements.
 */

defined('ABSPATH') || exit;

/**
 * Add a role of list and list-item classes to core/columns blocks.
 *
 * @param string $block_content Rendered HTML of the block.
 * @param array  $block         Parsed block data.
 *
 * @return string Modified block HTML.
 */
function fs_core_enhancements_columns_render($block_content, $block)
{
	if (empty($block['attrs']['isList'])) {
		return $block_content;
	}

	$processor = WP_HTML_Processor::create_fragment($block_content);
	if (! $processor->next_tag() || ! $processor->has_class('wp-block-columns')) {
		return $block_content;
	}

	$processor->set_attribute('role', 'list');
	$processor->add_class('wp-block-fancysquares-columns');
	$column_depth = $processor->get_current_depth() + 1;
	while ($processor->next_tag(['class_name' => 'wp-block-column'])) {
		if ($processor->get_current_depth() === $column_depth) {
			$processor->set_attribute('role', 'listitem');
			$processor->add_class('wp-block-fancysquares-column');
		}
	}

	return $processor->get_updated_html();
}
add_filter('render_block_core/columns', 'fs_core_enhancements_columns_render', 10, 2);
