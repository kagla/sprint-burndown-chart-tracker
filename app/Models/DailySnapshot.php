<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DailySnapshot extends Model
{
    protected $fillable = ['sprint_id', 'snapshot_date', 'remaining_story_points'];

    protected $casts = [
        'snapshot_date' => 'date',
    ];

    public function sprint()
    {
        return $this->belongsTo(Sprint::class);
    }
}
