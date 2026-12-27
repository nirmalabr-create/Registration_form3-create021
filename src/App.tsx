import { useEffect, useState } from 'react';
import { ApplicationForm } from './components/ApplicationForm';
import { ConfirmationView } from './components/ConfirmationView';
import { GuidelinesView } from './components/GuidelinesView';
import { SourceFilesView } from './components/SourceFilesView';
import { TopBar } from './components/TopBar';
import {
  type AppView,
  type ApplicationFormData,
  EMPTY_FORM_DATA,
  SAMPLE_FORM_DATA,
  type SubmittedApplication,
} from './types';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('form');
  const [formData, setFormData] = useState<ApplicationFormData>(EMPTY_FORM_DATA);
  const [history, setHistory] = useState<SubmittedApplication[]>([]);
  const [currentRecord, setCurrentRecord] = useState<SubmittedApplication | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/applications')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.applications)) return;
        const list = data.applications as SubmittedApplication[];
        setHistory(list);
        if (list.length > 0) {
          setCurrentRecord((prev) => prev ?? list[0]);
        }
      })
      .catch(() => {
        // Ignore initial fetch errors when no records exist yet
      });
    return () => {
      active = false;
    };
  }, []);

  const navigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrimaryAction = () => {
    if (activeView === 'form') {
      setFormData(SAMPLE_FORM_DATA);
      setServerError(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setFormData(EMPTY_FORM_DATA);
      setServerError(null);
      navigate('form');
    }
  };

  const handleSubmit = async (
    payload: ApplicationFormData,
  ): Promise<Record<string, string> | null> => {
    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => null)) as {
        application?: SubmittedApplication;
        error?: string;
        errors?: Record<string, string>;
      } | null;

      if (!response.ok) {
        setServerError(body?.error || 'Could not submit the application. Please check your entries.');
        return body?.errors ?? null;
      }

      if (body?.application) {
        const saved = body.application;
        setCurrentRecord(saved);
        setHistory((prev) => [saved, ...prev.filter((item) => item.referenceId !== saved.referenceId)]);
        navigate('summary');
      }
      return null;
    } catch {
      setServerError('Network error while submitting your application. Please try again.');
      return null;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditCopy = (app: SubmittedApplication) => {
    setFormData({
      fullName: app.fullName,
      email: app.email,
      phone: app.phone,
      dob: app.dob,
      gender: app.gender,
      program: app.program,
      qualification: app.qualification,
      institution: app.institution,
      graduationYear: app.graduationYear,
      gpa: app.gpa,
      street: app.street,
      city: app.city,
      state: app.state,
      postalCode: app.postalCode,
      country: app.country,
      skills: [...app.skills],
      portfolioUrl: app.portfolioUrl,
      statement: app.statement,
      photoDataUrl: app.photoDataUrl,
      declaration: false,
    });
    setServerError(null);
    navigate('form');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-slate-900">
      <TopBar
        activeView={activeView}
        hasSubmission={history.length > 0}
        onNavigate={navigate}
        onPrimaryAction={handlePrimaryAction}
      />

      <main className="flex-1">
        {activeView === 'form' ? (
          <ApplicationForm
            formData={formData}
            onChange={setFormData}
            onSubmit={handleSubmit}
            onReset={() => {
              setFormData(EMPTY_FORM_DATA);
              setServerError(null);
            }}
            isSubmitting={isSubmitting}
            serverError={serverError}
          />
        ) : null}

        {activeView === 'summary' ? (
          <ConfirmationView
            application={currentRecord}
            history={history}
            onSelectApplication={(app) => {
              setCurrentRecord(app);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onEditCurrent={handleEditCopy}
            onStartNew={() => {
              setFormData(EMPTY_FORM_DATA);
              setServerError(null);
              navigate('form');
            }}
          />
        ) : null}

        {activeView === 'source' ? <SourceFilesView /> : null}

        {activeView === 'guidelines' ? (
          <GuidelinesView
            onGoToForm={() => navigate('form')}
            onGoToSource={() => navigate('source')}
          />
        ) : null}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm font-medium text-slate-800">
              Meridian Registry
            </span>
            <span aria-hidden="true">·</span>
            <span>Online Application &amp; Registration Portal</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('form')}
              className="cursor-pointer hover:text-slate-900"
            >
              Application
            </button>
            <button
              type="button"
              onClick={() => navigate('source')}
              className="cursor-pointer hover:text-slate-900"
            >
              Source Files
            </button>
            <button
              type="button"
              onClick={() => navigate('guidelines')}
              className="cursor-pointer hover:text-slate-900"
            >
              Guidelines
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
