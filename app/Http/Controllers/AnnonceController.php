<?php

namespace App\Http\Controllers;

use App\Enums\ProductStatus;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AnnonceController extends Controller
{
    /**
     * Liste publique des annonces (accessible aux visiteurs) avec recherche et filtre par catégorie.
     */
    public function index(Request $request): Response
    {
        $query = Product::query()
            ->published()
            ->with(['category', 'images', 'user:id,name'])
            ->search($request->string('q')->toString());

        if ($request->filled('category')) {
            $category = Category::where('slug', $request->category)->first();
            if ($category) {
                $query->where('category_id', $category->id);
            }
        }

        match ($request->get('sort')) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            default => $query->latest(),
        };

        $annonces = $query->paginate(12)->withQueryString()
            ->through(fn (Product $p) => $this->toCard($p));

        return Inertia::render('Annonces/Index', [
            'annonces' => $annonces,
            'categories' => Category::active()->sorted()->get(['id', 'name', 'slug']),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'category' => $request->get('category'),
                'sort' => $request->get('sort', 'newest'),
            ],
        ]);
    }

    /**
     * Détail d'une annonce (accessible aux visiteurs).
     */
    public function show(Product $product): Response
    {
        abort_unless(
            $product->status === ProductStatus::ACTIVE && $product->is_active,
            404
        );

        $product->load(['category', 'images', 'user:id,name,created_at']);

        $related = Product::published()
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->with('images')
            ->take(4)
            ->get()
            ->map(fn (Product $p) => $this->toCard($p));

        return Inertia::render('Annonces/Show', [
            'annonce' => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'description' => $product->description,
                'price' => $product->price,
                'formatted_price' => $product->formatted_price,
                'status' => $product->status->value,
                'category' => $product->category?->only(['id', 'name', 'slug']),
                'images' => $product->images->map->full_url->all(),
                'created_at' => $product->created_at?->toDateString(),
                'seller' => [
                    'name' => $product->user?->name ?? 'Vendeur',
                    'member_since' => $product->user?->created_at?->translatedFormat('F Y'),
                ],
            ],
            'related' => $related,
        ]);
    }

    /**
     * Formulaire de dépôt d'annonce (réservé aux utilisateurs connectés).
     */
    public function create(): Response
    {
        return Inertia::render('Annonces/Create', [
            'categories' => Category::active()->sorted()->get(['id', 'name', 'slug']),
        ]);
    }

    /**
     * Enregistre une nouvelle annonce pour l'utilisateur connecté.
     */
    public function store(Request $request): RedirectResponse
    {
        $data = $this->validateAnnonce($request);

        $product = $request->user()->products()->create([
            'category_id' => $data['category_id'],
            'name' => $data['name'],
            'short_description' => $data['short_description'] ?? null,
            'description' => $data['description'],
            'price' => $data['price'],
            'stock_quantity' => 1,
            'is_active' => true,
            'status' => ProductStatus::ACTIVE,
        ]);

        $this->storeImages($request, $product);

        return redirect()
            ->route('annonces.show', $product->slug)
            ->with('success', 'Votre annonce a été publiée.');
    }

    /**
     * Formulaire d'édition (réservé au propriétaire ou à un admin).
     */
    public function edit(Product $product): Response
    {
        $this->authorize('update', $product);

        $product->load('images');

        return Inertia::render('Annonces/Edit', [
            'annonce' => [
                'id' => $product->id,
                'slug' => $product->slug,
                'category_id' => $product->category_id,
                'name' => $product->name,
                'short_description' => $product->short_description,
                'description' => $product->description,
                'price' => $product->price,
                'status' => $product->status->value,
                'images' => $product->images->map(fn ($img) => [
                    'id' => $img->id,
                    'url' => $img->full_url,
                ])->all(),
            ],
            'categories' => Category::active()->sorted()->get(['id', 'name', 'slug']),
            'statuses' => ProductStatus::toArray(),
        ]);
    }

    /**
     * Met à jour une annonce existante.
     */
    public function update(Request $request, Product $product): RedirectResponse
    {
        $this->authorize('update', $product);

        $data = $this->validateAnnonce($request, true);

        $product->update([
            'category_id' => $data['category_id'],
            'name' => $data['name'],
            'short_description' => $data['short_description'] ?? null,
            'description' => $data['description'],
            'price' => $data['price'],
            'status' => $data['status'] ?? $product->status->value,
        ]);

        // Suppression des images retirées par l'utilisateur
        if ($request->filled('deleted_images')) {
            $product->images()
                ->whereIn('id', $request->input('deleted_images'))
                ->get()
                ->each(function ($image) {
                    Storage::disk('public')->delete($image->url);
                    $image->delete();
                });
        }

        $this->storeImages($request, $product);

        return redirect()
            ->route('annonces.show', $product->slug)
            ->with('success', 'Votre annonce a été mise à jour.');
    }

    /**
     * Supprime une annonce.
     */
    public function destroy(Product $product): RedirectResponse
    {
        $this->authorize('delete', $product);

        foreach ($product->images as $image) {
            Storage::disk('public')->delete($image->url);
        }

        $product->delete();

        return redirect()
            ->route('mes-annonces.index')
            ->with('success', 'Annonce supprimée.');
    }

    /**
     * "Mes annonces" : liste des annonces de l'utilisateur connecté.
     */
    public function mine(Request $request): Response
    {
        $annonces = $request->user()->products()
            ->with('images')
            ->latest()
            ->get()
            ->map(function (Product $p) {
                $card = $this->toCard($p);
                $card['status'] = $p->status->value;
                $card['status_label'] = $p->status->label();

                return $card;
            });

        return Inertia::render('Annonces/Mine', [
            'annonces' => $annonces,
        ]);
    }

    /**
     * Validation partagée entre store() et update().
     *
     * @return array<string, mixed>
     */
    protected function validateAnnonce(Request $request, bool $isUpdate = false): array
    {
        $rules = [
            'category_id' => ['required', Rule::exists('categories', 'id')],
            'name' => ['required', 'string', 'max:255'],
            'short_description' => ['nullable', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'images' => ['nullable', 'array', 'max:8'],
            'images.*' => ['image', 'mimes:jpeg,jpg,png,webp', 'max:4096'],
        ];

        if ($isUpdate) {
            $rules['status'] = ['nullable', Rule::in(array_keys(ProductStatus::toArray()))];
            $rules['deleted_images'] = ['nullable', 'array'];
            $rules['deleted_images.*'] = ['integer'];
        }

        return $request->validate($rules);
    }

    /**
     * Stocke les images uploadées et crée les enregistrements ProductImage.
     */
    protected function storeImages(Request $request, Product $product): void
    {
        if (! $request->hasFile('images')) {
            return;
        }

        $order = (int) $product->images()->max('ordre_affichage');

        foreach ($request->file('images') as $file) {
            $path = $file->store('annonces', 'public');

            $product->images()->create([
                'url' => $path,
                'ordre_affichage' => ++$order,
            ]);
        }
    }

    /**
     * Représentation "carte" d'une annonce pour les listes.
     *
     * @return array<string, mixed>
     */
    protected function toCard(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'price' => $product->price,
            'formatted_price' => $product->formatted_price,
            'cover' => $product->cover_image_url,
            'category' => $product->category?->only(['id', 'name', 'slug']),
            'created_at' => $product->created_at?->diffForHumans(),
        ];
    }
}
