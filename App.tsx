import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Climb, WorkoutPlan, UserProfile } from './types';
import ClimbForm from './components/ClimbForm';
import ClimbLog from './components/ClimbLog';
import Dashboard from './components/Dashboard';
import WorkoutPlanner from './components/WorkoutPlanner';
import Profile from './components/Profile';
import { HomeIcon, ClockIcon, ListBulletIcon, UserIcon, ClipboardIcon, AscentLogo } from './components/Icons';

type View = 'dashboard' | 'log' | 'timeline' | 'plan' | 'profile';

const App: React.FC = () => {
  const [climbs, setClimbs] = useState<Climb[]>([]);
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>([]);
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    memberSince: 2024,
    about: 'Boulderer | Explorer | Coffee Enthusiast\nTracking my progress one climb at a time. Trying to push my limits and explore new gyms.'
  });
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [editingClimb, setEditingClimb] = useState<Climb | null>(null);

  useEffect(() => {
    try {
      const storedClimbs = localStorage.getItem('ascend_climbs');
      if (storedClimbs) setClimbs(JSON.parse(storedClimbs));
      
      const storedPlans = localStorage.getItem('ascend_plans');
      if (storedPlans) setWorkoutPlans(JSON.parse(storedPlans));

      const storedProfile = localStorage.getItem('ascend_profile');
      if (storedProfile) setProfile(JSON.parse(storedProfile));

    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
        localStorage.setItem('ascend_climbs', JSON.stringify(climbs));
    } catch (error) {
        console.error("Failed to save climbs to localStorage", error);
    }
  }, [climbs]);

  useEffect(() => {
    try {
        localStorage.setItem('ascend_plans', JSON.stringify(workoutPlans));
    } catch (error) {
        console.error("Failed to save plans to localStorage", error);
    }
  }, [workoutPlans]);

  useEffect(() => {
    try {
        localStorage.setItem('ascend_profile', JSON.stringify(profile));
    } catch (error) {
        console.error("Failed to save profile to localStorage", error);
    }
  }, [profile]);


  const handleAddClimb = useCallback((climbData: Omit<Climb, 'id'>) => {
    const newClimb = { ...climbData, id: new Date().toISOString() };
    setClimbs(prevClimbs => [newClimb, ...prevClimbs]);
    setActiveView('timeline');
  }, []);

  const handleUpdateClimb = useCallback((updatedClimb: Climb) => {
    setClimbs(prevClimbs => prevClimbs.map(c => c.id === updatedClimb.id ? updatedClimb : c));
    setEditingClimb(null);
    setActiveView('timeline');
  }, []);
  
  const handleDeleteClimb = useCallback((id: string) => {
    setClimbs(prevClimbs => prevClimbs.filter(climb => climb.id !== id));
  }, []);

  const handleStartEditClimb = useCallback((climb: Climb) => {
    setEditingClimb(climb);
    setActiveView('log');
  }, []);

  const handleCancelLog = useCallback(() => {
      setEditingClimb(null);
      setActiveView('dashboard');
  }, []);

  const handleAddWorkoutPlan = useCallback((planData: Omit<WorkoutPlan, 'id'>) => {
    const newPlan = { ...planData, id: new Date().toISOString() };
    setWorkoutPlans(prevPlans => [newPlan, ...prevPlans].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  }, []);

  const handleDeleteWorkoutPlan = useCallback((id: string) => {
    setWorkoutPlans(prevPlans => prevPlans.filter(plan => plan.id !== id));
  }, []);

  const handleToggleWorkoutItem = useCallback((planId: string, itemId: string) => {
    setWorkoutPlans(prevPlans => prevPlans.map(plan => {
      if (plan.id === planId) {
        return {
          ...plan,
          items: plan.items.map(item => {
            if (item.id === itemId) {
              return { ...item, completed: !item.completed };
            }
            return item;
          })
        };
      }
      return plan;
    }));
  }, []);

  const handleUpdateProfile = useCallback((newProfile: UserProfile) => {
    setProfile(newProfile);
  }, []);

  const sortedClimbs = useMemo(() => {
    return [...climbs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [climbs]);
  
  const sortedPlans = useMemo(() => {
    return [...workoutPlans].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [workoutPlans]);


  const Header = () => (
    <header className="flex justify-center items-center p-4">
        <AscentLogo className="w-64 h-auto" />
    </header>
  );

  const BottomNav = () => {
    const NavItem = ({ icon, label, isActive, onClick, isCentral = false }: any) => {
      if (isCentral) {
        return (
          <button onClick={onClick} className="bg-accent-500 p-4 rounded-full text-white shadow-lg -mt-8 border-4 border-primary-950 hover:bg-accent-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-950 focus:ring-accent-500" aria-label="Log Climb">
            {icon}
          </button>
        )
      }
      return (
        <button onClick={onClick} className={`flex flex-col items-center justify-center w-16 h-14 gap-1 text-xs transition-colors ${isActive ? 'text-accent-500' : 'text-primary-400 hover:text-primary-200'}`}>
          {icon}
          <span>{label}</span>
        </button>
      );
    };

    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-primary-900/90 backdrop-blur-sm border-t border-primary-700 z-50">
            <nav className="flex justify-around items-center max-w-7xl mx-auto">
                <NavItem icon={<HomeIcon className="w-6 h-6" />} label="Dashboard" isActive={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
                <NavItem icon={<ListBulletIcon className="w-6 h-6" />} label="Timeline" isActive={activeView === 'timeline'} onClick={() => setActiveView('timeline')} />
                <NavItem
                    icon={<ClockIcon className="w-7 h-7" />}
                    isCentral
                    onClick={() => {
                      setEditingClimb(null);
                      setActiveView('log');
                    }}
                />
                <NavItem icon={<ClipboardIcon className="w-6 h-6" />} label="Plan" isActive={activeView === 'plan'} onClick={() => setActiveView('plan')} />
                <NavItem icon={<UserIcon className="w-6 h-6" />} label="Profile" isActive={activeView === 'profile'} onClick={() => setActiveView('profile')} />
            </nav>
        </footer>
    )
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard climbs={climbs} />;
      case 'log':
        return <ClimbForm onAddClimb={handleAddClimb} onUpdateClimb={handleUpdateClimb} onCancel={handleCancelLog} climbToEdit={editingClimb} />;
      case 'timeline':
        return <ClimbLog climbs={sortedClimbs} onDeleteClimb={handleDeleteClimb} onEditClimb={handleStartEditClimb} />;
      case 'plan':
        return <WorkoutPlanner plans={sortedPlans} onAddPlan={handleAddWorkoutPlan} onDeletePlan={handleDeleteWorkoutPlan} onToggleItem={handleToggleWorkoutItem} />;
      case 'profile':
        return <Profile climbs={climbs} profile={profile} onUpdateProfile={handleUpdateProfile} />;
      default:
        return <Dashboard climbs={climbs} />;
    }
  }

  return (
    <div className="min-h-screen bg-primary-950 text-primary-100 font-sans pb-24">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            {renderContent()}
        </main>
      </div>
      <BottomNav />
    </div>
  );
};

export default App;