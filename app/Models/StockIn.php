<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockIn extends Model
{
    protected $table = 'stock_in';
    
    protected $fillable = [
        'transaction_code',
        'product_id',
        'supplier_id',
        'quantity',
        'transaction_date',
        'note'
    ];

    protected $casts = [
        'product_id' => 'integer',
        'supplier_id' => 'integer'
    ];

    public function product(){
        return $this->belongsTo(Product::class);
    }

    public function supplier(){
        return $this->belongsTo(Supplier::class);
    }
}
