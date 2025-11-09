import React from 'react';
import { WorkoutPlan } from '../types';
import { TrashIcon, CalendarIcon } from './Icons';

interface WorkoutPlanCardProps {
  plan: WorkoutPlan;
  onDelete: (id: string) => void;
  onToggleItem: (planId: string, itemId: string) => void;
}

const WorkoutPlanCard: React.FC<WorkoutPlanCardProps> = ({ plan, onDelete, onToggleItem }) => {

  const progress = plan.items.length > 0
    ? (plan.items.filter(item => item.completed).length / plan.items.length) * 100
    : 0;

  return (
    <div className="bg-primary-900 rounded-xl overflow-hidden shadow-lg border border-primary-800 relative group transition-all hover:border-accent-500/50">
      <div className="absolute top-4 right-4 z-10">
        <button onClick={() => onDelete(plan.id)} className="p-2 bg-primary-800/50 rounded-full text-primary-400 hover:bg-red-500/80 hover:text-white transition-all opacity-0 group-hover:opacity-100">
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 text-sm text-primary-400">
                <CalendarIcon className="w-4 h-4"/>
                <span>{new Date(plan.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</span>
              </div>
              <h3 className="text-xl font-bold text-white mt-1">{plan.title}</h3>
            </div>
        </div>
        
        <div className="mt-4 space-y-3">
          {plan.items.map(item => (
            <label key={item.id} className="flex items-center gap-3 p-3 bg-primary-800/50 rounded-lg cursor-pointer hover:bg-primary-800 transition">
              <input 
                type="checkbox"
                checked={item.completed}
                onChange={() => onToggleItem(plan.id, item.id)}
                className="w-5 h-5 rounded bg-primary-700 border-primary-600 text-accent-500 focus:ring-accent-500"
              />
              <div className="flex-1">
                <span className={`font-semibold ${item.completed ? 'text-primary-400 line-through' : 'text-primary-100'}`}>{item.type}</span>
                <p className={`text-sm ${item.completed ? 'text-primary-500 line-through' : 'text-primary-300'}`}>{item.description}</p>
              </div>
            </label>
          ))}
        </div>

        {plan.items.length > 0 && (
          <div className="mt-4">
            <div className="flex justify-between mb-1">
              <span className="text-xs font-medium text-primary-400">Progress</span>
              <span className="text-xs font-medium text-primary-400">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-primary-800 rounded-full h-2">
              <div className="bg-accent-500 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default WorkoutPlanCard;
