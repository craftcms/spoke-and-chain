<?php

namespace modules\assets;

use craft\web\AssetBundle;
use craft\web\assets\cp\CpAsset;

/**
 * Makes the reviews’ Stars field look like a star rating in the control panel.
 *
 * Stars is Craft’s built-in Button Group field, with a star icon on each option.
 * This stylesheet only restyles it, highlighting every star up to the selected one.
 * It’s optional: without it, the field shows as a regular button group, and content,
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
