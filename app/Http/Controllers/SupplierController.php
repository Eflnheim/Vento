<?php

namespace App\Http\Controllers;

use App\Models\Supplier;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SupplierController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $suppliers = Supplier::all();
        return Inertia::render('supplier/supplier-index', compact('suppliers'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('supplier/supplier-create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'supplier_name' => 'required|string',
            'email' => 'required|email|unique:suppliers',
            'address' => 'required|string',
            'phone_number' => 'required|string|unique:suppliers'
        ]);

        Supplier::create($request->all());

        return redirect()->route('supplier.index')
            ->with('message', 'Supplier Created Successfully');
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
        $supplier = Supplier::findorFail($id);
        return Inertia::render('supplier/supplier-edit', compact('supplier'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'supplier_name' => 'required|string',
            'email' => 'required|string|unique:suppliers',
            'address' => 'required|string',
            'phone_number' => 'required|string|unique:suppliers'            
        ]);

        $supplier = Supplier::findorFail($id);

        $supplier->update($request->all());

        return redirect()->route('supplier.index')->with('message', 'Supplier Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $supplier = Supplier::findorFail($id);

        $supplier->delete();

        return redirect()->route('supplier.index')
            ->with('message', 'Supplier Deleted Succesfully');
    }
}
