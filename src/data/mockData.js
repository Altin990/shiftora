export const locations = [
  { id: 'loc1', name: 'Downtown — Main St' },
  { id: 'loc2', name: 'Uptown — 5th Ave' },
  { id: 'loc3', name: 'Westside — Harbor Blvd' },
];

export const employees = [
  { id: 'e1', name: 'Maria Santos',    role: 'Server',      hourlyRate: 18, hoursThisWeek: 38, burnout: 82, avatar: 'MS', phone: '+1 555-0101', active: true },
  { id: 'e2', name: 'James Okafor',   role: 'Bartender',   hourlyRate: 22, hoursThisWeek: 42, burnout: 71, avatar: 'JO', phone: '+1 555-0102', active: true },
  { id: 'e3', name: 'Priya Nair',     role: 'Host',        hourlyRate: 16, hoursThisWeek: 28, burnout: 34, avatar: 'PN', phone: '+1 555-0103', active: true },
  { id: 'e4', name: 'Carlos Reyes',   role: 'Cook',        hourlyRate: 20, hoursThisWeek: 45, burnout: 91, avatar: 'CR', phone: '+1 555-0104', active: true },
  { id: 'e5', name: 'Lily Chen',      role: 'Server',      hourlyRate: 18, hoursThisWeek: 32, burnout: 48, avatar: 'LC', phone: '+1 555-0105', active: true },
  { id: 'e6', name: 'Devon Williams', role: 'Bartender',   hourlyRate: 22, hoursThisWeek: 36, burnout: 59, avatar: 'DW', phone: '+1 555-0106', active: true },
  { id: 'e7', name: 'Aisha Malik',    role: 'Cook',        hourlyRate: 20, hoursThisWeek: 40, burnout: 66, avatar: 'AM', phone: '+1 555-0107', active: true },
  { id: 'e8', name: 'Tom Bergman',    role: 'Manager',     hourlyRate: 28, hoursThisWeek: 44, burnout: 55, avatar: 'TB', phone: '+1 555-0108', active: true },
];

export const shifts = [
  // Maria Santos
  { id: 's1',  employeeId: 'e1', day: 'Mon', start: 8,  end: 16, role: 'Server',    status: 'confirmed' },
  { id: 's2',  employeeId: 'e1', day: 'Tue', start: 8,  end: 16, role: 'Server',    status: 'confirmed' },
  { id: 's3',  employeeId: 'e1', day: 'Thu', start: 10, end: 18, role: 'Server',    status: 'confirmed' },
  { id: 's4',  employeeId: 'e1', day: 'Fri', start: 16, end: 23, role: 'Server',    status: 'confirmed' },
  // James Okafor
  { id: 's5',  employeeId: 'e2', day: 'Mon', start: 16, end: 23, role: 'Bartender', status: 'confirmed' },
  { id: 's6',  employeeId: 'e2', day: 'Wed', start: 16, end: 23, role: 'Bartender', status: 'confirmed' },
  { id: 's7',  employeeId: 'e2', day: 'Fri', start: 16, end: 23, role: 'Bartender', status: 'confirmed' },
  { id: 's8',  employeeId: 'e2', day: 'Sat', start: 12, end: 22, role: 'Bartender', status: 'confirmed' },
  // Priya Nair
  { id: 's9',  employeeId: 'e3', day: 'Mon', start: 9,  end: 15, role: 'Host',      status: 'confirmed' },
  { id: 's10', employeeId: 'e3', day: 'Wed', start: 9,  end: 15, role: 'Host',      status: 'confirmed' },
  { id: 's11', employeeId: 'e3', day: 'Fri', start: 9,  end: 15, role: 'Host',      status: 'confirmed' },
  // Carlos Reyes
  { id: 's12', employeeId: 'e4', day: 'Mon', start: 6,  end: 14, role: 'Cook',      status: 'late' },
  { id: 's13', employeeId: 'e4', day: 'Tue', start: 6,  end: 14, role: 'Cook',      status: 'confirmed' },
  { id: 's14', employeeId: 'e4', day: 'Wed', start: 6,  end: 14, role: 'Cook',      status: 'confirmed' },
  { id: 's15', employeeId: 'e4', day: 'Thu', start: 6,  end: 14, role: 'Cook',      status: 'confirmed' },
  { id: 's16', employeeId: 'e4', day: 'Fri', start: 6,  end: 14, role: 'Cook',      status: 'confirmed' },
  // Lily Chen
  { id: 's17', employeeId: 'e5', day: 'Tue', start: 10, end: 18, role: 'Server',    status: 'confirmed' },
  { id: 's18', employeeId: 'e5', day: 'Thu', start: 10, end: 18, role: 'Server',    status: 'confirmed' },
  { id: 's19', employeeId: 'e5', day: 'Sat', start: 10, end: 18, role: 'Server',    status: 'confirmed' },
  { id: 's20', employeeId: 'e5', day: 'Sun', start: 10, end: 18, role: 'Server',    status: 'confirmed' },
  // Devon Williams
  { id: 's21', employeeId: 'e6', day: 'Thu', start: 16, end: 23, role: 'Bartender', status: 'pending' },
  { id: 's22', employeeId: 'e6', day: 'Sat', start: 16, end: 23, role: 'Bartender', status: 'confirmed' },
  { id: 's23', employeeId: 'e6', day: 'Sun', start: 14, end: 22, role: 'Bartender', status: 'confirmed' },
  // Aisha Malik
  { id: 's24', employeeId: 'e7', day: 'Tue', start: 14, end: 22, role: 'Cook',      status: 'confirmed' },
  { id: 's25', employeeId: 'e7', day: 'Wed', start: 14, end: 22, role: 'Cook',      status: 'confirmed' },
  { id: 's26', employeeId: 'e7', day: 'Fri', start: 14, end: 22, role: 'Cook',      status: 'confirmed' },
  { id: 's27', employeeId: 'e7', day: 'Sat', start: 14, end: 22, role: 'Cook',      status: 'confirmed' },
  // Open shifts
  { id: 's28', employeeId: null, day: 'Wed', start: 8,  end: 16, role: 'Server',    status: 'open' },
  { id: 's29', employeeId: null, day: 'Sun', start: 8,  end: 16, role: 'Cook',      status: 'open' },
  { id: 's30', employeeId: null, day: 'Mon', start: 10, end: 18, role: 'Server',    status: 'open' },
];

export const replacements = [
  {
    id: 'r1',
    shiftId: 's21',
    requestedBy: 'Devon Williams',
    role: 'Bartender',
    day: 'Thu',
    start: 16,
    end: 23,
    reason: 'Family emergency',
    urgency: 'high',
    status: 'pending',
    reportedAt: '2026-05-16T07:42:00Z',
    candidates: [
      { employeeId: 'e2', name: 'James Okafor',  role: 'Bartender', score: 94, distance: '0.8 mi', acceptRate: 87, reason: 'Same role, available, 2 hrs rest' },
      { employeeId: 'e6', name: 'Devon Williams', role: 'Bartender', score: 78, distance: '1.4 mi', acceptRate: 72, reason: 'Role match, moderate fatigue' },
      { employeeId: 'e5', name: 'Lily Chen',      role: 'Server',    score: 61, distance: '2.1 mi', acceptRate: 68, reason: 'Cross-trained, low hours this week' },
    ],
  },
  {
    id: 'r2',
    shiftId: 's28',
    requestedBy: null,
    role: 'Server',
    day: 'Wed',
    start: 8,
    end: 16,
    reason: 'Open shift',
    urgency: 'medium',
    status: 'open',
    reportedAt: '2026-05-15T09:00:00Z',
    candidates: [
      { employeeId: 'e1', name: 'Maria Santos', role: 'Server', score: 88, distance: '1.2 mi', acceptRate: 91, reason: 'Server, low hours today' },
      { employeeId: 'e5', name: 'Lily Chen',    role: 'Server', score: 72, distance: '1.9 mi', acceptRate: 74, reason: 'Available, good fit' },
      { employeeId: 'e3', name: 'Priya Nair',   role: 'Host',   score: 55, distance: '3.0 mi', acceptRate: 58, reason: 'Can cover but not primary role' },
    ],
  },
  {
    id: 'r4',
    shiftId: 's30',
    requestedBy: null,
    role: 'Server',
    day: 'Mon',
    start: 10,
    end: 18,
    reason: 'Open shift',
    urgency: 'high',
    status: 'open',
    reportedAt: '2026-05-16T06:00:00Z',
    candidates: [
      { employeeId: 'e1', name: 'Maria Santos', role: 'Server', score: 88, distance: '1.2 mi', acceptRate: 91, reason: 'Primary role, works this morning' },
      { employeeId: 'e5', name: 'Lily Chen',    role: 'Server', score: 72, distance: '1.9 mi', acceptRate: 74, reason: 'Available today, same role' },
    ],
  },
  {
    id: 'r3',
    shiftId: 's29',
    requestedBy: null,
    role: 'Cook',
    day: 'Sun',
    start: 8,
    end: 16,
    reason: 'Open shift',
    urgency: 'low',
    status: 'filled',
    reportedAt: '2026-05-14T11:00:00Z',
    candidates: [
      { employeeId: 'e4', name: 'Carlos Reyes', role: 'Cook', score: 96, distance: '0.5 mi', acceptRate: 95, reason: 'Top cook, rested on Sunday' },
      { employeeId: 'e7', name: 'Aisha Malik',  role: 'Cook', score: 80, distance: '1.1 mi', acceptRate: 83, reason: 'Experienced cook, available' },
    ],
  },
];

// AI candidates for open shifts (used in timeline click modal)
export const openShiftCandidates = {
  's28': [
    { employeeId: 'e1', name: 'Maria Santos', role: 'Server',    score: 88, distance: '1.2 mi', acceptRate: 91, reason: 'Primary role, well-rested' },
    { employeeId: 'e5', name: 'Lily Chen',    role: 'Server',    score: 72, distance: '1.9 mi', acceptRate: 74, reason: 'Available Wed, same role' },
    { employeeId: 'e3', name: 'Priya Nair',   role: 'Host',      score: 55, distance: '3.0 mi', acceptRate: 58, reason: 'Cross-trained, light week' },
  ],
  's29': [
    { employeeId: 'e4', name: 'Carlos Reyes', role: 'Cook',      score: 96, distance: '0.5 mi', acceptRate: 95, reason: 'Primary role, rested Sunday' },
    { employeeId: 'e7', name: 'Aisha Malik',  role: 'Cook',      score: 80, distance: '1.1 mi', acceptRate: 83, reason: 'Same role, low fatigue' },
    { employeeId: 'e2', name: 'James Okafor', role: 'Bartender', score: 48, distance: '2.3 mi', acceptRate: 61, reason: 'Can cover basic prep tasks' },
  ],
};

export const metrics = {
  fillRate: 87,
  laborCost: 14820,
  laborCostBudget: 16000,
  openShifts: 2,
  replacementsThisWeek: 3,
  avgReplacementTime: 22,
  scheduledHours: 312,
  totalEmployees: 8,
};

export const analyticsWeekly = [
  { week: 'Apr W1', fillRate: 81, laborCost: 13200, replacementTime: 35, laborBudget: 15000 },
  { week: 'Apr W2', fillRate: 84, laborCost: 13800, replacementTime: 28, laborBudget: 15000 },
  { week: 'Apr W3', fillRate: 79, laborCost: 12900, replacementTime: 41, laborBudget: 15000 },
  { week: 'Apr W4', fillRate: 88, laborCost: 14100, replacementTime: 22, laborBudget: 15500 },
  { week: 'May W1', fillRate: 91, laborCost: 14500, replacementTime: 19, laborBudget: 16000 },
  { week: 'May W2', fillRate: 87, laborCost: 14820, replacementTime: 22, laborBudget: 16000 },
];

export const topPerformers = [
  { name: 'Carlos Reyes',   shiftsCompleted: 21, lateCount: 0, score: 98 },
  { name: 'Maria Santos',   shiftsCompleted: 18, lateCount: 1, score: 92 },
  { name: 'Lily Chen',      shiftsCompleted: 16, lateCount: 0, score: 91 },
  { name: 'James Okafor',   shiftsCompleted: 17, lateCount: 2, score: 84 },
  { name: 'Aisha Malik',    shiftsCompleted: 15, lateCount: 1, score: 82 },
];

export const whatsappMessages = [
  {
    id: 'w1',
    from: 'Devon Williams',
    phone: '+1 555-0106',
    text: "Hi, I won't be able to make my Thursday shift. Family emergency.",
    time: '07:42',
    intent: 'absence.report',
    shiftRef: { role: 'Bartender', day: 'Thu', start: 16, end: 23, reason: 'Family emergency', requestedBy: 'Devon Williams' },
    processed: false,
  },
  {
    id: 'w2',
    from: 'Priya Nair',
    phone: '+1 555-0103',
    text: "Can I pick up extra shifts next week? I'm available Mon–Wed all day.",
    time: '08:15',
    intent: 'availability.offer',
    shiftRef: null,
    processed: false,
  },
  {
    id: 'w3',
    from: 'Carlos Reyes',
    phone: '+1 555-0104',
    text: "Running about 20 minutes late today, traffic on the bridge. Sorry!",
    time: '08:29',
    intent: 'late.notice',
    shiftRef: { role: 'Cook', day: 'Mon', start: 6, end: 14, reason: 'Running late — traffic', requestedBy: 'Carlos Reyes' },
    processed: false,
  },
  {
    id: 'w4',
    from: 'James Okafor',
    phone: '+1 555-0102',
    text: "I can cover Devon's Thursday shift if needed.",
    time: '08:31',
    intent: 'shift.cover',
    shiftRef: null,
    processed: true,
  },
  {
    id: 'w5',
    from: 'Aisha Malik',
    phone: '+1 555-0107',
    text: "Any chance I could swap my Saturday shift with Sunday?",
    time: '09:22',
    intent: 'shift.swap',
    shiftRef: null,
    processed: false,
  },
];

export const notifications = [
  { id: 'n1', text: 'Devon Williams reported absence for Thu Bartender shift', time: '7 min ago', read: false },
  { id: 'n2', text: 'Carlos Reyes sent a late notice for Mon Cook shift', time: '18 min ago', read: false },
  { id: 'n3', text: 'James Okafor offered to cover Thu Bartender shift', time: '32 min ago', read: true },
  { id: 'n4', text: 'Open shift Wed (Server 8–16) still unfilled', time: '1 hr ago', read: true },
];
