import React from 'react';
import { Climb, ClimbStatus } from '../types';
import { TrashIcon, PencilIcon } from './Icons';

interface ClimbCardProps {
  climb: Climb;
  onDelete: (id: string) => void;
  onEdit: (climb: Climb) => void;
}

const ClimbCard: React.FC<ClimbCardProps> = ({ climb, onDelete, onEdit }) => {
  const isSent = climb.status === ClimbStatus.Sent;

  return (
    <div className="bg-primary-900 rounded-xl overflow-hidden shadow-lg border border-primary-800 relative group transition-all hover:border-accent-500/50">
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button onClick={() => onEdit(climb)} className="p-2 bg-primary-800/50 rounded-full text-primary-400 hover:bg-accent-500/80 hover:text-white transition-all opacity-0 group-hover:opacity-100">
            <PencilIcon className="w-5 h-5" />
        </button>
        <button onClick={() => onDelete(climb.id)} className="p-2 bg-primary-800/50 rounded-full text-primary-400 hover:bg-red-500/80 hover:text-white transition-all opacity-0 group-hover:opacity-100">
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>

      {climb.media && (
        <div className="w-full h-48 bg-primary-800 overflow-hidden">
          <img src={climb.media} alt={climb.gym} className="w-full h-full object-cover" />
        </div>
      )}
      
      <div className="p-5">
        <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-primary-400">{new Date(climb.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
              <h3 className="text-xl font-bold text-white mt-1">{climb.gym}</h3>
            </div>
            <div 
              className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${isSent ? 'bg-green-500' : 'bg-yellow-500'}`}>
              {climb.status}
            </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-center">
            <div>
                <p className="text-xs text-primary-500 uppercase font-semibold">Grade</p>
                <p className="text-2xl font-black text-accent-500">{climb.grade}</p>
            </div>
             <div>
                <p className="text-xs text-primary-500 uppercase font-semibold">Attempts</p>
                <p className="text-2xl font-bold text-primary-200">{climb.attempts}</p>
            </div>
        </div>

        {climb.notes && (
          <div className="mt-4 pt-4 border-t border-primary-800">
            <p className="text-sm text-primary-300 italic">"{climb.notes}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClimbCard;