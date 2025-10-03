<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::with('category')->get();
        return Inertia::render('products/products-index', compact('products'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = Category::select('id', 'name')->orderBy('name')->get();
        return Inertia::render('products/products-create', compact('categories'));
    }

    public function generateSKU($categoryId)
    {
        $category = Category::findOrFail($categoryId);

        $count = Product::where('category_id', $category->id)->count();

        return $category->code . '-' . str_pad($count + 1, 4, '0', STR_PAD_LEFT);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'=>'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'unit' => 'required|in:pcs,set,pack,m',
            'stock' => 'required|integer|min:0',
            'min_stock' => 'required|integer|min:0',
            'description' => 'nullable|string'

        ]);

        $sku = $this->generateSKU($request->category_id);

        Product::create(array_merge(
            $request->all(),
            ['sku' => $sku]
        ));

        return redirect()->route('products.index')->with('message', 'Product Created Succesfully');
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
        $product = Product::findorFail($id);
        $categories = Category::select('id', 'name')->orderBy('name')->get();
        return Inertia::render('products/products-edit', compact('product', 'categories'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name'=>'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'unit' => 'required|in:pcs,set,pack,m',
            'stock' => 'required|integer|min:0',
            'min_stock' => 'required|integer|min:0',
            'description' => 'nullable|string'
        ]);

        $product = Product::findorFail($id);;
        $product->update([
            'name'       => $request->input('name'),
            'category_id'=> $request->input('category_id'),
            'unit'       => $request->input('unit'),
            'stock'      => $request->input('stock'),
            'min_stock'  => $request->input('min_stock'),
            'description'=> $request->input('description'),
        ]);

        return redirect()->route('products.index')
            ->with('message', 'Products Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $product = Product::findorFail($id);
        $product->delete();

        return redirect()->route('products.index')
            ->with('message', 'Product Deleted Successfully');

    }
}
