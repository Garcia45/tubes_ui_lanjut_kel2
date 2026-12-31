<?php

namespace App\Http\Controllers;

use App\Http\Resources\MemberResource;
use App\Models\Member;

class MemberController extends Controller
{
    /** GET /api/members */
    public function index()
    {
        return MemberResource::collection(Member::orderBy('sort_order')->get());
    }
}
