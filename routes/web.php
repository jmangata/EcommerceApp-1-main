<?php

use App\Http\Controllers\AnnonceController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

// Page d'accueil (accessible aux visiteurs)
Route::get('/', [HomeController::class, 'index'])->name('home');

// Consultation des annonces (accessible aux visiteurs)
Route::get('/annonces', [AnnonceController::class, 'index'])->name('annonces.index');

// Dépôt / gestion d'annonces (réservé aux utilisateurs connectés)
Route::middleware('auth')->group(function () {
    Route::get('/annonces/deposer', [AnnonceController::class, 'create'])->name('annonces.create');
    Route::post('/annonces', [AnnonceController::class, 'store'])->name('annonces.store');
    Route::get('/mes-annonces', [AnnonceController::class, 'mine'])->name('mes-annonces.index');
    Route::get('/annonces/{product:slug}/modifier', [AnnonceController::class, 'edit'])->name('annonces.edit');
    Route::put('/annonces/{product:slug}', [AnnonceController::class, 'update'])->name('annonces.update');
    Route::delete('/annonces/{product:slug}', [AnnonceController::class, 'destroy'])->name('annonces.destroy');
});

// Détail d'une annonce (accessible aux visiteurs) - déclaré après les routes fixes
Route::get('/annonces/{product:slug}', [AnnonceController::class, 'show'])->name('annonces.show');

// Panier (réservé aux utilisateurs connectés)
Route::middleware(['auth'])->group(function () {
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart/add/{product}', [CartController::class, 'add'])->name('cart.add');
    Route::patch('/cart/update/{cartItem}', [CartController::class, 'update'])->name('cart.update');
    Route::delete('/cart/remove/{cartItem}', [CartController::class, 'remove'])->name('cart.remove');
    Route::delete('/cart/clear', [CartController::class, 'clear'])->name('cart.clear');
});

// Paiement (réservé aux utilisateurs connectés)
Route::middleware(['auth'])->group(function () {
    Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.index');
    Route::post('/checkout', [CheckoutController::class, 'process'])->name('checkout.process');
    Route::get('/checkout/success', [CheckoutController::class, 'success'])->name('checkout.success');
    Route::get('/checkout/cancel', [CheckoutController::class, 'cancel'])->name('checkout.cancel');
});

// Profil utilisateur (réservé aux utilisateurs connectés)
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
