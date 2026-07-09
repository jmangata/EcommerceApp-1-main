<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Table IMAGE du MLD : IMAGE (id_image, url, ordre_affichage, #id_annonce)
     * ANNONCE (1,1) —— ILLUSTRER —— (1,N) IMAGE
     */
    public function up(): void
    {
        Schema::create('product_images', function (Blueprint $table) {
            $table->id();

            $table->foreignId('product_id')
                ->constrained()
                ->cascadeOnDelete(); // Suppression de l'annonce => suppression de ses images

            $table->string('url');
            $table->unsignedInteger('ordre_affichage')->default(0);
            $table->timestamps();

            $table->index(['product_id', 'ordre_affichage']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_images');
    }
};
