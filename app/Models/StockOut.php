<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockOut extends Model
{
    protected $table = 'stock_out';
    
    protected $fillable = [
        'transaction_code',
        'product_id',
        'customer_id',
        'quantity',
        'transaction_date',
        'note'
    ];

    protected $casts = [
        'product_id' => 'integer',
        'customer_id' => 'integer'
    ];

    public function product(){
        return $this->belongsTo(Product::class);
    }

    public function customer(){
        return $this->belongsTo(Customer::class);
    }
}
