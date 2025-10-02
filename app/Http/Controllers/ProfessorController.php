<?php

namespace App\Http\Controllers;

use App\Models\Professor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Exception\MethodNotAllowedException;

class ProfessorController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $colegioId = Auth::user()->colegio_id;
        $professores = Professor::where('colegio_id', $colegioId)->get();
        return Inertia::render('professores/index', [
            "colegioId" => $colegioId,
            "professores" => $professores,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:50',
            'last_name' => 'required|string|max:50',
            'subject' => 'required|string|max:50',
        ]);


        $validated['colegio_id'] = Auth::user()->colegio_id;
        DB::beginTransaction();
        try {
            Professor::create($validated);
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->route('professores.index')->withErrors([$e->getMessage()]);
        }

        return redirect()->route('professores.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Professor $professore)
    {
        if (!$professore->exists) {
            return redirect()->route('professores.index')->withErrors(['error' => 'Professor não encontrado.']);
        }

        if ($professore->colegio_id != Auth::user()->colegio_id) {
            return redirect()->route('professores.index')->withErrors(['error' => 'Não autorizado.']);
        }
        $validated = $request->validate([
            'first_name' => 'required|string|max:50',
            'last_name' => 'required|string|max:50',
            'subject' => 'required|string|max:50',
        ]);
        $professore->update($validated);

        return redirect()->route('professores.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Professor $professore)
    {
        if($professore->colegio_id != Auth::user()->colegio_id)
            throw new MethodNotAllowedException([],'Não é permitido que esse usuário delete a conta desse professor', Response::HTTP_METHOD_NOT_ALLOWED);

        $professore->delete();
        return redirect()->route('professores.index');
    }
}
