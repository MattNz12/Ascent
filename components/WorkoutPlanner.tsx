import React, { useState, useMemo } from 'react';
import { WorkoutPlan, WorkoutItem } from '../types';
import { WORKOUT_TEMPLATES } from '../constants';
import WorkoutPlanForm from './WorkoutPlanForm';
import WorkoutPlanCard from './WorkoutPlanCard';
import { PlusIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface WorkoutPlannerProps {
  plans: WorkoutPlan[];
  onAddPlan: (plan: Omit<WorkoutPlan, 'id'>) => void;
  onDeletePlan: (id: string) => void;
  onToggleItem: (planId: string, itemId: string) => void;
}

const getStartOfWeek = (date: Date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
  return new Date(d.setDate(diff));
};

const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const isSameDay = (d1: Date, d2: Date) =>
  d1.getFullYear() === d2.getFullYear() &&
  d1.getMonth() === d2.getMonth() &&
  d1.getDate() === d2.getDate();

const WorkoutPlanner: React.FC<WorkoutPlannerProps> = ({ plans, onAddPlan, onDeletePlan, onToggleItem }) => {
  const [view, setView] = useState<'calendar' | 'selectTemplate' | 'form' | 'detail'>('calendar');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [initialFormData, setInitialFormData] = useState<{ title: string; items: Omit<WorkoutItem, 'id' | 'completed'>[] } | undefined>(undefined);
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlan | null>(null);

  const startOfWeek = useMemo(() => {
    const start = getStartOfWeek(currentDate);
    start.setHours(0, 0, 0, 0);
    return start;
  }, [currentDate]);

  const weekDates = useMemo(() => Array.from({ length: 7 }).map((_, i) => addDays(startOfWeek, i)), [startOfWeek]);

  const plansByDate = useMemo(() => {
    return plans.reduce((acc, plan) => {
      const planDate = new Date(plan.date);
      planDate.setMinutes(planDate.getMinutes() + planDate.getTimezoneOffset());
      const key = planDate.toISOString().split('T')[0];
      acc[key] = plan;
      return acc;
    }, {} as Record<string, WorkoutPlan>);
  }, [plans]);

  const handleStartPlanning = (date: Date) => {
    setSelectedDate(date.toISOString().split('T')[0]);
    setView('selectTemplate');
  };

  const handleSelectTemplate = (template?: { title: string; items: Omit<WorkoutItem, 'id' | 'completed'>[] }) => {
    setInitialFormData(template);
    setView('form');
  };

  const handleAddPlanWrapper = (plan: Omit<WorkoutPlan, 'id'>) => {
    onAddPlan(plan);
    setView('calendar');
    setInitialFormData(undefined);
    setSelectedDate(null);
  };

  const handleViewDetails = (plan: WorkoutPlan) => {
    setSelectedPlan(plan);
    setView('detail');
  };
  
  const handleBackToCalendar = () => {
    setSelectedPlan(null);
    setView('calendar');
  }

  if (view === 'detail' && selectedPlan) {
    return (
      <div>
        <button onClick={handleBackToCalendar} className="mb-4 px-4 py-2 font-semibold text-primary-200 bg-primary-800 rounded-lg hover:bg-primary-700 transition-colors">
            &larr; Back to Calendar
        </button>
        <WorkoutPlanCard plan={selectedPlan} onDelete={onDeletePlan} onToggleItem={onToggleItem} />
      </div>
    );
  }

  if (view === 'selectTemplate' && selectedDate) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">New Plan for {new Date(selectedDate).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
              <p className="text-primary-400">Choose a template or start from scratch.</p>
            </div>
            <button onClick={() => setView('calendar')} className="px-4 py-2 font-semibold text-primary-200 bg-primary-800 rounded-lg hover:bg-primary-700">Cancel</button>
        </div>
        <div className="space-y-4">
          {WORKOUT_TEMPLATES.map(template => (
            // Fix: Create a mutable copy of the readonly template object before passing it to handleSelectTemplate, as the original is readonly due to 'as const' and the handler expects a mutable type.
            <div key={template.title} onClick={() => handleSelectTemplate({ title: template.title, items: template.items.map(item => ({ ...item })) })} className="bg-primary-900 p-4 rounded-xl border border-primary-800 hover:border-accent-500 cursor-pointer transition">
              <h3 className="font-bold text-lg text-white">{template.title}</h3>
              <p className="text-sm text-primary-400">{template.items.map(i => i.type).join(', ')}</p>
            </div>
          ))}
          <div onClick={() => handleSelectTemplate(undefined)} className="bg-primary-900 p-4 rounded-xl border border-dashed border-primary-700 hover:border-accent-500 cursor-pointer transition text-center">
            <h3 className="font-bold text-lg text-white">Custom Plan</h3>
            <p className="text-sm text-primary-400">Start with a blank canvas.</p>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'form' && selectedDate) {
    return (
      <WorkoutPlanForm
        onAddPlan={handleAddPlanWrapper}
        onCancel={() => setView('calendar')}
        planDate={selectedDate}
        initialData={initialFormData}
      />
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => setCurrentDate(addDays(currentDate, -7))} className="p-2 rounded-full hover:bg-primary-800 transition"><ChevronLeftIcon className="w-6 h-6" /></button>
        <div className="text-center">
            <h2 className="text-xl font-bold">{startOfWeek.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
            <p className="text-sm text-primary-400">
                {startOfWeek.toLocaleDateString(undefined, { day: 'numeric' })} - {addDays(startOfWeek, 6).toLocaleDateString(undefined, { day: 'numeric' })}
            </p>
        </div>
        <button onClick={() => setCurrentDate(addDays(currentDate, 7))} className="p-2 rounded-full hover:bg-primary-800 transition"><ChevronRightIcon className="w-6 h-6" /></button>
      </div>
       <button onClick={() => setCurrentDate(new Date())} className="block mx-auto mb-4 px-4 py-2 text-sm font-semibold text-primary-200 bg-primary-800 rounded-lg hover:bg-primary-700 transition-colors">
            Go to Today
        </button>

      <div className="grid grid-cols-7 gap-1 md:gap-2 text-center text-xs md:text-sm">
        {weekDates.map(date => (
          <div key={date.toISOString()} className="font-semibold text-primary-400">{date.toLocaleDateString(undefined, { weekday: 'short' })}</div>
        ))}
        {weekDates.map(date => {
          const plan = plansByDate[date.toISOString().split('T')[0]];
          const isToday = isSameDay(date, new Date());
          return (
            <div key={date.toISOString()} className={`h-28 md:h-36 rounded-lg border flex flex-col p-1.5 md:p-2 ${isToday ? 'border-accent-500' : 'border-primary-800'} bg-primary-900`}>
              <span className={`font-bold ${isToday ? 'text-accent-500' : ''}`}>{date.getDate()}</span>
              <div className="flex-grow mt-1 overflow-hidden">
                {plan ? (
                  <div onClick={() => handleViewDetails(plan)} className="bg-primary-800/70 p-1.5 rounded-md h-full text-left cursor-pointer hover:bg-primary-800 transition">
                    <p className="font-bold text-white text-xs truncate">{plan.title}</p>
                    <p className="text-primary-400 text-[10px] hidden md:block">{plan.items.length} exercises</p>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <button onClick={() => handleStartPlanning(date)} className="w-8 h-8 rounded-full bg-primary-800/50 text-primary-400 hover:bg-accent-500 hover:text-white transition flex items-center justify-center">
                      <PlusIcon className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkoutPlanner;