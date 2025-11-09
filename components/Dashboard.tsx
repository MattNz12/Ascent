import React, { useMemo } from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Climb, ClimbStatus } from '../types';
import { V_GRADES } from '../constants';
import { ChartBarIcon, StarIcon, MountainIcon, ClockIcon } from './Icons';

// Access Tailwind config from the window object for chart colors
declare global {
  interface Window {
    tailwind: {
      config: {
        theme: {
          extend: {
            colors: any;
          }
        }
      }
    };
  }
}
const themeColors = window.tailwind.config.theme.extend.colors;


interface DashboardProps {
  climbs: Climb[];
}

const RecentActivityCard: React.FC<{climbs: Climb[]}> = ({ climbs }) => {
    const latestClimb = useMemo(() => {
        if (!climbs || climbs.length === 0) return null;
        return [...climbs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
    }, [climbs]);

    if (!latestClimb) {
        return null;
    }
    
    const cardStyle = latestClimb.media
        ? { backgroundImage: `linear-gradient(rgba(10, 14, 20, 0.7), rgba(10, 14, 20, 0.7)), url(${latestClimb.media})`, backgroundSize: 'cover', backgroundPosition: 'center' }
        : { background: `linear-gradient(to right, ${themeColors.primary[800]}, ${themeColors.primary[900]})` };

    return (
        <div className="rounded-xl overflow-hidden shadow-lg mb-6 text-white border border-primary-700" style={cardStyle}>
            <div className="p-5 flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-800 rounded-lg flex-shrink-0 border-2 border-primary-700">
                    {latestClimb.media && <img src={latestClimb.media} alt={latestClimb.gym} className="w-full h-full object-cover rounded-md" />}
                </div>
                <div>
                    <p className="font-bold text-lg">
                       {latestClimb.status === ClimbStatus.Sent ? 'Sent ' : 'Projected '} 
                       {latestClimb.grade}
                    </p>
                    <p className="text-sm text-primary-300">at {latestClimb.gym}</p>
                </div>
            </div>
        </div>
    );
};

const GradeProgressionChart: React.FC<{ climbs: Climb[] }> = ({ climbs }) => {
    const chartData = useMemo(() => {
        const sentClimbs = climbs.filter(c => c.status === ClimbStatus.Sent);
        
        const months = Array.from({ length: 6 }, (_, i) => {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            return {
                key: `${d.getFullYear()}-${d.getMonth()}`,
                name: d.toLocaleString('default', { month: 'short' }),
                sends: 0,
                maxGradeIndex: -1
            };
        }).reverse();

        sentClimbs.forEach(climb => {
            const date = new Date(climb.date);
            const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
            const gradeIndex = V_GRADES.indexOf(climb.grade);
            
            const monthData = months.find(m => m.key === monthKey);
            if (monthData) {
                monthData.sends += 1;
                if (gradeIndex > monthData.maxGradeIndex) {
                    monthData.maxGradeIndex = gradeIndex;
                }
            }
        });

        return months.map(m => ({
            name: m.name,
            'Sends': m.sends,
            'Highest Grade': m.maxGradeIndex,
        }));
    }, [climbs]);
    
    if (climbs.filter(c => c.status === ClimbStatus.Sent).length === 0) {
        return (
             <div className="h-64 flex items-center justify-center text-primary-500 text-center">
                <p>Log some sends to see your grade progression here!</p>
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={250}>
            <ComposedChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={themeColors.primary[700]} />
                <XAxis dataKey="name" stroke={themeColors.primary[400]} fontSize={12} />
                <YAxis yAxisId="left" allowDecimals={false} stroke={themeColors.primary[400]} fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke={themeColors.accent[500]} fontSize={12} allowDecimals={false} domain={[-1, V_GRADES.length -1]} tickFormatter={(tick) => V_GRADES[tick] || ''}/>
                <Tooltip
                    contentStyle={{ backgroundColor: themeColors.primary[950], borderColor: themeColors.primary[700] }}
                    cursor={{ fill: 'rgba(245, 158, 11, 0.1)' }}
                    formatter={(value, name, props) => {
                        if (name === 'Highest Grade' && typeof value === 'number' && value >= 0) {
                            return V_GRADES[value];
                        }
                        return value;
                    }}
                />
                <Legend wrapperStyle={{fontSize: "14px"}}/>
                <Bar yAxisId="left" dataKey="Sends" fill={themeColors.primary[500]} name="Sends" barSize={20} />
                <Line yAxisId="right" type="monotone" dataKey="Highest Grade" stroke={themeColors.accent[500]} strokeWidth={2} name="Max Grade"/>
            </ComposedChart>
        </ResponsiveContainer>
    );
};

interface AchievementBadgeProps {
    icon: React.ReactNode;
    label: string;
    achieved: boolean;
    description: string;
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({ icon, label, achieved, description }) => (
    <div className={`relative group flex flex-col items-center gap-2 text-center transition-opacity ${achieved ? 'opacity-100' : 'opacity-30'}`}>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${achieved ? 'bg-accent-500/10 border-accent-500' : 'bg-primary-800 border-primary-700'}`}>
            <div className={`text-3xl ${achieved ? 'text-accent-500' : 'text-primary-500'}`}>{icon}</div>
        </div>
        <p className="text-xs font-semibold">{label}</p>
        <div className="absolute bottom-full mb-2 w-48 p-2 bg-primary-800 text-primary-200 text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity invisible group-hover:visible z-10 pointer-events-none">
            {description}
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-primary-800"></div>
        </div>
    </div>
);


const AchievementBadges: React.FC<{climbs: Climb[]}> = ({ climbs }) => {
    const achievements = useMemo(() => {
        const sentClimbs = climbs.filter(c => c.status === ClimbStatus.Sent);
        const uniqueGyms = new Set(climbs.map(c => c.gym));
        
        return {
            firstV5: sentClimbs.some(c => V_GRADES.indexOf(c.grade) >= 5),
            hundredClimbs: climbs.length >= 100,
            gymExplorer: uniqueGyms.size >= 3
        };
    }, [climbs]);

    return (
        <div className="bg-primary-900 p-6 rounded-xl shadow-lg border border-primary-700 mb-6">
            <h3 className="font-bold text-xl mb-4 text-white">Achievement Badges</h3>
            <div className="flex justify-around">
                <AchievementBadge 
                    icon={<span className="font-black">V5</span>} 
                    label="First V5 Send" 
                    achieved={achievements.firstV5}
                    description="Successfully send a boulder problem graded V5 or higher."
                />
                <AchievementBadge 
                    icon={<ChartBarIcon className="w-8 h-8"/>} 
                    label="100 Climbs Logged" 
                    achieved={achievements.hundredClimbs}
                    description="Log a total of 100 climbs, including both projects and sends."
                />
                <AchievementBadge 
                    icon={<StarIcon className="w-8 h-8"/>} 
                    label="New Gym Explorer" 
                    achieved={achievements.gymExplorer}
                    description="Log climbs at 3 or more different gyms or locations."
                />
            </div>
        </div>
    );
}

const CurrentProjects: React.FC<{climbs: Climb[]}> = ({ climbs }) => {
    const projects = useMemo(() => {
        const projectMap = new Map<string, Climb>();
        // Get the latest log for each unique project (gym + grade + notes)
        climbs.filter(c => c.status === ClimbStatus.Project).forEach(climb => {
            const key = `${climb.gym}-${climb.grade}-${climb.notes || ''}`;
            if (!projectMap.has(key) || new Date(climb.date) > new Date(projectMap.get(key)!.date)) {
                projectMap.set(key, climb);
            }
        });
        return Array.from(projectMap.values());
    }, [climbs]);

    if(projects.length === 0) return null;

    return (
        <div className="bg-primary-900 p-6 rounded-xl shadow-lg border border-primary-700">
            <h3 className="font-bold text-xl mb-4 text-white">Current Projects</h3>
            <div className="space-y-4">
                {projects.map(project => (
                    <div key={project.id} className="flex justify-between items-center bg-primary-800/50 p-3 rounded-lg">
                        <div>
                            <p className="font-bold text-white">{project.grade}</p>
                            <p className="text-sm text-primary-400">{project.gym}</p>
                        </div>
                        <div className="text-right">
                           <p className="font-bold text-primary-200">{project.attempts}</p>
                           <p className="text-xs text-primary-500">Attempts</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ climbs }) => {
    return (
        <div className="space-y-6">
            <RecentActivityCard climbs={climbs} />
            <div className="bg-primary-900 p-4 sm:p-6 rounded-xl shadow-lg border border-primary-700">
                <h3 className="font-bold text-xl mb-2 text-white">Grade Progression</h3>
                <GradeProgressionChart climbs={climbs} />
            </div>
            <AchievementBadges climbs={climbs} />
            <CurrentProjects climbs={climbs} />
        </div>
    );
};

export default Dashboard;