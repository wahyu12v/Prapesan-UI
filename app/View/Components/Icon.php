<?php

namespace App\View\Components;

use Illuminate\Contracts\View\View;
use Illuminate\Support\Facades\File;
use Illuminate\View\Component;

class Icon extends Component
{
    /** Isi SVG ikon Lucide (lisensi ISC) dari resources/icons.json. */
    public string $paths;

    public string $classes;

    public function __construct(string $name, string $size = '')
    {
        $this->paths = self::all()[$name];
        $this->classes = trim('ic '.($size ? "ic-{$size}" : ''));
    }

    public function render(): View
    {
        return view('components.icon');
    }

    /**
     * @return array<string, string>
     */
    private static function all(): array
    {
        static $icons = null;

        return $icons ??= File::json(resource_path('icons.json'));
    }
}
