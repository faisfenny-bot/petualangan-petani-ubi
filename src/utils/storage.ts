import { MissionId, MissionProgressRecord, StudentProgressState } from '../types/mpi';

const STORAGE_KEY = 'petualangan_petani_ubi_v1';

const createEmptyMission = (): MissionProgressRecord => ({
  completed: false,
  points: 0,
  stars: 0,
  attempts: 0,
  exploredCount: 0,
});

export const createInitialState = (): StudentProgressState => ({
  studentName: '',
  studentClass: 'VII',
  soundEnabled: true,
  missions: {
    1: createEmptyMission(),
    2: createEmptyMission(),
    3: createEmptyMission(),
    4: createEmptyMission(),
    5: createEmptyMission(),
    6: createEmptyMission(),
    7: createEmptyMission(),
  },
  earnedBadges: [],
  summative: null,
  reflection: null,
  lastUpdated: new Date().toISOString(),
});

export function loadProgressState(): StudentProgressState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    const base = createInitialState();
    const mergedMissions = { ...base.missions };
    if (parsed.missions) {
      ([1, 2, 3, 4, 5, 6, 7] as MissionId[]).forEach((id) => {
        if (parsed.missions && parsed.missions[id]) {
          mergedMissions[id] = {
            ...base.missions[id],
            ...parsed.missions[id],
          };
        }
      });
    }
    return {
      ...base,
      ...parsed,
      missions: mergedMissions,
      earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveProgressState(state: StudentProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: StudentProgressState = {
      ...state,
      lastUpdated: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgressState(): StudentProgressState {
  const fresh = createInitialState();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return fresh;
}

export function computeTotalPoints(state: StudentProgressState): number {
  return ([1, 2, 3, 4, 5, 6, 7] as MissionId[]).reduce(
    (sum, id) => sum + (state.missions[id]?.points ?? 0),
    0,
  );
}

export function computeCompletedCount(state: StudentProgressState): number {
  return ([1, 2, 3, 4, 5, 6, 7] as MissionId[]).filter(
    (id) => state.missions[id]?.completed,
  ).length;
}
