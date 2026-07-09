<?php

namespace Database\Seeders;

use App\Enums\ProductStatus;
use App\Enums\UserRole;
use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Compte administrateur (accès au panel Filament /admin + modération)
        $admin = User::updateOrCreate(
            ['email' => 'admin@leboncoin.test'],
            [
                'name' => 'Administrateur',
                'password' => Hash::make('password'),
                'role' => UserRole::ADMIN,
                'email_verified_at' => now(),
            ]
        );

        // Compte utilisateur lambda (dépose / gère ses annonces)
        $user = User::updateOrCreate(
            ['email' => 'user@leboncoin.test'],
            [
                'name' => 'Marie Dupont',
                'password' => Hash::make('password'),
                'role' => UserRole::CUSTOMER,
                'email_verified_at' => now(),
            ]
        );

        // Catégories (liste plate, cf. règles de gestion du dossier)
        $categories = collect([
            'Véhicules',
            'Immobilier',
            'Multimédia',
            'Maison & Jardin',
            'Mode',
            'Loisirs',
        ])->map(fn (string $name, int $i) => Category::updateOrCreate(
            ['slug' => Str::slug($name)],
            ['name' => $name, 'is_active' => true, 'sort_order' => $i]
        ));

        if (Product::count() > 0) {
            return;
        }

        // Annonces d'exemple réparties entre les deux comptes, avec images
        $owners = [$user, $admin];

        $samples = [
            ['VTT Rockrider taille M', 'Multimédia', 250],
            ['iPhone 13 128 Go', 'Multimédia', 480],
            ['Canapé 3 places gris', 'Maison & Jardin', 180],
            ['Renault Clio IV 2018', 'Véhicules', 8900],
            ['Studio meublé 25m²', 'Immobilier', 550],
            ['Veste en cuir', 'Mode', 60],
            ['Guitare acoustique', 'Loisirs', 120],
            ['Table à manger en chêne', 'Maison & Jardin', 220],
        ];

        foreach ($samples as $index => [$title, $categoryName, $price]) {
            $category = $categories->firstWhere('name', $categoryName) ?? $categories->first();
            $owner = $owners[$index % count($owners)];

            $product = Product::create([
                'user_id' => $owner->id,
                'category_id' => $category->id,
                'name' => $title,
                'short_description' => 'Bon état, à venir chercher sur place.',
                'description' => "«{$title}» en très bon état. N'hésitez pas à me contacter pour plus d'informations ou pour convenir d'un rendez-vous.",
                'price' => $price,
                'stock_quantity' => 1,
                'is_active' => true,
                'status' => ProductStatus::ACTIVE,
            ]);

            foreach (range(0, rand(1, 2)) as $ordre) {
                $product->images()->create([
                    'url' => "https://picsum.photos/seed/annonce{$index}{$ordre}/800/600",
                    'ordre_affichage' => $ordre,
                ]);
            }
        }
    }
}
