import React from 'react';
import { Climb } from '../types';
import ClimbCard from './ClimbCard';

interface ClimbLogProps {
  climbs: Climb[];
  onDeleteClimb: (id: string) => void;
  onEditClimb: (climb: Climb) => void;
}

const ClimbLog: React.FC<ClimbLogProps> = ({ climbs, onDeleteClimb, onEditClimb }) => {
  if (climbs.length === 0) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold mb-2">No Climbs Logged Yet</h2>
        <p className="text-primary-400">Time to hit the gym and log your first ascent!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-8">Timeline</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {climbs.map((climb) => (
          <ClimbCard key={climb.id} climb={climb} onDelete={onDeleteClimb} onEdit={onEditClimb} />
        ))}
      </div>
    </div>
  );
};

export default ClimbLog;