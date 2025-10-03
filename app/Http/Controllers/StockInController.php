<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\StockIn;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class StockInController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $stock_ins = StockIn::with(['product', 'supplier'])->get();
        return Inertia::render('stock-in/stock-in-index', compact('stock_ins'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $products = Product::select('id', 'name')->orderBy('name')->get();
        $suppliers = Supplier::select('id', 'supplier_name')->orderBy('supplier_name')->get();
        return Inertia::render('stock-in/stock-in-create', compact('products', 'suppliers'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'supplier_id' => 'required|exists:suppliers,id',
            'quantity' => 'required|integer|min:0',
            'transaction_date' => 'required|date',
            'note' => 'nullable|string'
        ]);

        $transactionDate = Carbon::parse($validated['transaction_date']);
        $validated['transaction_date'] = $transactionDate->format('Y-m-d');

        $transactionCode = sprintf(
            "TRX-IN-%s-%04d",
            $transactionDate->format('Ymd'),
            random_int(0, 9999)
        );

        try {
            DB::transaction(function () use ($validated, $transactionCode) {
                StockIn::create([
                    'transaction_code' => $transactionCode,
                    'product_id' => $validated['product_id'],
                    'supplier_id' => $validated['supplier_id'],
                    'quantity' => $validated['quantity'],
                    'transaction_date' => $validated['transaction_date'],
                    'note' => $validated['note'] ?? null,
                ]);

                Product::where('id', $validated['product_id'])
                    ->increment('stock', $validated['quantity']);
            });

            return redirect()->route('stock-in.index')
                            ->with('message', 'Stock-in recorded successfully.');
        } catch (\Throwable $e) {
            return redirect()->back()
                            ->withErrors(['error' => 'Failed to save stock-in.'])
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
        $suppliers = Supplier::select('id', 'supplier_name')->orderBy('supplier_name')->get();
        $stock_in = StockIn::findorFail($id);
        return Inertia::render('stock-in/stock-in-edit', compact('products', 'suppliers', 'stock_in'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'supplier_id' => 'required|exists:suppliers,id',
            'quantity' => 'required|integer|min:0',
            'transaction_date' => 'required|date',
            'note' => 'nullable|string'
        ]);

        $validated['transaction_date'] = Carbon::parse($validated['transaction_date'])->format('Y-m-d');

        try {
            DB::transaction(function () use ($validated, $id) {
               
                $stock_in = StockIn::findOrFail($id);

                $oldProductId = $stock_in->product_id;
                $oldQty = (int) $stock_in->quantity;
                $newProductId = $validated['product_id'];
                $newQty = (int) $validated['quantity'];

                if ($oldProductId !== $newProductId) {
                    $oldProduct = Product::where('id', $oldProductId)->lockForUpdate()->first();
                    $newProduct = Product::where('id', $newProductId)->lockForUpdate()->first();

                    if ($oldProduct->stock < $oldQty) {
                        throw new \Exception("Insufficient stock on original product to revert previous transaction.");
                    }

                    $oldProduct->decrement('stock', $oldQty);
                    $newProduct->increment('stock', $newQty);

                } else {
                    $delta = $newQty - $oldQty;

                    $product = Product::where('id', $oldProductId)->lockForUpdate()->first();

                    if ($delta > 0) {
                        $product->increment('stock', $delta);
                    } elseif ($delta < 0) {
                        $decrease = abs($delta);
                        if ($product->stock < $decrease) {
                            throw new \Exception("Insufficient stock to reduce by {$decrease}.");
                        }
                        $product->decrement('stock', $decrease);
                    }
                }

                $stock_in->update([
                    'product_id' => $newProductId,
                    'supplier_id' => $validated['supplier_id'],
                    'quantity' => $newQty,
                    'transaction_date' => $validated['transaction_date'],
                    'note' => $validated['note'] ?? null,
                ]);
            });

            return redirect()->route('stock-in.index')->with('success', 'Transaction updated successfully.');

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
            $stock_in = StockIn::findOrFail($id);
            $product = Product::lockForUpdate()->findOrFail($stock_in->product_id);

            if ($product->stock < $stock_in->quantity) {
                throw new \Exception("Insufficient stock to revert previous transaction.");
            }

            $product->decrement('stock', $stock_in->quantity);
            $stock_in->delete();

            DB::commit();

            return redirect()
                ->route('stock-in.index')
                ->with('success', 'Transaction deleted successfully.');

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->withErrors(['error' => $e->getMessage()]);
        }
    }
}
