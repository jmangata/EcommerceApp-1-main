<?php

namespace Database\Factories;

use App\Enums\ProductStatus;
use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = ucfirst($this->faker->words(3, true));

        return [
            'user_id' => User::factory(),
            'category_id' => Category::factory(),
            'name' => $name,
            'slug' => Str::slug($name).'-'.Str::random(5),
            'short_description' => $this->faker->sentence(),
            'description' => $this->faker->paragraphs(3, true),
            'price' => $this->faker->randomFloat(2, 5, 2000),
            'sale_price' => null,
            'image' => null,
            'sku' => 'PRD-'.strtoupper(Str::random(8)),
            'stock_quantity' => 1,
            'is_active' => true,
            'is_featured' => $this->faker->boolean(20),
            'status' => ProductStatus::ACTIVE,
            'sort_order' => 0,
        ];
    }

    /**
     * Annonce en attente de modération.
     */
    public function pending(): static
    {
        return $this->state(fn () => [
            'status' => ProductStatus::PENDING,
            'is_active' => false,
        ]);
    }

    /**
     * Annonce vendue.
     */
    public function sold(): static
    {
        return $this->state(fn () => ['status' => ProductStatus::SOLD]);
    }
}
