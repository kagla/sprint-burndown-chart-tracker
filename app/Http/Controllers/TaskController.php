<?php

namespace App\Http\Controllers;

use App\Models\Sprint;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function store(Request $request, Sprint $sprint)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'assignee' => 'nullable|string|max:255',
            'story_points' => 'required|integer|min:1',
            'status' => 'required|in:todo,in_progress,done',
        ]);

        $sprint->tasks()->create($validated);

        return redirect()->route('sprints.show', $sprint);
    }

    public function update(Request $request, Task $task)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'assignee' => 'nullable|string|max:255',
            'story_points' => 'required|integer|min:1',
            'status' => 'required|in:todo,in_progress,done',
        ]);

        $task->update($validated);

        return redirect()->route('sprints.show', $task->sprint_id);
    }

    public function destroy(Task $task)
    {
        $sprintId = $task->sprint_id;
        $task->delete();

        return redirect()->route('sprints.show', $sprintId);
    }
}
