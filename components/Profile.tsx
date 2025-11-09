import React, { useState, useMemo, useEffect } from 'react';
import { Climb, ClimbStatus, UserProfile } from '../types';
import { V_GRADES } from '../constants';
import { UserIcon, PencilIcon, FireIcon, CalendarIcon, ChartBarIcon, MapPinIcon, CheckIcon, ShareIcon } from './Icons';

interface ProfileProps {
  climbs: Climb[];
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

const StatCard: React.FC<{ icon: React.ReactNode; value: string | number; label: string; }> = ({ icon, value, label }) => (
  <div className="bg-primary-900 p-4 rounded-xl shadow-lg border border-primary-800 flex items-center gap-4">
    <div className="bg-primary-800 p-3 rounded-full text-accent-500">
      {icon}
    </div>
    <div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-primary-400">{label}</p>
    </div>
  </div>
);

const Profile: React.FC<ProfileProps> = ({ climbs, profile, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [showCopiedMessage, setShowCopiedMessage] = useState(false);


  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'memberSince' ? parseInt(value, 10) || new Date().getFullYear() : value }));
  };

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const stats = useMemo(() => {
    const totalClimbs = climbs.length;
    const totalSessions = new Set(climbs.map(c => c.date)).size;
    const sentClimbs = climbs.filter(c => c.status === ClimbStatus.Sent);
    const highestGradeSent = sentClimbs.length > 0
      ? V_GRADES[Math.max(...sentClimbs.map(c => V_GRADES.indexOf(c.grade)))]
      : 'N/A';
    
    const gymCounts = climbs.reduce((acc, climb) => {
        acc[climb.gym] = (acc[climb.gym] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const favoriteGym = Object.keys(gymCounts).length > 0 
        ? Object.entries(gymCounts).reduce((a, b) => a[1] > b[1] ? a : b)[0]
        : 'N/A';

    return { totalClimbs, totalSessions, highestGradeSent, favoriteGym };
  }, [climbs]);

  const handleShare = async () => {
    const shareableData = {
      name: profile.name,
      memberSince: profile.memberSince,
      about: profile.about,
      stats: stats,
    };
    const encodedData = btoa(JSON.stringify(shareableData));
    const url = `${window.location.origin}${window.location.pathname}?profile=${encodedData}`;

    try {
      await navigator.clipboard.writeText(url);
      setShowCopiedMessage(true);
      setTimeout(() => setShowCopiedMessage(false), 3000); // Hide message after 3 seconds
    } catch (err) {
      console.error('Failed to copy share link: ', err);
      alert('Could not copy link to clipboard.');
    }
  };


  const recentClimbs = useMemo(() => {
    return [...climbs]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [climbs]);

  const inputClass = "w-full bg-primary-800 border border-primary-700 text-white rounded-md p-2.5 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition";


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-primary-800 border-2 border-primary-700 rounded-full flex items-center justify-center">
                <UserIcon className="w-10 h-10 text-primary-400" />
            </div>
            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`${inputClass} text-3xl font-bold p-2`}
                  placeholder="Your Name"
                />
                 <div className="flex items-center gap-2">
                    <span className="text-primary-400">Member Since</span>
                    <input
                      type="number"
                      name="memberSince"
                      value={formData.memberSince}
                      onChange={handleInputChange}
                      className={`${inputClass} p-1 w-24`}
                      placeholder="Year"
                    />
                 </div>
              </div>
            ) : (
                <div>
                    <h2 className="text-3xl font-bold text-white">{profile.name}</h2>
                    <p className="text-primary-400">Member Since {profile.memberSince}</p>
                </div>
            )}
        </div>
        {isEditing ? (
            <div className="flex gap-2">
                <button onClick={handleSave} className="p-2 text-green-400 bg-primary-900 rounded-full border border-primary-800 hover:text-white hover:bg-green-500/80 transition">
                    <CheckIcon className="w-6 h-6" />
                </button>
                 <button onClick={handleCancel} className="px-4 py-2 text-sm font-semibold text-primary-200 bg-primary-800 rounded-lg hover:bg-primary-700 transition-colors">
                    Cancel
                </button>
            </div>
        ) : (
            <div className="flex items-center gap-2">
                {showCopiedMessage && <span className="text-sm text-green-400 transition-opacity duration-300">Link Copied!</span>}
                <button onClick={handleShare} className="p-2 text-primary-400 bg-primary-900 rounded-full border border-primary-800 hover:text-white hover:bg-primary-800 transition">
                    <ShareIcon className="w-6 h-6" />
                </button>
                <button onClick={() => setIsEditing(true)} className="p-2 text-primary-400 bg-primary-900 rounded-full border border-primary-800 hover:text-white hover:bg-primary-800 transition">
                    <PencilIcon className="w-6 h-6" />
                </button>
            </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard 
            icon={<FireIcon className="w-6 h-6" />}
            value={stats.totalClimbs}
            label="Total Climbs Logged"
        />
        <StatCard 
            icon={<CalendarIcon className="w-6 h-6" />}
            value={stats.totalSessions}
            label="Total Sessions"
        />
        <StatCard 
            icon={<ChartBarIcon className="w-6 h-6" />}
            value={stats.highestGradeSent}
            label="Highest Grade Sent"
        />
        <StatCard 
            icon={<MapPinIcon className="w-6 h-6" />}
            value={stats.favoriteGym}
            label="Favorite Gym"
        />
      </div>

      <div className="bg-primary-900 p-6 rounded-xl shadow-lg border border-primary-800">
        <h3 className="font-bold text-xl mb-4 text-white">Recent Climbs</h3>
        {recentClimbs.length > 0 ? (
          <div className="space-y-3">
            {recentClimbs.map(climb => (
              <div key={climb.id} className="flex items-center justify-between p-3 bg-primary-800/50 rounded-lg hover:bg-primary-800 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center font-black text-lg ${climb.status === ClimbStatus.Sent ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                    {climb.grade}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{climb.gym}</p>
                    <p className="text-sm text-primary-400">
                      {new Date(climb.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
                    </p>
                  </div>
                </div>
                 <div className={`px-2.5 py-1 rounded-full text-xs font-semibold ${climb.status === ClimbStatus.Sent ? 'bg-green-500/10 text-green-300' : 'bg-yellow-500/10 text-yellow-300'}`}>
                  {climb.status}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-primary-400 text-center py-4">
            Log your first climb to see your recent activity here.
          </p>
        )}
      </div>

      <div className="bg-primary-900 p-6 rounded-xl shadow-lg border border-primary-800">
        <h3 className="font-bold text-xl mb-4 text-white">About</h3>
        {isEditing ? (
            <textarea
                name="about"
                value={formData.about}
                onChange={handleInputChange}
                rows={4}
                className={inputClass}
                placeholder="Tell us about yourself..."
            />
        ) : (
            <p className="text-primary-300 whitespace-pre-wrap">
                {profile.about}
            </p>
        )}
      </div>
    </div>
  );
};

export default Profile;