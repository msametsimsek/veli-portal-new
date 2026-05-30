import { ExamResult } from '../types';

export function getSuccessLevel(percentage: number): 'low' | 'medium' | 'high' {
  if (percentage <= 40) return 'low';
  if (percentage <= 70) return 'medium';
  return 'high';
}

export function getSuccessColor(percentage: number): string {
  if (percentage <= 40) return 'rose'; // light low
  if (percentage <= 70) return 'amber'; // warning/medium
  return 'emerald'; // high/success
}

export function getSuccessHexColor(percentage: number): string {
  if (percentage <= 40) return '#ef4444'; // rose-500
  if (percentage <= 70) return '#f59e0b'; // amber-500
  return '#10b981'; // emerald-500
}

export function getSuccessLabel(percentage: number): string {
  if (percentage <= 40) return 'Geliştirilmeli (Düşük)';
  if (percentage <= 70) return 'Yeterli (Orta)';
  return 'Başarılı (İyi)';
}

/**
 * Computes average success percentage of a student across their last 20 active exams
 */
export function calculateStudentOverallAverage(results: ExamResult[], studentId: string): number {
  const studentResults = results
    .filter(r => r.studentId === studentId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // sort newest first
    .slice(0, 20); // take last 20

  if (studentResults.length === 0) return 0;

  const totalPercentage = studentResults.reduce((sum, curr) => sum + curr.generalSuccessPercentage, 0);
  return Math.round(totalPercentage / studentResults.length);
}

/**
 * Aggregates topic success rates across all loaded exam results for a specific student, class, or overall
 */
export interface TopicSuccessSummary {
  topicName: string;
  subjectName: string;
  correct: number;
  incorrect: number;
  blank: number;
  questionsCount: number;
  net: number;
  successPercentage: number;
  status: 'low' | 'medium' | 'high';
}

export function aggregateTopicPerformance(results: ExamResult[], filter: { studentId?: string; className?: string }): TopicSuccessSummary[] {
  const filtered = results.filter(r => {
    if (filter.studentId && r.studentId !== filter.studentId) return false;
    if (filter.className && r.className !== filter.className) return false;
    return true;
  });

  const topicMap: Record<string, {
    subjectName: string;
    correct: number;
    incorrect: number;
    blank: number;
    questionsCount: number;
    net: number;
  }> = {};

  filtered.forEach(res => {
    res.subjectResults.forEach(sub => {
      sub.topics.forEach(top => {
        const key = `${sub.subjectName}::${top.topicName}`;
        if (!topicMap[key]) {
          topicMap[key] = {
            subjectName: sub.subjectName,
            correct: 0,
            incorrect: 0,
            blank: 0,
            questionsCount: 0,
            net: 0
          };
        }
        topicMap[key].correct += top.correct;
        topicMap[key].incorrect += top.incorrect;
        topicMap[key].blank += top.blank;
        topicMap[key].questionsCount += top.questionsCount;
        topicMap[key].net += top.net;
      });
    });
  });

  return Object.entries(topicMap).map(([key, data]) => {
    const [_, topicName] = key.split('::');
    const successPercentage = data.questionsCount > 0 
      ? Math.max(0, Math.round((data.net / data.questionsCount) * 100))
      : 0;

    return {
      topicName,
      subjectName: data.subjectName,
      correct: data.correct,
      incorrect: data.incorrect,
      blank: data.blank,
      questionsCount: data.questionsCount,
      net: parseFloat(data.net.toFixed(2)),
      successPercentage,
      status: getSuccessLevel(successPercentage)
    };
  }).sort((a, b) => a.successPercentage - b.successPercentage); // lowest rating topics first (helping identify gaps!)
}
