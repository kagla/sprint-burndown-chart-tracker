<?php

namespace App\Http\Controllers;

use App\Models\DailySnapshot;
use App\Models\Sprint;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SprintController extends Controller
{
    public function index()
    {
        $sprints = Sprint::withCount('tasks')
            ->orderBy('start_date', 'desc')
            ->get();

        return Inertia::render('Sprints/Index', [
            'sprints' => $sprints,
        ]);
    }

    public function create()
    {
        return Inertia::render('Sprints/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'total_story_points' => 'required|integer|min:1',
        ]);

        $sprint = Sprint::create($validated);

        DailySnapshot::create([
            'sprint_id' => $sprint->id,
            'snapshot_date' => $sprint->start_date,
            'remaining_story_points' => $sprint->total_story_points,
        ]);

        return redirect()->route('sprints.index')
            ->with('message', 'Sprint created successfully.');
    }

    public function show(Sprint $sprint)
    {
        $sprint->load(['tasks', 'dailySnapshots' => function ($query) {
            $query->orderBy('snapshot_date');
        }]);

        $startDate = Carbon::parse($sprint->start_date);
        $endDate = Carbon::parse($sprint->end_date);
        $totalDays = $startDate->diffInDays($endDate) + 1;
        $dailyIdealBurn = $totalDays > 1 ? $sprint->total_story_points / ($totalDays - 1) : 0;

        $idealLine = [];
        for ($i = 0; $i < $totalDays; $i++) {
            $date = $startDate->copy()->addDays($i)->toDateString();
            $remaining = max(0, $sprint->total_story_points - ($dailyIdealBurn * $i));
            $idealLine[] = ['date' => $date, 'remaining' => round($remaining, 1)];
        }

        $actualLine = $sprint->dailySnapshots->map(function ($snapshot) {
            return [
                'date' => $snapshot->snapshot_date->toDateString(),
                'remaining' => $snapshot->remaining_story_points,
            ];
        })->values();

        return Inertia::render('Sprints/Show', [
            'sprint' => $sprint,
            'idealLine' => $idealLine,
            'actualLine' => $actualLine,
        ]);
    }

    public function edit(Sprint $sprint)
    {
        return Inertia::render('Sprints/Edit', [
            'sprint' => $sprint,
        ]);
    }

    public function update(Request $request, Sprint $sprint)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'total_story_points' => 'required|integer|min:1',
        ]);

        $sprint->update($validated);

        return redirect()->route('sprints.show', $sprint)
            ->with('message', 'Sprint updated successfully.');
    }

    public function destroy(Sprint $sprint)
    {
        $sprint->delete();

        return redirect()->route('sprints.index')
            ->with('message', 'Sprint deleted successfully.');
    }
}
