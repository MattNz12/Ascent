import React, { useState, useEffect } from 'react';
import { V_GRADES } from '../constants';
import { Climb, ClimbStatus } from '../types';
import { CameraIcon } from './Icons';

interface ClimbFormProps {
  onAddClimb: (climb: Omit<Climb, 'id'>) => void;
  onUpdateClimb: (climb: Climb) => void;
  onCancel: () => void;
  climbToEdit?: Climb | null;
}

const ClimbForm: React.FC<ClimbFormProps> = ({ onAddClimb, onUpdateClimb, onCancel, climbToEdit }) => {
  const [gym, setGym] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [grade, setGrade] = useState(V_GRADES[0]);
  const [status, setStatus] = useState<ClimbStatus>(ClimbStatus.Project);
  const [attempts, setAttempts] = useState(1);
  const [notes, setNotes] = useState('');
  const [media, setMedia] = useState<string | undefined>();
  const [mediaName, setMediaName] = useState('');

  const isEditing = !!climbToEdit;

  const resetForm = () => {
    setGym('');
    setDate(new Date().toISOString().split('T')[0]);
    setGrade(V_GRADES[0]);
    setStatus(ClimbStatus.Project);
    setAttempts(1);
    setNotes('');
    setMedia(undefined);
    setMediaName('');
  };

  useEffect(() => {
    if (climbToEdit) {
      setGym(climbToEdit.gym);
      setDate(climbToEdit.date);
      setGrade(climbToEdit.grade);
      setStatus(climbToEdit.status);
      setAttempts(climbToEdit.attempts);
      setNotes(climbToEdit.notes || '');
      setMedia(climbToEdit.media);
      setMediaName(climbToEdit.media ? 'Existing media attached' : '');
    } else {
      resetForm();
    }
  }, [climbToEdit]);

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setMediaName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setMedia(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      onUpdateClimb({
        id: climbToEdit.id,
        gym,
        date,
        grade,
        status,
        notes,
        media,
        attempts,
      });
    } else {
      onAddClimb({
        gym,
        date,
        grade,
        status,
        notes,
        media,
        attempts,
      });
    }
    resetForm();
  };

  return (
    <div className="bg-primary-900 p-6 rounded-xl shadow-2xl mb-8 max-w-2xl mx-auto border border-primary-700">
      <h2 className="text-2xl font-bold text-center mb-6 text-white">{isEditing ? 'Edit Climb' : 'Log a New Climb'}</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="gym" className="block text-sm font-medium text-primary-300 mb-1">Gym / Location</label>
          <input
            type="text"
            id="gym"
            value={gym}
            onChange={(e) => setGym(e.target.value)}
            required
            className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
            placeholder="e.g., Summit Bouldering"
          />
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-primary-300 mb-1">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
          />
        </div>
        <div>
          <label htmlFor="grade" className="block text-sm font-medium text-primary-300 mb-1">Grade</label>
          <select
            id="grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
          >
            {V_GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-primary-300 mb-1">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as ClimbStatus)}
            className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
          >
            <option value={ClimbStatus.Project}>Project</option>
            <option value={ClimbStatus.Sent}>Sent</option>
          </select>
        </div>
        <div>
          <label htmlFor="attempts" className="block text-sm font-medium text-primary-300 mb-1">Attempts</label>
          <input
            type="number"
            id="attempts"
            value={attempts}
            onChange={(e) => setAttempts(Math.max(1, parseInt(e.target.value, 10)))}
            min="1"
            required
            className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="notes" className="block text-sm font-medium text-primary-300 mb-1">Notes / Beta</label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition"
            placeholder="e.g., Crux is the gaston move to the sloper..."
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="media-upload" className="block text-sm font-medium text-primary-300 mb-1">Photo / Video</label>
          <label htmlFor="media-upload" className="w-full flex items-center gap-3 cursor-pointer bg-primary-800 border border-primary-700 text-primary-400 rounded-md p-2.5 hover:bg-primary-700 transition">
            <CameraIcon className="w-6 h-6 text-primary-500" />
            <span>{mediaName || "Upload a file"}</span>
          </label>
          <input
            id="media-upload"
            type="file"
            accept="image/*,video/*"
            onChange={handleMediaChange}
            className="hidden"
          />
        </div>
        <div className="md:col-span-2 flex justify-end gap-4 mt-2">
          <button type="button" onClick={onCancel} className="px-6 py-2.5 font-semibold text-primary-200 bg-primary-700 rounded-lg hover:bg-primary-600 transition-colors">
            Cancel
          </button>
          <button type="submit" className="px-6 py-2.5 font-semibold text-white bg-accent-500 rounded-lg shadow-lg hover:bg-accent-600 transition-colors">
            {isEditing ? 'Save Changes' : 'Add Climb'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClimbForm;