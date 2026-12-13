const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const sample = {
  Monday: [['Plan the week', 2, 1, true, 9], ['Review project brief', 3, 1.5, false, 11]],
  Tuesday: [['Sketch dashboard layouts', 3, 2, false, 10], ['Write launch checklist', 1, 1, true, 14]],
  Wednesday: [['Test the first prototype', 3, 2, false, 10], ['Draft release notes', 2, 1, false, 14]],
  Thursday: [['Review accessibility', 2, 1, false, 11]],
  Friday: [['Demo the update', 3, 1, false, 13]],
  Sunday: [['Reflect and reset', 1, 0.5, false, 15]],
};

export function makeDemoData(now = Date.now()) {
  const tasks = Object.fromEntries(days.map(day => [day, (sample[day] || []).map(
    ([text, priority, estimatedHours, completed, hour], i) => ({
      id: `demo-${day.toLowerCase()}-${i}`,
      // CalendarView reads a 12-hour prefix, just like tasks added in its grid.
      text: `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'} - ${text}`,
      priority, estimatedHours, completed,
      createdAt: now, lastModified: now,
    })
  )]));
  return { tasks, lastModified: now };
}
