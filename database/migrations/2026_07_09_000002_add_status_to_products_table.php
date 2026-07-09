<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Ajoute le statut de l'annonce (cf. propriété "statut" de l'entité ANNONCE du MCD).
     * pending  = en attente de modération
     * active   = en ligne / publiée
     * sold     = vendue
     * rejected = refusée / retirée par un modérateur
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('status', 20)
                ->default('active')
                ->after('is_featured');

            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropIndex(['status']);
            $table->dropColumn('status');
        });
    }
};
