<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'category' => $this->category,
            'status' => $this->status ?? '',
            'summary' => $this->summary,
            'problem' => $this->problem ?? '',
            'solution' => $this->solution ?? '',
            'techStack' => $this->tech_stack,
            'memberIds' => $this->members->pluck('id'),
            'features' => $this->features,
            'flow' => $this->flow,
            'contributions' => $this->members->mapWithKeys(fn ($member) => [
                $member->id => ['role' => $member->pivot->role ?? '', 'tasks' => $member->pivot->tasks],
            ]),
            'demoUrl' => $this->demo_url ?? '',
            'repoUrl' => $this->repo_url ?? '',
        ];
    }
}
