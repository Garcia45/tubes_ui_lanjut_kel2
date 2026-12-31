<?php

namespace App\Http\Requests;

use App\Models\Project;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/** Aturan isian proyek. Sama dengan yang diperiksa form di frontend. */
class SaveProjectRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'min:3', 'max:150'],
            'category' => ['required', Rule::in(Project::CATEGORIES)],
            'status' => ['nullable', 'string', 'max:100'],
            'summary' => ['required', 'string', 'min:10'],
            'problem' => ['nullable', 'string'],
            'solution' => ['nullable', 'string'],
            'techStack' => ['required', 'array', 'list'],
            'techStack.*' => ['required', 'string'],
            'memberIds' => ['required', 'array', 'list'],
            'memberIds.*' => ['required', 'string', 'distinct', 'exists:members,id'],
            'features' => ['nullable', 'array', 'list'],
            'features.*' => ['required', 'string'],
            'flow' => ['nullable', 'array'],
            'flow.shape' => ['required_with:flow', Rule::in(['stairs', 'line', 'box', 'split'])],
            'flow.source' => ['nullable', 'required_if:flow.shape,split', 'string'],
            'flow.steps' => ['required_with:flow', 'array', 'list'],
            'flow.steps.*' => ['required', 'string'],
            'contributions' => ['nullable', 'array'],
            'contributions.*' => ['array'],
            'contributions.*.role' => ['nullable', 'string', 'max:255'],
            'contributions.*.tasks' => ['nullable', 'array', 'list'],
            'contributions.*.tasks.*' => ['required', 'string'],
            'demoUrl' => ['nullable', 'string', 'regex:/^https:\/\/\S+$/'],
            'repoUrl' => ['nullable', 'string', 'regex:/^https:\/\/\S+$/'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul proyek wajib diisi.',
            'title.min' => 'Judul proyek minimal 3 karakter.',
            'title.max' => 'Judul proyek maksimal 150 karakter.',
            'category.*' => 'Kategori proyek tidak dikenal.',
            'status.max' => 'Status proyek maksimal 100 karakter.',
            'summary.required' => 'Ringkasan wajib diisi.',
            'summary.min' => 'Ringkasan minimal 10 karakter.',
            'techStack.required' => 'Masukkan minimal 1 teknologi.',
            'memberIds.required' => 'Pilih minimal 1 anggota Kelompok 2.',
            'memberIds.*.exists' => 'Ada anggota yang tidak terdaftar.',
            'contributions.*.role.max' => 'Peran anggota maksimal 255 karakter.',
            'demoUrl.regex' => 'Tautan demo harus diawali https://.',
            'repoUrl.regex' => 'Tautan repositori harus diawali https://.',
        ];
    }
}
