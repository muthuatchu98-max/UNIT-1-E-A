import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Mail,
  User as UserIcon,
} from 'lucide-react';
import {
  CUSTOM_OCCUPATION_MAX,
  FULL_NAME_MAX,
  validateEmail,
  validateFullName,
  validateOccupation,
  OCCUPATION_OPTIONS,
  type Occupation,
} from '../../firebase/FirebaseUserService';
import { useSession } from './SessionManager';

interface RegistrationFormProps {
  onAuthenticated: () => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ onAuthenticated }) => {
  const { startSessionWithDetails } = useSession();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [occupation, setOccupation] = useState<string>('');
  const [customOccupation, setCustomOccupation] = useState('');

  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
    occupation?: string;
    customOccupation?: string;
  }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const validateAll = () => {
    const nameErr = validateFullName(fullName);
    const emailErr = validateEmail(email);
    const { occupationError, customError } = validateOccupation(occupation, customOccupation);
    const next = {
      ...(nameErr ? { fullName: nameErr } : {}),
      ...(emailErr ? { email: emailErr } : {}),
      ...(occupationError ? { occupation: occupationError } : {}),
      ...(customError ? { customOccupation: customError } : {}),
    };
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setFormError(null);

    if (!validateAll()) return;

    setSubmitting(true);
    try {
      const occ = occupation as Occupation;
      startSessionWithDetails({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        occupation: occ,
        ...(occ === 'Other' ? { customOccupation: customOccupation.trim() } : {}),
      });
      onAuthenticated();
    } catch {
      setFormError('Could not save your details in this browser. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {formError && (
        <div
          role="alert"
          className="rounded-xl bg-[#fdf2f0] border border-[#e8bfb9] p-3 text-xs text-[#7d241b] flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#b3382b]" />
          <span className="leading-relaxed">{formError}</span>
        </div>
      )}

      {/* Field 1: Full Name */}
      <div>
        <label
          htmlFor="reg-full-name"
          className="block text-xs font-semibold text-[#17201a] mb-1.5"
        >
          Full Name <span className="text-[#a8362a]">*</span>
        </label>
        <div className="relative">
          <UserIcon className="w-4 h-4 text-[#567460] absolute left-3.5 top-3 pointer-events-none" />
          <input
            id="reg-full-name"
            type="text"
            value={fullName}
            maxLength={FULL_NAME_MAX}
            autoComplete="name"
            onChange={(e) => {
              setFullName(e.target.value);
              if (fieldErrors.fullName) {
                setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
              }
            }}
            placeholder="Enter your full name"
            required
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-sm text-[#17201a] placeholder:text-[#86968b] focus:outline-none focus:ring-2 transition-colors ${
              fieldErrors.fullName
                ? 'border-[#cf6e63] focus:ring-[#cf6e63]/25 focus:border-[#b3382b]'
                : 'border-[#c9d6cd] focus:ring-[#2d7a45]/25 focus:border-[#2d7a45]'
            }`}
          />
        </div>
        {fieldErrors.fullName && (
          <p className="mt-1 text-[11px] font-medium text-[#b3382b]">{fieldErrors.fullName}</p>
        )}
      </div>

      {/* Field 2: Email ID */}
      <div>
        <label
          htmlFor="reg-email"
          className="block text-xs font-semibold text-[#17201a] mb-1.5"
        >
          Email ID <span className="text-[#a8362a]">*</span>
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-[#567460] absolute left-3.5 top-3 pointer-events-none" />
          <input
            id="reg-email"
            type="email"
            value={email}
            autoComplete="email"
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            placeholder="Enter your email ID"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-sm text-[#17201a] placeholder:text-[#86968b] focus:outline-none focus:ring-2 transition-colors ${
              fieldErrors.email
                ? 'border-[#cf6e63] focus:ring-[#cf6e63]/25 focus:border-[#b3382b]'
                : 'border-[#c9d6cd] focus:ring-[#2d7a45]/25 focus:border-[#2d7a45]'
            }`}
          />
        </div>
        {fieldErrors.email && (
          <p className="mt-1 text-[11px] font-medium text-[#b3382b]">{fieldErrors.email}</p>
        )}
      </div>

      {/* Field 3: Occupation */}
      <div>
        <label
          htmlFor="reg-occupation"
          className="block text-xs font-semibold text-[#17201a] mb-1.5"
        >
          Occupation <span className="text-[#a8362a]">*</span>
        </label>
        <div className="relative">
          <Briefcase className="w-4 h-4 text-[#567460] absolute left-3.5 top-3 pointer-events-none" />
          <select
            id="reg-occupation"
            value={occupation}
            onChange={(e) => {
              const next = e.target.value;
              setOccupation(next);
              setFieldErrors((prev) => ({
                ...prev,
                occupation: undefined,
                customOccupation: next === 'Other' ? prev.customOccupation : undefined,
              }));
              if (next !== 'Other') setCustomOccupation('');
            }}
            required
            aria-invalid={Boolean(fieldErrors.occupation)}
            className={`w-full pl-10 pr-8 py-2.5 rounded-xl border bg-white text-sm text-[#17201a] focus:outline-none focus:ring-2 transition-colors ${
              fieldErrors.occupation
                ? 'border-[#cf6e63] focus:ring-[#cf6e63]/25 focus:border-[#b3382b]'
                : 'border-[#c9d6cd] focus:ring-[#2d7a45]/25 focus:border-[#2d7a45]'
            }`}
          >
            <option value="">Select your occupation</option>
            {OCCUPATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        {fieldErrors.occupation && (
          <p className="mt-1 text-[11px] font-medium text-[#b3382b]">{fieldErrors.occupation}</p>
        )}
      </div>

      {/* Conditional Specify Your Occupation */}
      {occupation === 'Other' && (
        <div className="anim-fade-up">
          <label
            htmlFor="reg-custom-occupation"
            className="block text-xs font-semibold text-[#17201a] mb-1.5"
          >
            Specify Your Occupation <span className="text-[#a8362a]">*</span>
          </label>
          <div className="relative">
            <Briefcase className="w-4 h-4 text-[#567460] absolute left-3.5 top-3 pointer-events-none" />
            <input
              id="reg-custom-occupation"
              type="text"
              value={customOccupation}
              maxLength={CUSTOM_OCCUPATION_MAX}
              onChange={(e) => {
                setCustomOccupation(e.target.value);
                if (fieldErrors.customOccupation) {
                  setFieldErrors((prev) => ({ ...prev, customOccupation: undefined }));
                }
              }}
              placeholder="Enter your occupation"
              required
              aria-invalid={Boolean(fieldErrors.customOccupation)}
              className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-white text-sm text-[#17201a] placeholder:text-[#86968b] focus:outline-none focus:ring-2 transition-colors ${
                fieldErrors.customOccupation
                  ? 'border-[#cf6e63] focus:ring-[#cf6e63]/25 focus:border-[#b3382b]'
                  : 'border-[#c9d6cd] focus:ring-[#2d7a45]/25 focus:border-[#2d7a45]'
              }`}
            />
          </div>
          {fieldErrors.customOccupation && (
            <p className="mt-1 text-[11px] font-medium text-[#b3382b]">
              {fieldErrors.customOccupation}
            </p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 px-4 rounded-xl bg-[#144a31] hover:bg-[#0f3825] disabled:opacity-55 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
      >
        <span>{submitting ? 'Starting...' : 'Start Learning'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-[11px] text-[#5c6f62] text-center leading-relaxed pt-0.5">
        Your details are saved locally in this browser for instant access.
      </p>
    </form>
  );
};
