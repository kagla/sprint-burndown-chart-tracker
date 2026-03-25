import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';

export default function TaskForm({ sprintId, onCancel }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        assignee: '',
        story_points: '',
        status: 'todo',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('tasks.store', sprintId), {
            onSuccess: () => reset(),
        });
    };

    return (
        <form onSubmit={submit} className="border-t border-gray-200 bg-gray-50 px-6 py-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-4">
                    <InputLabel htmlFor="title" value="Title" />
                    <TextInput
                        id="title"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="Task title"
                        required
                    />
                    <InputError message={errors.title} className="mt-1" />
                </div>

                <div className="sm:col-span-3">
                    <InputLabel htmlFor="assignee" value="Assignee" />
                    <TextInput
                        id="assignee"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.assignee}
                        onChange={(e) => setData('assignee', e.target.value)}
                        placeholder="Optional"
                    />
                    <InputError message={errors.assignee} className="mt-1" />
                </div>

                <div className="sm:col-span-2">
                    <InputLabel htmlFor="story_points" value="Points" />
                    <TextInput
                        id="story_points"
                        type="number"
                        min="1"
                        className="mt-1 block w-full"
                        value={data.story_points}
                        onChange={(e) => setData('story_points', e.target.value)}
                        required
                    />
                    <InputError message={errors.story_points} className="mt-1" />
                </div>

                <div className="flex items-end gap-2 sm:col-span-3">
                    <PrimaryButton disabled={processing}>Add Task</PrimaryButton>
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="rounded-md px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
}
