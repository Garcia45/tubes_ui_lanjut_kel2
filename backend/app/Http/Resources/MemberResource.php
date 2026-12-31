<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MemberResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'nim' => $this->nim,
            'role' => $this->role ?? '',
            'bio' => $this->bio ?? '',
            'skills' => $this->skills,
            'contributions' => $this->contributions,
            'github' => $this->github ?? '',
            'linkedin' => $this->linkedin ?? '',
            'email' => $this->email ?? '',
            'instagram' => $this->instagram ?? '',
            'photo' => $this->photo ?? '',
        ];
    }
}
