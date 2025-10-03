<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $customers = Customer::all();
        return Inertia::render('customer/customer-index', compact('customers'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('customer/customer-create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'customer_name' => 'required|string',
            'email' => 'required|email|unique:suppliers',
            'address' => 'required|string',
            'phone_number' => 'required|string|unique:suppliers'             
        ]);

        Customer::create($request->all());

        return redirect()->route('customer.index')
            ->with('message', 'Customer Created Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $customer = Customer::findorFail($id);

        return Inertia::render('customer/customer-edit', compact('customer'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'customer_name' => 'required|string',
            'email' => 'required|string|unique:suppliers',
            'address' => 'required|string',
            'phone_number' => 'required|string|unique:suppliers'             
        ]);

        $customer = Customer::findorFail($id);

        $customer->update($request->all());

        return redirect()->route('customer.index')
            ->with('message', 'Customer Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $customer = Customer::findorFail($id);

        $customer->delete();

        return redirect()->route('customer.index')
            ->with('message', 'Customer Deleted Successfully');
    }
}
