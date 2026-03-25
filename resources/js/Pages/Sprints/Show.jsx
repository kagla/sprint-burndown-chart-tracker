import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import BurndownChart from '@/Components/BurndownChart';
import TaskForm from '@/Components/TaskForm';
import TaskList from '@/Components/TaskList';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Show({ sprint, idealLine, actualLine }) {
    const [showForm, setShowForm] = useState(false);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ko-KR');
    };

    const tasks = sprint.tasks || [];
    const completedPoints = tasks
        .filter((t) => t.status === 'done')
        .reduce((sum, t) => sum + t.story_points, 0);
    const remainingPoints = sprint.total_story_points - completedPoints;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        {sprint.name}
                    </h2>
                    <div className="flex gap-2">
                        <Link
                            href={route('sprints.edit', sprint.id)}
                            className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50"
                        >
                            Edit
                        </Link>
                        <Link
                            href={route('sprints.index')}
                            className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50"
                        >
                            Back to List
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={sprint.name} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Sprint Info */}
                    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="text-sm font-medium text-gray-500">Period</div>
                            <div className="mt-1 text-lg font-semibold text-gray-900">
                                {formatDate(sprint.start_date)} ~ {formatDate(sprint.end_date)}
                            </div>
                        </div>
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="text-sm font-medium text-gray-500">Total Points</div>
                            <div className="mt-1 text-lg font-semibold text-gray-900">
                                {sprint.total_story_points} pts
                            </div>
                        </div>
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="text-sm font-medium text-gray-500">Completed</div>
                            <div className="mt-1 text-lg font-semibold text-green-600">
                                {completedPoints} pts
                            </div>
                        </div>
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="text-sm font-medium text-gray-500">Remaining</div>
                            <div className="mt-1 text-lg font-semibold text-indigo-600">
                                {remainingPoints} pts
                            </div>
                        </div>
                    </div>

                    {/* Burndown Chart */}
                    <div className="mb-6 overflow-hidden rounded-lg bg-white p-6 shadow-sm">
                        <BurndownChart idealLine={idealLine} actualLine={actualLine} />
                    </div>

                    {/* Tasks */}
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                            <h3 className="text-lg font-medium text-gray-900">
                                Tasks ({tasks.length})
                            </h3>
                            {!showForm && (
                                <button
                                    onClick={() => setShowForm(true)}
                                    className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                                >
                                    Add Task
                                </button>
                            )}
                        </div>

                        {showForm && (
                            <TaskForm
                                sprintId={sprint.id}
                                onCancel={() => setShowForm(false)}
                            />
                        )}

                        <TaskList tasks={tasks} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
