<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * La colonne JSON "images" est remplacée par la table dédiée product_images
 * (entité IMAGE du MCD). On la supprime pour éviter le conflit de nom avec la
 * relation images() du modèle Product.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasColumn('products', 'images')) {
            Schema::table('products', function (Blueprint $table) {
                $table->dropColumn('images');
            });
        }
    }

    public function down(): void
    {
        if (! Schema::hasColumn('products', 'images')) {
            Schema::table('products', function (Blueprint $table) {
                $table->json('images')->nullable()->after('image');
            });
        }
    }
};
