interface GuidelinesViewProps {
  onGoToForm: () => void;
  onGoToSource: () => void;
}

export function GuidelinesView({ onGoToForm, onGoToSource }: GuidelinesViewProps) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-medium tracking-widest text-slate-500">
          Reference &amp; Deployment Guide
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-slate-900">
          Submission Guidelines
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          Review the required application fields, validation rules, and step-by-step
          instructions for hosting either the live cloud portal or the standalone PHP
          and jQuery files.
        </p>
      </div>

      <div className="divide-y divide-slate-200">
        <section className="py-8">
          <h2 className="font-serif text-2xl font-semibold text-slate-900">
            01. Required Information
          </h2>
          <dl className="mt-5 grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-slate-700">Personal Details</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                Full name, valid email address, contact number (7–15 digits), date of
                birth, and gender selection. An applicant portrait is optional (PNG, JPEG,
                or WebP up to 2 MB).
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-700">Academic Background</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                Program selection, highest qualification, previous institution name, and
                four-digit graduation year. GPA or percentage is optional.
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-700">Mailing Address</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                Street address, city, state or province, postal code, and country.
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-700">Skills &amp; Statement</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                At least one selected technical skill and a statement of purpose between
                20 and 1,500 characters. Portfolio links must begin with{' '}
                <span className="font-mono text-xs text-slate-800">http://</span> or{' '}
                <span className="font-mono text-xs text-slate-800">https://</span>.
              </dd>
            </div>
          </dl>
        </section>

        <section className="py-8">
          <h2 className="font-serif text-2xl font-semibold text-slate-900">
            02. Cloud Hosting Options
          </h2>
          <div className="mt-5 space-y-6 text-sm leading-relaxed text-slate-600">
            <div>
              <h3 className="font-semibold text-slate-900">
                Option A — Publish This Live Web App
              </h3>
              <p className="mt-1.5">
                Use the Publish control to deploy this live portal to a public cloud URL.
                It validates submissions on both the browser and the server, stores recent
                records during the server session, and formats each receipt for printing or
                HTML download.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                Option B — Run or Host the PHP &amp; jQuery Files
              </h3>
              <p className="mt-1.5">
                Open the Source Files tab to download{' '}
                <span className="font-mono text-xs text-slate-800">index.html</span>,{' '}
                <span className="font-mono text-xs text-slate-800">style.css</span>,{' '}
                <span className="font-mono text-xs text-slate-800">script.js</span>, and{' '}
                <span className="font-mono text-xs text-slate-800">submit.php</span>.
                Place all four files inside the same folder:
              </p>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-slate-700">
                <li>
                  For local testing with XAMPP, copy the folder into{' '}
                  <span className="font-mono text-xs">htdocs/registration/</span> and open{' '}
                  <span className="font-mono text-xs">
                    http://localhost/registration/
                  </span>
                  .
                </li>
                <li>
                  With PHP installed locally, run{' '}
                  <span className="font-mono text-xs">php -S localhost:8000</span> inside
                  the folder.
                </li>
                <li>
                  For free PHP cloud hosting, upload the four files to the{' '}
                  <span className="font-mono text-xs">htdocs/</span> directory of any
                  PHP-enabled host (such as InfinityFree or a PHP Docker service).
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onGoToForm}
              className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-sm bg-[#1e3a8a] px-5 py-2 text-sm font-medium text-white hover:bg-[#172554]"
            >
              Open Application Form
            </button>
            <button
              type="button"
              onClick={onGoToSource}
              className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-sm border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              View PHP &amp; jQuery Files
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
