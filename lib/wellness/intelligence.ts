export interface MoodEntry {
  emoji: string;
  intensity: number;
  notes?: string;
  date: Date;
}

export interface JournalEntry {
  type: 'gratitude' | 'reflection' | 'daily';
  content: string;
  date: Date;
}

export interface WellnessAnalysis {
  moodTrend: 'improving' | 'stable' | 'declining';
  averageMood: number;
  moodVariability: number;
  commonThemes: string[];
  stressIndicators: string[];
  recommendations: string[];
  activityScore: number;
  lastAnalysisDate: Date;
}

export interface PatientSnapshot {
  patientId: string;
  patientName: string;
  moodTrend: string;
  journalActivity: number;
  commonThemes: string[];
  suggestedTopics: string[];
  wellnessScore: number;
  lastUpdated: Date;
}

/**
 * Analyze mood entries to determine trends
 */
export function analyzeMoodTrend(
  moodEntries: MoodEntry[],
  daysWindow: number = 30
): WellnessAnalysis {
  if (moodEntries.length === 0) {
    return {
      moodTrend: 'stable',
      averageMood: 0,
      moodVariability: 0,
      commonThemes: [],
      stressIndicators: [],
      recommendations: [],
      activityScore: 0,
      lastAnalysisDate: new Date(),
    };
  }

  const now = new Date();
  const windowStart = new Date(now.getTime() - daysWindow * 24 * 60 * 60 * 1000);

  const recentEntries = moodEntries.filter(
    (entry) => new Date(entry.date) > windowStart
  );

  if (recentEntries.length === 0) {
    return {
      moodTrend: 'stable',
      averageMood: 0,
      moodVariability: 0,
      commonThemes: [],
      stressIndicators: [],
      recommendations: [],
      activityScore: 0,
      lastAnalysisDate: new Date(),
    };
  }

  // Calculate average mood
  const averageMood =
    recentEntries.reduce((sum, entry) => sum + entry.intensity, 0) /
    recentEntries.length;

  // Calculate mood variability (standard deviation)
  const variance =
    recentEntries.reduce(
      (sum, entry) => sum + Math.pow(entry.intensity - averageMood, 2),
      0
    ) / recentEntries.length;
  const moodVariability = Math.sqrt(variance);

  // Determine mood trend by comparing first half with second half
  const midPoint = Math.floor(recentEntries.length / 2);
  const firstHalf = recentEntries.slice(0, midPoint);
  const secondHalf = recentEntries.slice(midPoint);

  const firstHalfAvg =
    firstHalf.reduce((sum, entry) => sum + entry.intensity, 0) / firstHalf.length;
  const secondHalfAvg =
    secondHalf.reduce((sum, entry) => sum + entry.intensity, 0) / secondHalf.length;

  let moodTrend: 'improving' | 'stable' | 'declining' = 'stable';
  if (secondHalfAvg > firstHalfAvg + 0.5) {
    moodTrend = 'improving';
  } else if (secondHalfAvg < firstHalfAvg - 0.5) {
    moodTrend = 'declining';
  }

  // Extract stress indicators from notes
  const stressKeywords = [
    'anxious',
    'worried',
    'stressed',
    'overwhelmed',
    'tense',
    'exhausted',
    'lonely',
    'sad',
  ];
  const stressIndicators: Set<string> = new Set();

  recentEntries.forEach((entry) => {
    if (entry.notes) {
      const lowerNotes = entry.notes.toLowerCase();
      stressKeywords.forEach((keyword) => {
        if (lowerNotes.includes(keyword)) {
          stressIndicators.add(keyword);
        }
      });
    }
  });

  // Calculate activity score (entries frequency)
  const activityScore = recentEntries.length / daysWindow;

  // Generate recommendations
  const recommendations: string[] = [];

  if (moodTrend === 'declining') {
    recommendations.push('Consider scheduling a session with Miss Pooja soon');
    recommendations.push('Try the breathing exercises in Mind Companion');
  }

  if (stressIndicators.size > 0) {
    recommendations.push('Stress management techniques might be helpful');
  }

  if (activityScore < 0.3) {
    recommendations.push('Regular mood tracking can help improve self-awareness');
  }

  if (averageMood < 4) {
    recommendations.push('Consider exploring our relaxation exercises');
  }

  return {
    moodTrend,
    averageMood,
    moodVariability,
    commonThemes: Array.from(stressIndicators),
    stressIndicators: Array.from(stressIndicators),
    recommendations,
    activityScore,
    lastAnalysisDate: new Date(),
  };
}

/**
 * Extract common themes from journal entries
 */
export function extractJournalThemes(entries: JournalEntry[]): string[] {
  const themes: Map<string, number> = new Map();

  const themeKeywords: Record<string, string[]> = {
    'Work/Career': ['work', 'job', 'career', 'boss', 'colleague', 'project'],
    'Relationships': ['family', 'friend', 'partner', 'relationship', 'love'],
    'Health': ['health', 'sleep', 'exercise', 'fitness', 'body'],
    'Growth': ['learn', 'growth', 'improve', 'develop', 'progress'],
    'Mindfulness': ['meditation', 'mindful', 'present', 'calm', 'peace'],
  };

  entries.forEach((entry) => {
    const lowerContent = entry.content.toLowerCase();
    Object.entries(themeKeywords).forEach(([theme, keywords]) => {
      if (keywords.some((keyword) => lowerContent.includes(keyword))) {
        themes.set(theme, (themes.get(theme) || 0) + 1);
      }
    });
  });

  // Return top 3 themes
  return Array.from(themes.entries())
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([theme]) => theme);
}

/**
 * Generate patient snapshot for psychologist session preparation
 */
export function generatePatientSnapshot(
  patientId: string,
  patientName: string,
  moodEntries: MoodEntry[],
  journalEntries: JournalEntry[]
): PatientSnapshot {
  const moodAnalysis = analyzeMoodTrend(moodEntries, 30);
  const commonThemes = extractJournalThemes(journalEntries);

  // Calculate wellness score (0-100)
  const moodScore = Math.min(100, moodAnalysis.averageMood * 20);
  const activityScore = Math.min(100, moodAnalysis.activityScore * 100);
  const consistencyScore = Math.max(0, 100 - moodAnalysis.moodVariability * 10);
  const wellnessScore = (moodScore + activityScore + consistencyScore) / 3;

  // Generate suggested discussion topics
  const suggestedTopics: string[] = [];

  if (moodAnalysis.stressIndicators.length > 0) {
    suggestedTopics.push(`Managing ${moodAnalysis.stressIndicators[0]}`);
  }

  commonThemes.forEach((theme) => {
    suggestedTopics.push(`Insights on ${theme}`);
  });

  if (moodAnalysis.moodTrend === 'declining') {
    suggestedTopics.push('Coping strategies and support');
  }

  return {
    patientId,
    patientName,
    moodTrend: moodAnalysis.moodTrend,
    journalActivity: moodAnalysis.activityScore,
    commonThemes,
    suggestedTopics: suggestedTopics.slice(0, 3),
    wellnessScore,
    lastUpdated: new Date(),
  };
}

/**
 * Generate wellness alerts for patients with attention-needed indicators
 */
export function generateWellnessAlerts(analysis: WellnessAnalysis): string[] {
  const alerts: string[] = [];

  if (analysis.moodTrend === 'declining') {
    alerts.push('Mood Declining - Wellness support recommended');
  }

  if (analysis.moodVariability > 3) {
    alerts.push('High mood variability - Consider stress management');
  }

  if (analysis.activityScore < 0.2) {
    alerts.push('Low tracking activity - Encourage regular entries');
  }

  if (analysis.stressIndicators.length > 2) {
    alerts.push(`Multiple stressors identified - ${analysis.stressIndicators.join(', ')}`);
  }

  return alerts;
}
