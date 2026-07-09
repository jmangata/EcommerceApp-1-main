<?php

namespace App\Models;

use App\Enums\ProductStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Product extends Model
{
    use HasFactory;

    /**
     * Attributs assignables en masse
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'category_id',
        'name',
        'slug',
        'short_description',
        'description',
        'price',
        'sale_price',
        'image',
        'sku',
        'stock_quantity',
        'is_active',
        'is_featured',
        'status',
        'sort_order',
    ];

    /**
     * Casting des attributs
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'sale_price' => 'decimal:2',
            'stock_quantity' => 'integer',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
            'status' => ProductStatus::class,
            'sort_order' => 'integer',
        ];
    }

    // ==========================================
    // EVENTS & OBSERVERS
    // ==========================================

    /**
     * Boot du modèle pour auto-génération
     */
    protected static function boot()
    {
        parent::boot();

        // Génère automatiquement le slug avant la création
        static::creating(function ($product) {
            if (empty($product->slug)) {
                $product->slug = Str::slug($product->name);
            }

            // Génère un SKU automatique si vide
            if (empty($product->sku)) {
                $product->sku = 'PRD-'.strtoupper(Str::random(8));
            }
        });

        // Met à jour le slug si le nom change
        static::updating(function ($product) {
            if ($product->isDirty('name') && empty($product->slug)) {
                $product->slug = Str::slug($product->name);
            }
        });
    }

    // ==========================================
    // RELATIONS ELOQUENT
    // ==========================================

    /**
     * Un produit appartient à une catégorie
     * Relation Many-to-One
     *
     * Usage : $product->category
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Une annonce est publiée par un utilisateur (le vendeur).
     * Relation Many-to-One (PUBLIER)
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Une annonce peut comporter plusieurs images (0 à N), triées par ordre d'affichage.
     * Relation One-to-Many (ILLUSTRER)
     */
    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)->orderBy('ordre_affichage');
    }

    /**
     * Un produit peut être dans plusieurs paniers
     *
     * Usage : $product->cartItems
     */
    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }

    /**
     * Un produit peut être dans plusieurs commandes
     *
     * Usage : $product->orderItems
     */
    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    // ==========================================
    // SCOPES (Filtres réutilisables)
    // ==========================================

    /**
     * Scope pour obtenir uniquement les produits actifs
     *
     * Usage : Product::active()->get()
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope pour obtenir les produits vedettes
     *
     * Usage : Product::featured()->get()
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope pour filtrer par catégorie
     *
     * Usage : Product::inCategory($categoryId)->get()
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  int  $categoryId
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeInCategory($query, $categoryId)
    {
        return $query->where('category_id', $categoryId);
    }

    /**
     * Scope de recherche plein-texte simple (titre + description).
     *
     * Usage : Product::search('vélo')->get()
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeSearch($query, ?string $term)
    {
        if (! $term) {
            return $query;
        }

        return $query->where(function ($q) use ($term) {
            $q->where('name', 'like', "%{$term}%")
                ->orWhere('description', 'like', "%{$term}%")
                ->orWhere('short_description', 'like', "%{$term}%");
        });
    }

    /**
     * Scope des annonces publiées (visibles par les visiteurs).
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopePublished($query)
    {
        return $query->where('is_active', true)
            ->where('status', ProductStatus::ACTIVE->value);
    }

    /**
     * Scope pour trier par prix
     *
     * Usage : Product::sortByPrice('asc')->get()
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $direction
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeSortByPrice($query, $direction = 'asc')
    {
        return $query->orderBy('price', $direction);
    }

    // ==========================================
    // ACCESSORS & HELPER METHODS
    // ==========================================

    /**
     * Obtient le prix effectif (sale_price si existe, sinon price)
     *
     * Usage : {{ $product->effective_price }}
     */
    public function getEffectivePriceAttribute(): float
    {
        return $this->sale_price ?? $this->price;
    }

    /**
     * Vérifie si le produit est en promotion
     *
     * Usage : @if($product->is_on_sale) ... @endif
     */
    public function getIsOnSaleAttribute(): bool
    {
        return $this->sale_price !== null && $this->sale_price < $this->price;
    }

    /**
     * Calcule le pourcentage de réduction
     *
     * Usage : {{ $product->discount_percentage }}%
     */
    public function getDiscountPercentageAttribute(): ?int
    {
        if (! $this->is_on_sale) {
            return null;
        }

        $discount = (($this->price - $this->sale_price) / $this->price) * 100;

        return (int) round($discount);
    }

    /**
     * Obtient l'URL complète de l'image principale
     *
     * Usage : <img src="{{ $product->image_url }}" />
     */
    public function getImageUrlAttribute(): ?string
    {
        if (! $this->image) {
            // Image par défaut si pas d'image
            return asset('images/no-image.png');
        }

        return asset('storage/'.$this->image);
    }

    /**
     * Obtient toutes les URLs des images (principale + additionnelles)
     *
     * Usage : @foreach($product->all_image_urls as $url) ... @endforeach
     */
    public function getAllImageUrlsAttribute(): array
    {
        // Images de la table dédiée (entité IMAGE du MCD)
        if ($this->images->isNotEmpty()) {
            return $this->images->map->full_url->all();
        }

        return [$this->image_url];
    }

    /**
     * URL de l'image de couverture (1re image de l'annonce, sinon image par défaut).
     */
    public function getCoverImageUrlAttribute(): string
    {
        $first = $this->images->first();

        if ($first) {
            return $first->full_url;
        }

        return $this->image_url;
    }

    /**
     * Vérifie si le produit est en stock
     *
     * Usage : @if($product->in_stock) ... @endif
     */
    public function getInStockAttribute(): bool
    {
        return $this->stock_quantity > 0;
    }

    /**
     * Formatte le prix pour l'affichage
     *
     * Usage : {{ $product->formatted_price }}
     */
    public function getFormattedPriceAttribute(): string
    {
        return number_format($this->price, 2, ',', ' ').' €';
    }

    /**
     * Formatte le prix de vente pour l'affichage
     *
     * Usage : {{ $product->formatted_sale_price }}
     */
    public function getFormattedSalePriceAttribute(): ?string
    {
        if (! $this->sale_price) {
            return null;
        }

        return number_format($this->sale_price, 2, ',', ' ').' €';
    }
}
