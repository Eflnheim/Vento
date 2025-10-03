<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
    protected $fillable = [
        'supplier_name',
        'email',
        'address',
        'phone_number'
    ];

    function stockin(){
        $this->hasMany(StockIn::class);
    }
}
