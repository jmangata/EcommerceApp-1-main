<?php

namespace App\Enums;

/**
 * Statut d'une annonce (propriété "statut" de l'entité ANNONCE du MCD).
 */
enum ProductStatus: string
{
    case PENDING = 'pending';   // En attente de modération
    case ACTIVE = 'active';     // En ligne / publiée
    case SOLD = 'sold';         // Vendue
    case REJECTED = 'rejected'; // Refusée / retirée par un modérateur

    /**
     * Libellé lisible en français.
     */
    public function label(): string
    {
        return match ($this) {
            self::PENDING => 'En attente',
            self::ACTIVE => 'En ligne',
            self::SOLD => 'Vendue',
            self::REJECTED => 'Refusée',
        };
    }

    /**
     * Liste "valeur => libellé" pour les formulaires de sélection.
     *
     * @return array<string, string>
     */
    public static function toArray(): array
    {
        $items = [];

        foreach (self::cases() as $case) {
            $items[$case->value] = $case->label();
        }

        return $items;
    }
}
