export const OCCUPATION_OPTIONS = [
  'Student',
  'Faculty',
  'Research Scholar',
  'Lab Technician',
  'Other',
] as const;

export type Occupation = (typeof OCCUPATION_OPTIONS)[number];

export const FULL_NAME_MIN = 2;
export const FULL_NAME_MAX = 120;
export const EMAIL_MIN = 5;
export const EMAIL_MAX = 160;
export const CUSTOM_OCCUPATION_MIN = 2;
export const CUSTOM_OCCUPATION_MAX = 80;
export const GENERAL_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ACTIVE_SESSION_KEY = 'agni-24ceo07-active-profile-v1';
const SAVED_PROFILES_KEY = 'agni-24ceo07-saved-profiles-v1';

export interface UserProfile {
  userId: string;
  fullName: string;
  email: string;
  occupation: Occupation;
  customOccupation?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegistrationDetails {
  fullName: string;
  email: string;
  occupation: Occupation;
  customOccupation?: string;
}

export function getDisplayOccupation(
  profile: Pick<UserProfile, 'occupation' | 'customOccupation'>
): string {
  if (profile.occupation === 'Other' && profile.customOccupation?.trim()) {
    return profile.customOccupation.trim();
  }
  return profile.occupation;
}

export function validateFullName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return 'Please enter your full name.';
  if (trimmed.length < FULL_NAME_MIN) {
    return `Full name must be at least ${FULL_NAME_MIN} characters.`;
  }
  if (trimmed.length > FULL_NAME_MAX) {
    return `Full name must be ${FULL_NAME_MAX} characters or fewer.`;
  }
  return null;
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed) return 'Please enter a valid email address.';
  if (
    trimmed.length < EMAIL_MIN ||
    trimmed.length > EMAIL_MAX ||
    !GENERAL_EMAIL_REGEX.test(trimmed)
  ) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export function validateOccupation(
  occupation: string,
  customOccupation: string
): { occupationError: string | null; customError: string | null } {
  if (!OCCUPATION_OPTIONS.includes(occupation as Occupation)) {
    return {
      occupationError: 'Please select your occupation.',
      customError: null,
    };
  }
  if (occupation === 'Other') {
    const trimmed = customOccupation.trim();
    if (!trimmed) {
      return {
        occupationError: null,
        customError: 'Please specify your occupation.',
      };
    }
    if (trimmed.length < CUSTOM_OCCUPATION_MIN) {
      return {
        occupationError: null,
        customError: `Occupation must be at least ${CUSTOM_OCCUPATION_MIN} characters.`,
      };
    }
    if (trimmed.length > CUSTOM_OCCUPATION_MAX) {
      return {
        occupationError: null,
        customError: `Occupation must be ${CUSTOM_OCCUPATION_MAX} characters or fewer.`,
      };
    }
  }
  return { occupationError: null, customError: null };
}

function createProfileId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `learner-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadSavedProfilesMap(): Record<string, UserProfile> {
  try {
    const raw = localStorage.getItem(SAVED_PROFILES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, UserProfile>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

export function loadActiveProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserProfile;
    if (parsed && parsed.userId && parsed.fullName && parsed.email && parsed.occupation) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function saveLocalLearnerProfile(details: RegistrationDetails): UserProfile {
  const email = details.email.trim().toLowerCase();
  const fullName = details.fullName.trim().slice(0, FULL_NAME_MAX);
  const occupation = details.occupation;
  const customOccupation =
    occupation === 'Other' ? details.customOccupation?.trim().slice(0, CUSTOM_OCCUPATION_MAX) : undefined;

  const profiles = loadSavedProfilesMap();
  const existing = profiles[email];
  const nowIso = new Date().toISOString();

  const profile: UserProfile = {
    userId: existing?.userId ?? createProfileId(),
    fullName,
    email,
    occupation,
    ...(occupation === 'Other' && customOccupation ? { customOccupation } : {}),
    createdAt: existing?.createdAt ?? nowIso,
    updatedAt: nowIso,
  };

  profiles[email] = profile;
  try {
    localStorage.setItem(SAVED_PROFILES_KEY, JSON.stringify(profiles));
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(profile));
  } catch {
    // ignore quota errors
  }
  return profile;
}

export function clearActiveSession(): void {
  try {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}
