<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Page d'accueil : dernières annonces et catégories (accessible aux visiteurs).
     */
    public function index(): Response
    {
        $recent = Product::published()
            ->with(['category', 'images'])
            ->latest()
            ->take(8)
            ->get()
            ->map(fn (Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'slug' => $p->slug,
                'formatted_price' => $p->formatted_price,
                'cover' => $p->cover_image_url,
                'category' => $p->category?->only(['id', 'name', 'slug']),
                'created_at' => $p->created_at?->diffForHumans(),
            ]);

        return Inertia::render('Home', [
            'recentAnnonces' => $recent,
            'categories' => Category::active()->sorted()->withCount('activeProducts')->get()
                ->map(fn (Category $c) => [
                    'id' => $c->id,
                    'name' => $c->name,
                    'slug' => $c->slug,
                    'count' => $c->active_products_count,
                ]),
        ]);
    }
}
