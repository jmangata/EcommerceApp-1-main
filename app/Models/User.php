<?php

namespace App\Models;

use App\Enums\UserRole;
use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable implements FilamentUser
{
    use HasFactory, Notifiable;

    /**
     * Attributs assignables en masse
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'phone',
        'address',
        'city',
        'postal_code',
    ];

    /**
     * Attributs à cacher lors de la sérialisation
     * (pour les réponses JSON, etc.)
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Casting des attributs
     * Le champ 'role' sera automatiquement casté en UserRole enum
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'role' => UserRole::class,  // Cast automatique en Enum
        ];
    }

    // ==========================================
    // MÉTHODES HELPER POUR LES RÔLES
    // ==========================================

    /**
     * Vérifie si l'utilisateur est un administrateur
     *
     * Usage : if ($user->isAdmin()) { ... }
     */
    public function isAdmin(): bool
    {
        return $this->role === UserRole::ADMIN;
    }

    /**
     * Vérifie si l'utilisateur est un client
     *
     * Usage : if ($user->isCustomer()) { ... }
     */
    public function isCustomer(): bool
    {
        return $this->role === UserRole::CUSTOMER;
    }

    public function canAccessPanel(Panel $panel): bool
    {
        return $this->isAdmin();
    }

    /**
     * Obtient le label du rôle en français
     *
     * Usage : {{ $user->getRoleLabel() }}
     */
    public function getRoleLabel(): string
    {
        return $this->role->label();
    }

    // ==========================================
    // RELATIONS ELOQUENT
    // ==========================================

    /**
     * Un utilisateur peut avoir un panier actif
     * Relation One-to-One
     *
     * Usage : $user->cart
     */
    public function cart(): HasOne
    {
        return $this->hasOne(Cart::class);
    }

    public function getOrCreateCart()
    {
        return $this->cart()->firstOrCreate([]);
    }

    /**
     * Un utilisateur peut avoir plusieurs commandes
     * Relation One-to-Many
     *
     * Usage : $user->orders
     */
    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    /**
     * Un utilisateur peut publier plusieurs annonces.
     * Relation One-to-Many (PUBLIER)
     *
     * Usage : $user->products
     */
    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    /**
     * Obtient l'adresse complète formatée
     * Pratique pour affichage
     *
     * Usage : {{ $user->getFullAddress() }}
     */
    public function getFullAddress(): ?string
    {
        if (! $this->address) {
            return null;
        }

        $parts = array_filter([
            $this->address,
            $this->postal_code,
            $this->city,
        ]);

        return implode(', ', $parts);
    }
    /**
 * Récupère ou crée le panier de l'utilisateur
 */
}
