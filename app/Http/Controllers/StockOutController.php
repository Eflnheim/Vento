<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Product;
use App\Models\StockOut;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class StockOutController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $stock_outs = StockOut::with(['product', 'customer'])->get();
        return Inertia::render('stock-out/stock-out-index', compact('stock_outs'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $products = Product::select('id', 'name')->orderBy('name')->get();
        $customers = Customer::select('id', 'customer_name')->orderBy('customer_name')->get();
        return Inertia::render('stock-out/stock-out-create', compact('products', 'customers'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'customer_id' => 'required|exists:customers,id',
            'quantity' => 'required|integer|min:0',
            'transaction_date' => 'required|date',
            'note' => 'nullable|string'
        ]);

        $transactionDate = Carbon::parse($validated['transaction_date']);
        $validated['transaction_date'] = $transactionDate->format('Y-m-d');

        $transactionCode = sprintf(
            "TRX-OUT-%s-%04d",
            $transactionDate->format('Ymd'),
            random_int(0, 9999)
        );

        try {
            DB::transaction(function () use ($validated, $transactionCode) {
                StockOut::create([
                    'transaction_code' => $transactionCode,
                    'product_id' => $validated['product_id'],
                    'customer_id' => $validated['customer_id'],
                    'quantity' => $validated['quantity'],
                    'transaction_date' => $validated['transaction_date'],
                    'note' => $validated['note'] ?? null,
                ]);

                Product::where('id', $validated['product_id'])
                    ->decrement('stock', $validated['quantity']);
            });

            return redirect()->route('stock-out.index')
                            ->with('message', 'Stock-out Recorded Successfully.');
        } catch (\Throwable $e) {
            return redirect()->back()
                            ->withErrors(['error' => 'Failed to save stock-out.'])
                            ->withInput();
        }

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
        $products = Product::select('id', 'name')->orderBy('name')->get();
        $customers = Customer::select('id', 'customer_name')->orderBy('customer_name')->get();
        $stock_out = StockOut::findorFail($id);
        return Inertia::render('stock-out/stock-out-edit', compact('products', 'customers', 'stock_out'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'customer_id' => 'required|exists:customers,id',
            'quantity' => 'required|integer|min:0',
            'transaction_date' => 'required|date',
            'note' => 'nullable|string'
        ]);

        $validated['transaction_date'] = Carbon::parse($validated['transaction_date'])->format('Y-m-d');

        try {
            DB::transaction(function () use ($validated, $id) {
               
                $stock_out = StockOut::findOrFail($id);

                $oldProductId = $stock_out->product_id;
                $oldQty = (int) $stock_out->quantity;
                $newProductId = $validated['product_id'];
                $newQty = (int) $validated['quantity'];

                if ($oldProductId !== $newProductId) {
                    $oldProduct = Product::where('id', $oldProductId)->lockForUpdate()->first();
                    $newProduct = Product::where('id', $newProductId)->lockForUpdate()->first();

                    if ($newProduct->stock < $newQty) {
                        throw new \Exception("Insufficient stock on new product to perform this stock-out.");
                    }
                    $oldProduct->increment('stock', $oldQty);
                    $newProduct->decrement('stock', $newQty);

                } else {
                    $delta = $newQty - $oldQty;
                    $product = Product::where('id', $oldProductId)->lockForUpdate()->first();

                    if ($delta > 0) {
                        if ($product->stock < $delta) {
                            throw new \Exception("Insufficient stock to reduce by {$delta}.");
                        }
                        $product->decrement('stock', $delta);
                    } elseif ($delta < 0) {
                        $product->increment('stock', abs($delta));
                    }
                }

                $stock_out->update([
                    'product_id' => $newProductId,
                    'customer_id' => $$validated['customer_id'],
                    'quantity' => $newQty,
                    'transaction_date' => $validated['transaction_date'],
                    'note' => $validated['note'] ?? null,
                ]);
            });

            return redirect()->route('stock-out.index')->with('success', 'Transaction updated successfully.');

        } catch (\Throwable $e) {
            return redirect()->back()
                            ->withErrors(['error' => $e->getMessage() ?: 'Failed to update transaction.'])
                            ->withInput();
        }        
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        DB::beginTransaction();

        try {
            $stock_out = StockOut::findOrFail($id);
            $product = Product::lockForUpdate()->findOrFail($stock_out->product_id);

            $product->increment('stock', $stock_out->quantity);
            $stock_out->delete();

            DB::commit();

            return redirect()
                ->route('stock-out.index')
                ->with('success', 'Transaction deleted successfully.');

        } catch (\Exception $e) {
            DB::rollBack();

            return redirect()
                ->back()
                ->withErrors(['error' => $e->getMessage()]);
        }
    }
}
