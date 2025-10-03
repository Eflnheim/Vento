<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'sku',
        'name',
        'category_id',
        'unit',
        'stock',
        'min_stock',
        'description'
    ];

    protected $casts = [
        'category_id' => 'integer',
        'stock' => 'integer',
        'min_stock' => 'integer'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function stockin(){
        return $this->hasMany(StockIn::class);
    }

    public function stockout(){
        return $this->hasMany(StockOut::class);
    }
}
