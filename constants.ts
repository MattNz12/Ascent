export const V_GRADES = [
  'V0', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'V9', 'V10', 
  'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17'
];

export const WORKOUT_TEMPLATES = [
  {
    title: 'Power Endurance',
    items: [
      { type: 'Warm-up', description: '10-15 min dynamic stretching, jumping jacks' },
      { type: 'Boulder', description: '4x4s on a slightly overhanging wall' },
      { type: 'Boulder', description: 'Lap climbing on an auto-belay or circuit board' },
      { type: 'Cool-down', description: '10 min static stretching for forearms, shoulders, and hips' },
    ],
  },
  {
    title: 'Strength & Power',
    items: [
      { type: 'Warm-up', description: '15 min warm-up, including easy traversing' },
      { type: 'Hangboard', description: 'Max hangs: 7s on, 53s off, 3-5 sets' },
      { type: 'Campus', description: 'Campus board ladders, focusing on explosive movement' },
      { type: 'Boulder', description: 'Limit bouldering: work on 1-3 hard projects for 45 mins' },
      { type: 'Cool-down', description: '5-10 min light stretching' },
    ],
  },
  {
    title: 'Technique & Movement',
    items: [
      { type: 'Warm-up', description: '15 min, focus on mobility' },
      { type: 'Boulder', description: 'Quiet Feet drill: climb easy boulders without making noise' },
      { type: 'Boulder', description: 'No-adjust drill: place hand/foot and do not readjust' },
      { type: 'Boulder', description: 'Slab practice: focus on balance and weight shifting' },
      { type: 'Cool-down', description: '10 min static stretching' },
    ],
  },
// Fix: Add 'as const' to ensure the `type` property is inferred as a literal type, not a string, resolving the type incompatibility.
] as const;
