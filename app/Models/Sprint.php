<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Sprint extends Model
{
    protected $fillable = ['name', 'start_date', 'end_date', 'total_story_points'];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
    ];

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }

    public function dailySnapshots()
    {
        return $this->hasMany(DailySnapshot::class);
    }

    public function updateDailySnapshot()
    {
        $today = now()->toDateString();
        $remainingPoints = $this->tasks()->where('status', '!=', 'done')->sum('story_points');

        $snapshot = DailySnapshot::where('sprint_id', $this->id)
            ->whereDate('snapshot_date', $today)
            ->first();

        if ($snapshot) {
            $snapshot->update(['remaining_story_points' => $remainingPoints]);
        } else {
            DailySnapshot::create([
                'sprint_id' => $this->id,
                'snapshot_date' => $today,
                'remaining_story_points' => $remainingPoints,
            ]);
        }
    }
}
