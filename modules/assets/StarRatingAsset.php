<?php

namespace modules\assets;

use craft\web\AssetBundle;
use craft\web\assets\cp\CpAsset;

/**
 * Makes the reviews’ Stars field look like a star rating in the control panel.
 *
 * Stars is Craft’s built-in Radio Buttons field, with a star icon on each option.
 * This stylesheet only restyles it: the options sit in a row, show just their icons,
 * and every star up to the selected one is highlighted. The radio inputs and their
 * labels are unchanged, so it works the same with a keyboard or screen reader.
 * It’s optional: without it, the field shows as regular radio buttons, and content,
 * templates and validation work exactly the same.
 */
class StarRatingAsset extends AssetBundle
{
    public $sourcePath = __DIR__ . '/star-rating';

    public $depends = [
        CpAsset::class,
    ];

    public $css = [
        'star-rating.css',
    ];
}
