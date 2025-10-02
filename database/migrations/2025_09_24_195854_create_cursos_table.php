<?php

use App\Models\Professor;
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
        Schema::create('cursos', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(Colegio::class, 'colegio_id');

            $table->foreign('colegio_id')
                ->references('id')
                ->on('colegios')
                ->onDelete('cascade');

            $table->string('course_name', 191);
            $table->foreignIdFor(Professor::class, 'professor_id');

            $table->foreign('professor_id')
                ->references('id')
                ->on('professores')
                ->onDelete('cascade');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cursos');
    }
};
