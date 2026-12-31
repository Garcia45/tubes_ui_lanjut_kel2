<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;

class ProjectController extends Controller
{
    /** GET /api/projects */
    public function index()
    {
        return ProjectResource::collection(Project::with('members')->orderBy('sort_order')->get());
    }

    /** GET /api/projects/{id} */
    public function show(Project $project)
    {
        return new ProjectResource($project);
    }

    /** POST /api/projects. Proyek baru tampil paling atas. */
    public function store(SaveProjectRequest $request)
    {
        $input = $request->validated();
        $project = new Project([
            'id' => Project::makeId($input['title']),
            'sort_order' => (Project::min('sort_order') ?? 0) - 1,
        ]);

        return (new ProjectResource($project->saveFromInput($input)))->response()->setStatusCode(201);
    }

    /** PUT /api/projects/{id} */
    public function update(SaveProjectRequest $request, Project $project)
    {
        return new ProjectResource($project->saveFromInput($request->validated()));
    }

    /** DELETE /api/projects/{id} */
    public function destroy(Project $project)
    {
        $project->delete();

        return response()->json(['message' => 'Proyek dihapus.']);
    }

    /** POST /api/projects/reset */
    public function reset()
    {
        Project::resetToDefault();

        return $this->index();
    }
}
