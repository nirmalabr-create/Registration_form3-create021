import { RotateCcw, Upload, X } from 'lucide-react';
import { type ChangeEvent, type FormEvent, useRef, useState } from 'react';
import {
  type ApplicationFormData,
  GENDER_OPTIONS,
  PROGRAMS,
  QUALIFICATIONS,
  SKILL_OPTIONS,
} from '../types';

interface ApplicationFormProps {
  formData: ApplicationFormData;
  onChange: (next: ApplicationFormData) => void;
  onSubmit: (data: ApplicationFormData) => Promise<Record<string, string> | null>;
  onReset: () => void;
  isSubmitting: boolean;
  serverError: string | null;
}

const REGISTRY_HALL_IMAGE =
  '/src/assets/images/university_registry_hall_1798305086326.jpg';

const MAX_STATEMENT_LENGTH = 1500;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function validateField(
  field: keyof ApplicationFormData,
  data: ApplicationFormData,
): string {
  switch (field) {
    case 'fullName':
      return data.fullName.trim().length < 2
        ? 'Please enter your full name (at least 2 characters).'
        : '';
    case 'email':
      return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())
        ? 'Please enter a valid email address.'
        : '';
    case 'phone': {
      const digits = data.phone.replace(/\D/g, '').length;
      if (digits < 7 || digits > 15 || !/^[+\d\s().-]+$/.test(data.phone.trim())) {
        return 'Enter a valid phone number (7 to 15 digits).';
      }
      return '';
    }
    case 'dob': {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dob)) {
        return 'Please select your date of birth.';
      }
      const year = Number(data.dob.slice(0, 4));
      const nowYear = new Date().getUTCFullYear();
      if (year < nowYear - 100 || year > nowYear - 12) {
        return 'Please enter a valid date of birth (age 12 to 100).';
      }
      return '';
    }
    case 'gender':
      return data.gender ? '' : 'Please select an option.';
    case 'program':
      return data.program ? '' : 'Please choose a program.';
    case 'qualification':
      return data.qualification ? '' : 'Please select your highest qualification.';
    case 'institution':
      return data.institution.trim().length < 2
        ? 'Please enter your school or university name.'
        : '';
    case 'graduationYear': {
      const yearNum = Number(data.graduationYear);
      if (!/^\d{4}$/.test(data.graduationYear) || yearNum < 1960 || yearNum > 2032) {
        return 'Enter a year between 1960 and 2032.';
      }
      return '';
    }
    case 'street':
      return data.street.trim().length < 4 ? 'Please enter your street address.' : '';
    case 'city':
      return data.city.trim().length < 2 ? 'Please enter your city.' : '';
    case 'state':
      return data.state.trim().length < 2 ? 'Please enter your state or province.' : '';
    case 'postalCode':
      return data.postalCode.trim().length < 3 ? 'Please enter a postal code.' : '';
    case 'country':
      return data.country.trim().length < 2 ? 'Please enter your country.' : '';
    case 'skills':
      return data.skills.length === 0 ? 'Select at least one skill or area of interest.' : '';
    case 'portfolioUrl': {
      const trimmed = data.portfolioUrl.trim();
      if (!trimmed) return '';
      try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:'
          ? ''
          : 'URL must begin with http:// or https://.';
      } catch {
        return 'Enter a complete URL (for example, https://example.com).';
      }
    }
    case 'statement':
      return data.statement.trim().length < 20
        ? 'Write at least 20 characters explaining your background and goals.'
        : '';
    case 'declaration':
      return data.declaration
        ? ''
        : 'Please confirm the declaration statement before submitting.';
    default:
      return '';
  }
}

function validateAll(data: ApplicationFormData): Record<string, string> {
  const fields: (keyof ApplicationFormData)[] = [
    'fullName',
    'email',
    'phone',
    'dob',
    'gender',
    'program',
    'qualification',
    'institution',
    'graduationYear',
    'street',
    'city',
    'state',
    'postalCode',
    'country',
    'skills',
    'portfolioUrl',
    'statement',
    'declaration',
  ];
  const nextErrors: Record<string, string> = {};
  for (const field of fields) {
    const msg = validateField(field, data);
    if (msg) {
      nextErrors[field] = msg;
    }
  }
  return nextErrors;
}

const inputBaseClass =
  'w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20';

function getFieldClass(hasError: boolean): string {
  return `${inputBaseClass} ${
    hasError
      ? 'border-red-600 focus:border-red-600'
      : 'border-slate-300 hover:border-slate-400 focus:border-[#1e3a8a]'
  }`;
}

export function ApplicationForm({
  formData,
  onChange,
  onSubmit,
  onReset,
  isSubmitting,
  serverError,
}: ApplicationFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imageError, setImageError] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sectionCompletion = [
    {
      id: 'personal',
      index: '01',
      label: 'Personal Details',
      done:
        formData.fullName.trim().length >= 2 &&
        formData.email.trim().length > 0 &&
        formData.phone.trim().length >= 7 &&
        formData.dob.length === 10 &&
        Boolean(formData.gender),
    },
    {
      id: 'academic',
      index: '02',
      label: 'Academic Background',
      done:
        Boolean(formData.program) &&
        Boolean(formData.qualification) &&
        formData.institution.trim().length >= 2 &&
        /^\d{4}$/.test(formData.graduationYear),
    },
    {
      id: 'address',
      index: '03',
      label: 'Contact & Address',
      done:
        formData.street.trim().length >= 4 &&
        formData.city.trim().length >= 2 &&
        formData.state.trim().length >= 2 &&
        formData.postalCode.trim().length >= 3 &&
        formData.country.trim().length >= 2,
    },
    {
      id: 'skills',
      index: '04',
      label: 'Skills & Statement',
      done: formData.skills.length > 0 && formData.statement.trim().length >= 20,
    },
    {
      id: 'declaration',
      index: '05',
      label: 'Declaration',
      done: formData.declaration,
    },
  ];

  const completedCount = sectionCompletion.filter((s) => s.done).length;
  const progressPercent = Math.round((completedCount / sectionCompletion.length) * 100);

  const updateField = <K extends keyof ApplicationFormData>(
    key: K,
    value: ApplicationFormData[K],
  ) => {
    const next = { ...formData, [key]: value };
    onChange(next);
    if (errors[key]) {
      const msg = validateField(key, next);
      setErrors((prev) => {
        const copy = { ...prev };
        if (msg) {
          copy[key] = msg;
        } else {
          delete copy[key];
        }
        return copy;
      });
    }
  };

  const handleBlur = (key: keyof ApplicationFormData) => {
    const msg = validateField(key, formData);
    setErrors((prev) => {
      const copy = { ...prev };
      if (msg) {
        copy[key] = msg;
      } else {
        delete copy[key];
      }
      return copy;
    });
  };

  const toggleSkill = (skill: string) => {
    const exists = formData.skills.includes(skill);
    const nextSkills = exists
      ? formData.skills.filter((s) => s !== skill)
      : [...formData.skills, skill];
    updateField('skills', nextSkills);
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    setImageError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setImageError('Please choose a PNG, JPEG, or WebP image file.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setImageError('Image size must be 2 MB or smaller.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoDataUrl', reader.result);
      }
    };
    reader.onerror = () => {
      setImageError('Could not read the selected image. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    updateField('photoDataUrl', '');
    setImageError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors = validateAll(formData);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const firstKey = Object.keys(clientErrors)[0];
      const targetEl = document.getElementById(`field-${firstKey}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.focus({ preventScroll: true });
      }
      return;
    }

    const backendErrors = await onSubmit(formData);
    if (backendErrors) {
      setErrors(backendErrors);
      const firstKey = Object.keys(backendErrors)[0];
      const targetEl = document.getElementById(`field-${firstKey}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      setErrors({});
    }
  };

  const handleResetClick = () => {
    setErrors({});
    setImageError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onReset();
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="mb-10 border-b border-slate-200 pb-8 lg:mb-12">
        <p className="font-sans text-xs font-medium tracking-widest text-slate-500">
          Admissions Cycle 2026–2027 · Online Registration
        </p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="max-w-2xl font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Online Application &amp; Registration Form
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Complete all required fields below. Submitting validates your record and
            generates a formatted, printable confirmation sheet.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="overflow-hidden rounded-sm border border-slate-200 bg-slate-100">
              {!heroImgFailed ? (
                <img
                  src={REGISTRY_HALL_IMAGE}
                  alt="Meridian Registry limestone admissions atrium with natural daylight"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-6 text-center">
                  <span className="font-serif text-lg font-medium text-slate-800">
                    Meridian Registry
                  </span>
                  <span className="mt-1 text-xs text-slate-500">Admissions Atrium</span>
                </div>
              )}
              <div className="border-t border-slate-200 bg-white px-4 py-3">
                <p className="font-serif text-xs italic text-slate-500">
                  Fig. 1 — Main Admissions Hall, Meridian Academic Registry
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <div className="flex items-baseline justify-between">
                <h2 className="text-xs font-semibold tracking-wider text-slate-900">
                  Form Progress
                </h2>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  {completedCount} / {sectionCompletion.length} sections ({progressPercent}%)
                </span>
              </div>
              <div className="mt-3 h-1 w-full overflow-hidden bg-slate-200">
                <div
                  className="h-full bg-[#1e3a8a] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <ol className="mt-5 space-y-2.5">
                {sectionCompletion.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#section-${sec.id}`}
                      className="flex items-center justify-between text-sm text-slate-600 transition-colors hover:text-slate-900"
                    >
                      <span>
                        <span className="mr-2.5 font-mono text-xs text-slate-400 tabular-nums">
                          {sec.index}
                        </span>
                        <span className={sec.done ? 'font-medium text-slate-900' : ''}>
                          {sec.label}
                        </span>
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          sec.done ? 'text-[#1e3a8a]' : 'text-slate-400'
                        }`}
                      >
                        {sec.done ? 'Complete' : 'Pending'}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500">
              <p className="font-semibold text-slate-700">Submission Notes</p>
              <p className="mt-2">
                Fields marked with an asterisk (<span className="text-red-700">*</span>) are
                required. Your formatted confirmation can be printed or downloaded as an
                HTML record immediately after submission.
              </p>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <form
            onSubmit={handleFormSubmit}
            noValidate
            className="rounded-sm border border-slate-200 bg-white px-6 py-8 sm:px-10 sm:py-10"
          >
            {serverError ? (
              <div
                role="alert"
                className="mb-8 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {serverError}
              </div>
            ) : null}

            {/* Section 01: Personal Details */}
            <section id="section-personal" className="scroll-mt-24 pb-10">
              <div className="border-b border-slate-200 pb-3">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  01. Personal Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your legal name and primary contact information as it should appear
                  on your registration slip.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-fullName"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ananya Deshmukh"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    className={getFieldClass(Boolean(errors.fullName))}
                  />
                  {errors.fullName ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-email"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Email Address <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.edu"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={getFieldClass(Boolean(errors.email))}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-phone"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Mobile Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (415) 555-0194"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    className={`${getFieldClass(Boolean(errors.phone))} font-mono tabular-nums`}
                  />
                  {errors.phone ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-dob"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Date of Birth <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-dob"
                    name="dob"
                    type="date"
                    value={formData.dob}
                    onChange={(e) => updateField('dob', e.target.value)}
                    onBlur={() => handleBlur('dob')}
                    className={`${getFieldClass(Boolean(errors.dob))} font-mono tabular-nums`}
                  />
                  {errors.dob ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.dob}</p>
                  ) : null}
                </div>

                <fieldset id="field-gender">
                  <legend className="mb-2 block text-sm font-medium text-slate-800">
                    Gender <span className="text-red-700">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {GENDER_OPTIONS.map((option) => {
                      const selected = formData.gender === option;
                      return (
                        <label
                          key={option}
                          className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-sm transition-colors ${
                            selected
                              ? 'border-[#1e3a8a] bg-slate-50 text-slate-900 font-medium'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="gender"
                            value={option}
                            checked={selected}
                            onChange={() => updateField('gender', option)}
                            className="h-3.5 w-3.5 accent-[#1e3a8a]"
                          />
                          <span className="truncate">{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.gender ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.gender}</p>
                  ) : null}
                </fieldset>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-photo"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Applicant Photograph{' '}
                    <span className="font-normal text-slate-500">(optional, max 2 MB)</span>
                  </label>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {formData.photoDataUrl ? (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-slate-300 bg-slate-100">
                        <img
                          src={formData.photoDataUrl}
                          alt="Applicant portrait preview"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={removePhoto}
                          aria-label="Remove uploaded photograph"
                          className="absolute right-1 top-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm bg-slate-900/80 text-white hover:bg-slate-900"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : null}

                    <div className="flex-1">
                      <input
                        ref={fileInputRef}
                        id="field-photo"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
                      >
                        <Upload className="h-4 w-4 text-slate-500" />
                        <span>{formData.photoDataUrl ? 'Replace Photo' : 'Upload Portrait'}</span>
                      </button>
                      <p className="mt-1.5 text-xs text-slate-500">
                        PNG, JPEG, or WebP. Displayed cleanly on your formatted confirmation slip.
                      </p>
                      {imageError || errors.photoDataUrl ? (
                        <p className="mt-1 text-xs text-red-700">
                          {imageError || errors.photoDataUrl}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 02: Academic Background */}
            <section
              id="section-academic"
              className="scroll-mt-24 border-t border-slate-200 py-10"
            >
              <div className="border-b border-slate-200 pb-3">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  02. Academic Background
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Specify the program you are registering for and your most recent academic
                  credentials.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-program"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Program Applying For <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="field-program"
                    name="program"
                    value={formData.program}
                    onChange={(e) => updateField('program', e.target.value)}
                    onBlur={() => handleBlur('program')}
                    className={getFieldClass(Boolean(errors.program))}
                  >
                    <option value="">Select a program</option>
                    {PROGRAMS.map((prog) => (
                      <option key={prog} value={prog}>
                        {prog}
                      </option>
                    ))}
                  </select>
                  {errors.program ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.program}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-qualification"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Highest Qualification <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="field-qualification"
                    name="qualification"
                    value={formData.qualification}
                    onChange={(e) => updateField('qualification', e.target.value)}
                    onBlur={() => handleBlur('qualification')}
                    className={getFieldClass(Boolean(errors.qualification))}
                  >
                    <option value="">Select qualification</option>
                    {QUALIFICATIONS.map((qual) => (
                      <option key={qual} value={qual}>
                        {qual}
                      </option>
                    ))}
                  </select>
                  {errors.qualification ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.qualification}</p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-institution"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Previous Institution / University <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-institution"
                    name="institution"
                    type="text"
                    placeholder="e.g. Pacific Institute of Technology"
                    value={formData.institution}
                    onChange={(e) => updateField('institution', e.target.value)}
                    onBlur={() => handleBlur('institution')}
                    className={getFieldClass(Boolean(errors.institution))}
                  />
                  {errors.institution ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.institution}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-graduationYear"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Graduation Year <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-graduationYear"
                    name="graduationYear"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="2026"
                    value={formData.graduationYear}
                    onChange={(e) =>
                      updateField('graduationYear', e.target.value.replace(/\D/g, '').slice(0, 4))
                    }
                    onBlur={() => handleBlur('graduationYear')}
                    className={`${getFieldClass(Boolean(errors.graduationYear))} font-mono tabular-nums`}
                  />
                  {errors.graduationYear ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.graduationYear}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-gpa"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    GPA / Percentage{' '}
                    <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="field-gpa"
                    name="gpa"
                    type="text"
                    placeholder="e.g. 3.85 / 4.00 or 88%"
                    value={formData.gpa}
                    onChange={(e) => updateField('gpa', e.target.value)}
                    className={`${getFieldClass(false)} font-mono tabular-nums`}
                  />
                </div>
              </div>
            </section>

            {/* Section 03: Contact & Address */}
            <section
              id="section-address"
              className="scroll-mt-24 border-t border-slate-200 py-10"
            >
              <div className="border-b border-slate-200 pb-3">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  03. Contact &amp; Mailing Address
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Provide your current residential or correspondence address.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-street"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Street Address <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-street"
                    name="street"
                    type="text"
                    autoComplete="street-address"
                    placeholder="410 Alderbrook Terrace, Apt 4B"
                    value={formData.street}
                    onChange={(e) => updateField('street', e.target.value)}
                    onBlur={() => handleBlur('street')}
                    className={getFieldClass(Boolean(errors.street))}
                  />
                  {errors.street ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.street}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-city"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    City <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Seattle"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    onBlur={() => handleBlur('city')}
                    className={getFieldClass(Boolean(errors.city))}
                  />
                  {errors.city ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.city}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-state"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    State / Province <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-state"
                    name="state"
                    type="text"
                    autoComplete="address-level1"
                    placeholder="Washington"
                    value={formData.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    onBlur={() => handleBlur('state')}
                    className={getFieldClass(Boolean(errors.state))}
                  />
                  {errors.state ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.state}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-postalCode"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Postal Code <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-postalCode"
                    name="postalCode"
                    type="text"
                    autoComplete="postal-code"
                    placeholder="98109"
                    value={formData.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                    onBlur={() => handleBlur('postalCode')}
                    className={`${getFieldClass(Boolean(errors.postalCode))} font-mono tabular-nums`}
                  />
                  {errors.postalCode ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.postalCode}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-country"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Country <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    placeholder="United States"
                    value={formData.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    onBlur={() => handleBlur('country')}
                    className={getFieldClass(Boolean(errors.country))}
                  />
                  {errors.country ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.country}</p>
                  ) : null}
                </div>
              </div>
            </section>

            {/* Section 04: Technical Skills & Statement */}
            <section
              id="section-skills"
              className="scroll-mt-24 border-t border-slate-200 py-10"
            >
              <div className="border-b border-slate-200 pb-3">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  04. Skills &amp; Statement of Purpose
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Select your technical strengths and summarize your goals for this program.
                </p>
              </div>

              <div className="mt-6 space-y-6">
                <fieldset id="field-skills">
                  <legend className="mb-2.5 block text-sm font-medium text-slate-800">
                    Technical Skills &amp; Interests <span className="text-red-700">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {SKILL_OPTIONS.map((skill) => {
                      const checked = formData.skills.includes(skill);
                      return (
                        <label
                          key={skill}
                          className={`flex min-h-10 cursor-pointer items-center gap-2.5 rounded-sm border px-3 py-2 text-sm transition-colors ${
                            checked
                              ? 'border-[#1e3a8a] bg-slate-50 font-medium text-slate-900'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="skills"
                            value={skill}
                            checked={checked}
                            onChange={() => toggleSkill(skill)}
                            className="h-3.5 w-3.5 accent-[#1e3a8a]"
                          />
                          <span className="truncate">{skill}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.skills ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.skills}</p>
                  ) : null}
                </fieldset>

                <div>
                  <label
                    htmlFor="field-portfolioUrl"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Portfolio or LinkedIn URL{' '}
                    <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="field-portfolioUrl"
                    name="portfolioUrl"
                    type="url"
                    placeholder="https://example.edu/your-profile"
                    value={formData.portfolioUrl}
                    onChange={(e) => updateField('portfolioUrl', e.target.value)}
                    onBlur={() => handleBlur('portfolioUrl')}
                    className={getFieldClass(Boolean(errors.portfolioUrl))}
                  />
                  {errors.portfolioUrl ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.portfolioUrl}</p>
                  ) : null}
                </div>

                <div>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <label
                      htmlFor="field-statement"
                      className="text-sm font-medium text-slate-800"
                    >
                      Statement of Purpose <span className="text-red-700">*</span>
                    </label>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {formData.statement.length} / {MAX_STATEMENT_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="field-statement"
                    name="statement"
                    rows={5}
                    maxLength={MAX_STATEMENT_LENGTH}
                    placeholder="Briefly describe your academic background, web development experience, and objectives..."
                    value={formData.statement}
                    onChange={(e) => updateField('statement', e.target.value)}
                    onBlur={() => handleBlur('statement')}
                    className={`${getFieldClass(Boolean(errors.statement))} leading-relaxed`}
                  />
                  {errors.statement ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.statement}</p>
                  ) : null}
                </div>
              </div>
            </section>

            {/* Section 05: Declaration & Submit */}
            <section
              id="section-declaration"
              className="scroll-mt-24 border-t border-slate-200 pt-10"
            >
              <h2 className="font-serif text-2xl font-semibold text-slate-900">
                05. Declaration &amp; Submission
              </h2>

              <label
                htmlFor="field-declaration"
                className={`mt-4 flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors ${
                  errors.declaration
                    ? 'border-red-300 bg-red-50/40'
                    : formData.declaration
                      ? 'border-[#1e3a8a]/50 bg-slate-50'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                }`}
              >
                <input
                  id="field-declaration"
                  name="declaration"
                  type="checkbox"
                  checked={formData.declaration}
                  onChange={(e) => updateField('declaration', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#1e3a8a]"
                />
                <span className="text-sm leading-relaxed text-slate-700">
                  I certify that the information submitted in this application is accurate and
                  complete to the best of my knowledge, and I understand that submitting this
                  form generates an official formatted registration summary.
                </span>
              </label>
              {errors.declaration ? (
                <p className="mt-1.5 text-xs text-red-700">{errors.declaration}</p>
              ) : null}

              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={handleResetClick}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset Form</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm bg-[#1e3a8a] px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172554] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                </button>
              </div>
            </section>
          </form>
        </div>
      </div>
    </div>
  );
}
