<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('members', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->string('name');
            $table->string('nim')->unique();
            $table->string('role')->nullable();
            $table->text('bio')->nullable();
            $table->json('skills');
            $table->json('contributions');
            $table->string('github')->nullable();
            $table->string('linkedin')->nullable();
            $table->string('email')->nullable();
            $table->string('instagram')->nullable();
            $table->string('photo')->nullable();
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->string('title');
            $table->string('category');
            $table->string('status')->nullable();
            $table->text('summary');
            $table->text('problem')->nullable();
            $table->text('solution')->nullable();
            $table->json('tech_stack');
            $table->json('features');
            $table->json('flow')->nullable();
            $table->text('demo_url')->nullable();
            $table->text('repo_url')->nullable();
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        // Penghubung: satu proyek bisa punya banyak anggota, dan sebaliknya.
        Schema::create('member_project', function (Blueprint $table) {
            $table->string('project_id');
            $table->string('member_id');
            $table->string('role')->nullable();
            $table->json('tasks');
            $table->integer('position')->default(0);
            $table->primary(['project_id', 'member_id']);
            $table->foreign('project_id')->references('id')->on('projects')->cascadeOnDelete();
            $table->foreign('member_id')->references('id')->on('members')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('member_project');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('members');
    }
};
