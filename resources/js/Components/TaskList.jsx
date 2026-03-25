import { router } from '@inertiajs/react';

const STATUS_LABELS = {
    todo: 'To Do',
    in_progress: 'In Progress',
    done: 'Done',
};

const STATUS_STYLES = {
    todo: 'bg-gray-100 text-gray-800',
    in_progress: 'bg-yellow-100 text-yellow-800',
    done: 'bg-green-100 text-green-800',
};

const NEXT_STATUS = {
    todo: 'in_progress',
    in_progress: 'done',
    done: 'todo',
};

export default function TaskList({ tasks }) {
    const handleStatusChange = (task) => {
        router.put(route('tasks.update', task.id), {
            title: task.title,
            assignee: task.assignee || '',
            story_points: task.story_points,
            status: NEXT_STATUS[task.status],
        }, {
            preserveScroll: true,
        });
    };

    const handleDelete = (task) => {
        if (confirm(`Delete "${task.title}"?`)) {
            router.delete(route('tasks.destroy', task.id), {
                preserveScroll: true,
            });
        }
    };

    if (tasks.length === 0) {
        return (
            <div className="px-6 py-8 text-center text-gray-500">
                No tasks yet. Add your first task above.
            </div>
        );
    }

    return (
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                        Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                        Assignee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                        Points
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                        Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
                {tasks.map((task) => (
                    <tr key={task.id}>
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                            {task.title}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                            {task.assignee || '-'}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                            {task.story_points} pts
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                            <button
                                onClick={() => handleStatusChange(task)}
                                className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold leading-5 cursor-pointer hover:opacity-80 ${STATUS_STYLES[task.status]}`}
                                title={`Click to change to "${STATUS_LABELS[NEXT_STATUS[task.status]]}"`}
                            >
                                {STATUS_LABELS[task.status]}
                            </button>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                            <button
                                onClick={() => handleDelete(task)}
                                className="text-red-600 hover:text-red-900"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
