<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    protected $fillable = [
        'customer_name',
        'email',
        'address',
        'phone_number'
    ];

    public function stockout(){
        $this->hasMany(StockOut::class);
    }
}
