import { useMemo } from 'react';
import { BIRTHDAY_CONFIG } from '../data/birthdayContent';

export interface BirthdayStatus {
  age: number;
  isBirthdayToday: boolean;
  daysUntilBirthday: number;
  birthYear: number;
  formattedDate: string;
}

/**
 * Dynamically calculates Ganesh Mamaya's age from DOB (1988-12-09)
 * and checks whether today is December 9 (Birthday Celebration Mode).
 */
export function useBirthday(dobString: string = BIRTHDAY_CONFIG.dob): BirthdayStatus {
  return useMemo(() => {
    const now = new Date();
    const [yearStr, monthStr, dayStr] = dobString.split('-');
    const birthYear = Number(yearStr);
    const birthMonth = Number(monthStr) - 1; // 0-indexed (December = 11)
    const birthDay = Number(dayStr);

    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();

    const isBirthdayToday =
      currentMonth === birthMonth && currentDay === birthDay;

    let age = currentYear - birthYear;
    if (
      currentMonth < birthMonth ||
      (currentMonth === birthMonth && currentDay < birthDay)
    ) {
      age -= 1;
    }

    // Calculate days until next birthday
    const todayMidnight = new Date(currentYear, currentMonth, currentDay);
    let nextBirthday = new Date(currentYear, birthMonth, birthDay);
    if (todayMidnight > nextBirthday) {
      nextBirthday = new Date(currentYear + 1, birthMonth, birthDay);
    }
    const diffMs = nextBirthday.getTime() - todayMidnight.getTime();
    const daysUntilBirthday = Math.round(diffMs / (1000 * 60 * 60 * 24));

    return {
      age,
      isBirthdayToday,
      daysUntilBirthday,
      birthYear,
      formattedDate: BIRTHDAY_CONFIG.dobDisplay,
    };
  }, [dobString]);
}
