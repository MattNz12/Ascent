import React, { useState } from 'react';
import { WorkoutPlan, WorkoutItem } from '../types';
import { PlusIcon, TrashIcon } from './Icons';

interface WorkoutPlanFormProps {
    onAddPlan: (plan: Omit<WorkoutPlan, 'id'>) => void;
    onCancel: () => void;
    planDate: string;
    initialData?: { title: string; items: Omit<WorkoutItem, 'id' | 'completed'>[] };
}

const WorkoutPlanForm: React.FC<WorkoutPlanFormProps> = ({ onAddPlan, onCancel, planDate, initialData }) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [date, setDate] = useState(planDate);
    const [items, setItems] = useState<Omit<WorkoutItem, 'id' | 'completed'>[]>(initialData?.items || []);

    const workoutTypes: WorkoutItem['type'][] = ['Warm-up', 'Boulder', 'Hangboard', 'Campus', 'Cool-down', 'Other'];

    const handleAddItem = () => {
        setItems([...items, { type: 'Boulder', description: '' }]);
    };

    const handleRemoveItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const handleItemChange = (index: number, field: 'type' | 'description', value: string) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        setItems(newItems);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newPlan = {
            title,
            date,
            items: items.map(item => ({ ...item, id: new Date().toISOString() + Math.random(), completed: false }))
        };
        onAddPlan(newPlan);
    };

    return (
        <div className="bg-primary-900 p-6 rounded-xl shadow-2xl mb-8 max-w-2xl mx-auto border border-primary-700">
            <h2 className="text-2xl font-bold text-center mb-6 text-white">Plan a New Workout</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="plan-title" className="block text-sm font-medium text-primary-300 mb-1">Plan Title</label>
                    <input
                        type="text"
                        id="plan-title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
                        placeholder="e.g., Power Endurance Session"
                    />
                </div>

                <div>
                    <label htmlFor="plan-date" className="block text-sm font-medium text-primary-300 mb-1">Date</label>
                    <input
                        type="date"
                        id="plan-date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
                    />
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-primary-200 mb-2">Exercises</h3>
                    <div className="space-y-4">
                        {items.map((item, index) => (
                            <div key={index} className="flex items-center gap-2 p-2 bg-primary-800/50 rounded-md">
                                <select 
                                    value={item.type}
                                    onChange={e => handleItemChange(index, 'type', e.target.value)}
                                    className="bg-primary-700 border border-primary-600 text-white rounded-md p-2 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition">
                                    {workoutTypes.map(type => <option key={type} value={type}>{type}</option>)}
                                </select>
                                <input
                                    type="text"
                                    value={item.description}
                                    onChange={e => handleItemChange(index, 'description', e.target.value)}
                                    required
                                    className="flex-grow bg-primary-800 border border-primary-700 text-white rounded-md p-2 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
                                    placeholder="e.g., 4x4s on the spray wall"
                                />
                                <button type="button" onClick={() => handleRemoveItem(index)} className="p-2 text-primary-400 hover:text-red-500 transition">
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                     <button type="button" onClick={handleAddItem} className="mt-4 flex items-center gap-2 px-3 py-2 text-sm font-semibold text-accent-500 bg-primary-800 rounded-lg hover:bg-primary-700 transition-colors">
                        <PlusIcon className="w-4 h-4" />
                        Add Exercise
                    </button>
                </div>


                <div className="flex justify-end gap-4 pt-4 border-t border-primary-800">
                    <button type="button" onClick={onCancel} className="px-6 py-2.5 font-semibold text-primary-200 bg-primary-700 rounded-lg hover:bg-primary-600 transition-colors">
                        Cancel
                    </button>
                    <button type="submit" className="px-6 py-2.5 font-semibold text-white bg-accent-500 rounded-lg shadow-lg hover:bg-accent-600 transition-colors">
                        Save Plan
                    </button>
                </div>
            </form>
        </div>
    );
};

export default WorkoutPlanForm;