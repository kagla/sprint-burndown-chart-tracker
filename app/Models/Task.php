<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = ['sprint_id', 'title', 'assignee', 'story_points', 'status'];

    protected static function booted()
    {
        static::updated(function ($task) {
            if ($task->isDirty('status')) {
                $task->sprint->updateDailySnapshot();
            }
        });
    }

    public function sprint()
    {
        return $this->belongsTo(Sprint::class);
    }
}
