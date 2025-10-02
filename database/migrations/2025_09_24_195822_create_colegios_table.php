<?php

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
        Schema::create('colegios', function (Blueprint $table) {
            $table->id();

            $table->string('school_name', 100);
            $table->string('address', 255)->nullable();

            $table->timestamp('created_at')->useCurrent();
        });

        Schema::table('users', function (Blueprint $table) {
            $table->foreignIdFor(Colegio::class, 'colegio_id')->after('id')->nullable();

            $table->foreign('colegio_id')
                ->references('id')
                ->on('colegios')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('colegios');
        Schema::table('users', function(Blueprint $table){
            $table->dropForeign('users_colegio_id_foreign');
            $table->dropColumn('colegio_id');
        });
    }
};
