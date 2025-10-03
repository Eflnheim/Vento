<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StockInController;
use App\Http\Controllers\StockOutController;
use App\Http\Controllers\SupplierController;
use App\Http\Controllers\CustomerController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::prefix('products')->name('products.')->group(function () {
        Route::get('/index', [ProductController::class, 'index'])->name('index');
        Route::get('/create', [ProductController::class, 'create'])->name('create');
        Route::post('/store', [ProductController::class, 'store'])->name('store');
        Route::get('/edit/{id}', [ProductController::class, 'edit'])->name('edit');
        Route::put('/update/{id}', [ProductController::class, 'update'])->name('update');
        Route::delete('/delete/{id}',[ProductController::class, 'destroy'])->name('destroy');
    });

    Route::prefix('/category')->name('category.')->group(function () {
        Route::get('/index', [CategoryController::class, 'index'])->name('index');
        Route::get('/create', [CategoryController::class, 'create'])->name('create');
        Route::post('/store', [CategoryController::class, 'store'])->name('store');
        Route::get('/edit/{id}', [CategoryController::class, 'edit'])->name('edit');
        Route::put('/update/{id}', [CategoryController::class, 'update'])->name('update');
        Route::delete('/delete/{id}', [CategoryController::class, 'destroy'])->name('destroy');        
    });

    Route::prefix('/stock-in')->name('stock-in.')->group(function () {
        Route::get('/index', [StockinController::class, 'index'])->name('index');
        Route::get('/create', [StockInController::class, 'create'])->name('create');
        Route::post('/store', [StockInController::class, 'store'])->name('store');
        Route::get('/edit/{id}', [StockInController::class, 'edit'])->name('edit');
        Route::put('/update/{id}', [StockInController::class, 'update'])->name('update');
        Route::delete('/delete/{id}', [StockInController::class, 'destroy'])->name('destroy');
    });

    Route::prefix('/stock-out')->name('stock-out.')->group(function () {
        Route::get('/index', [StockOutController::class, 'index'])->name('index');
        Route::get('/create', [StockOutController::class, 'create'])->name('create');
        Route::post('/store', [StockOutController::class, 'store'])->name('store');
        Route::get('/edit/{id}', [StockOutController::class, 'edit'])->name('edit');
        Route::put('/update/{id}', [StockOutController::class, 'update'])->name('update');
        Route::delete('/delete/{id}', [StockOutController::class, 'destroy'])->name('destroy');
    });

    Route::prefix('/supplier')->name('supplier.')->group(function () {
        Route::get('/index', [SupplierController::class, 'index'])->name('index');
        Route::get('/create', [SupplierController::class, 'create'])->name('create');
        Route::post('/store', [SupplierController::class, 'store'])->name('store');
        Route::get('/edit/{id}', [SupplierController::class, 'edit'])->name('edit');
        Route::put('/update/{id}', [SupplierController::class, 'update'])->name('update');
        Route::delete('/delete/{id}', [SupplierController::class, 'destroy'])->name('destroy');
    });

    Route::prefix('/customer')->name('customer.')->group(function () {
        Route::get('/index', [CustomerController::class, 'index'])->name('index');
        Route::get('/create', [CustomerController::class, 'create'])->name('create');
        Route::post('/store', [CustomerController::class, 'store'])->name('store');
        Route::get('/edit/{id}', [CustomerController::class, 'edit'])->name('edit');
        Route::put('/update/{id}', [CustomerController::class, 'update'])->name('update');
        Route::delete('/delete/{id}', [CustomerController::class, 'destroy'])->name('destroy');
    });    

    // Route::get('/products', [ProductController::class, 'index'])->name('products.index');
    // Route::get('/products/create', [ProductController::class, 'create'])->name('products.create');
    // Route::post('/products', [ProductController::class, 'store'])->name('products.store');
    // Route::get('/products/{id}/edit', [ProductController::class, 'edit'])->name('products.edit');
    // Route::put('/products/{id}', [ProductController::class, 'update'])->name('products.update');
    // Route::delete('/products/{id}', [ProductController::class, 'destroy'])->name('products.destroy');

    // Route::get('/category', [CategoryController::class, 'index'])->name('category.index');
    // Route::get('/category/create', [CategoryController::class, 'create'])->name('category.create');
    // Route::post('/category', [CategoryController::class, 'store'])->name('category.store');
    // Route::get('/category/{id}/edit', [CategoryController::class, 'edit'])->name('category.edit');
    // Route::put('/category/{id}', [CategoryController::class, 'update'])->name('category.update');
    // Route::delete('/category/{id}', [CategoryController::class, 'destroy'])->name('category.destroy');

    // Route::get('/stock-in', [StockinController::class, 'index'])->name('stock-in.index');
    // Route::get('/stock-in/create', [StockInController::class, 'create'])->name('stock-in.create');
    // Route::post('/stock-in', [StockInController::class, 'store'])->name('stock-in.store');
    // Route::get('/stock-in/{id}/edit', [StockInController::class, 'edit'])->name('stock-in.edit');
    // Route::put('/stock-in/{id}', [StockInController::class, 'update'])->name('stock-in.update');
    // Route::delete('/stock-in/{id}', [StockInController::class, 'destroy'])->name('stock-in.destroy');

    // Route::get('/stock-out', [StockOutController::class, 'index'])->name('stock-out.index');
    // Route::get('/stock-out/create', [StockOutController::class, 'create'])->name('stock-out.create');
    // Route::post('/stock-out', [StockOutController::class, 'store'])->name('stock-out.store');
    // Route::get('/stock-out/{id}/edit', [StockOutController::class, 'edit'])->name('stock-out.edit');
    // Route::put('/stock-out/{id}', [StockOutController::class, 'update'])->name('stock-out.update');
    // Route::delete('/stock-out/{id}', [StockOutController::class, 'destroy'])->name('stock-out.destroy');

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
