<?php

use App\Models\Aluno;
use App\Models\Curso;
use App\Models\Colegio;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('inscricoes', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(Colegio::class, 'colegio_id');

            $table->foreign('colegio_id')
                ->references('id')
                ->on('colegios')
                ->onDelete('cascade');

            $table->foreignIdFor(Aluno::class, 'aluno_id');

            $table->foreign('aluno_id')
                ->references('id')
                ->on('alunos')
                ->onDelete('cascade');

            $table->foreignIdFor(Curso::class, 'curso_id');

            $table->foreign('curso_id')
                ->references('id')
                ->on('cursos')
                ->onDelete('cascade');

            $table->date('data_inscricao')->useCurrent();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inscricoes');
    }
};
