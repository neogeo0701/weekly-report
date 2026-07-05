import { startOfWeek, endOfWeek, format, subWeeks, addWeeks } from 'date-fns';
import { ko } from 'date-fns/locale';

// Get current week ID (e.g., "2026-07-06") based on the Monday of the week
export const getCurrentWeekId = (date = new Date()) => {
  const start = startOfWeek(date, { weekStartsOn: 1 }); // Week starts on Monday
  return format(start, 'yyyy-MM-dd');
};

export const getPreviousWeekId = (weekId) => {
  const date = new Date(weekId);
  return format(subWeeks(date, 1), 'yyyy-MM-dd');
};

export const getNextWeekId = (weekId) => {
  const date = new Date(weekId);
  return format(addWeeks(date, 1), 'yyyy-MM-dd');
};

export const formatWeekDisplay = (weekId) => {
  const start = new Date(weekId);
  const end = endOfWeek(start, { weekStartsOn: 1 });
  
  // Format: "7월 1주차 (07.01 ~ 07.07)" or just simple format
  const startStr = format(start, 'MM.dd');
  const endStr = format(end, 'MM.dd');
  
  // Simple "7월 1주차" calculation roughly:
  const weekNum = Math.ceil(start.getDate() / 7);
  const monthStr = format(start, 'M');
  
  return `${monthStr}월 ${weekNum}주차 (${startStr} ~ ${endStr})`;
};
