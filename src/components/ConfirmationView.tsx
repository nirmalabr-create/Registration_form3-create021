import { Download, ExternalLink, FileEdit, Plus, Printer } from 'lucide-react';
import type { SubmittedApplication } from '../types';

interface ConfirmationViewProps {
  application: SubmittedApplication | null;
  history: SubmittedApplication[];
  onSelectApplication: (app: SubmittedApplication) => void;
  onEditCurrent: (app: SubmittedApplication) => void;
  onStartNew: () => void;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getSafeExternalUrl(raw: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

function buildDownloadableHtml(app: SubmittedApplication): string {
  const safeUrl = getSafeExternalUrl(app.portfolioUrl);
  const photoMarkup = app.photoDataUrl
    ? `<img src="${escapeHtml(app.photoDataUrl)}" alt="Applicant portrait" style="width:96px;height:96px;object-fit:cover;border:1px solid #cbd5e1;border-radius:2px;" />`
    : '';
  const addressHtml = escapeHtml(app.formattedAddress).replaceAll('\n', '<br />');
  const statementHtml = escapeHtml(app.statement).replaceAll('\n', '<br />');
  const skillsText = escapeHtml(app.skills.join(' · '));

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Registration Record — ${escapeHtml(app.referenceId)}</title>
  <style>
    body { font-family: Georgia, serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px 16px; }
    .sheet { max-width: 780px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; padding: 48px; }
    .kicker { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #64748b; }
    h1 { font-size: 32px; margin: 8px 0 4px; font-weight: 600; }
    h2 { font-family: system-ui, sans-serif; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; margin: 32px 0 16px; }
    .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; border-bottom: 2px solid #0f172a; padding-bottom: 24px; }
    .meta { font-family: ui-monospace, monospace; font-size: 12px; color: #475569; text-align: right; line-height: 1.7; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 28px; font-family: system-ui, sans-serif; font-size: 14px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 4px; }
    .value { color: #0f172a; font-weight: 500; line-height: 1.5; }
    .full { grid-column: 1 / -1; }
    .statement { font-family: Georgia, serif; font-size: 15px; line-height: 1.75; color: #1e293b; background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; }
    .footer { margin-top: 36px; padding-top: 16px; border-top: 1px solid #cbd5e1; font-family: system-ui, sans-serif; font-size: 12px; color: #64748b; display: flex; justify-content: space-between; }
    @media print { body { background: #fff; padding: 0; } .sheet { border: none; padding: 0; } }
  </style>
</head>
<body>
  <article class="sheet">
    <div class="top">
      <div>
        <div class="kicker">Meridian Registry · Official Registration Summary</div>
        <h1>${escapeHtml(app.fullName)}</h1>
        <div style="font-family:system-ui,sans-serif;font-size:14px;color:#475569;">${escapeHtml(app.program)}</div>
      </div>
      <div style="display:flex;gap:16px;align-items:flex-start;">
        <div class="meta">
          <div>Ref: ${escapeHtml(app.referenceId)}</div>
          <div>Submitted: ${escapeHtml(app.submittedAt)}</div>
          <div>Status: Recorded</div>
        </div>
        ${photoMarkup}
      </div>
    </div>

    <h2>01. Personal Information</h2>
    <div class="grid">
      <div><div class="label">Full Name</div><div class="value">${escapeHtml(app.fullName)}</div></div>
      <div><div class="label">Gender</div><div class="value">${escapeHtml(app.gender)}</div></div>
      <div><div class="label">Email Address</div><div class="value">${escapeHtml(app.email)}</div></div>
      <div><div class="label">Mobile Number</div><div class="value">${escapeHtml(app.phone)}</div></div>
      <div><div class="label">Date of Birth</div><div class="value">${escapeHtml(app.formattedDob)}</div></div>
    </div>

    <h2>02. Academic Credentials</h2>
    <div class="grid">
      <div><div class="label">Program Selected</div><div class="value">${escapeHtml(app.program)}</div></div>
      <div><div class="label">Highest Qualification</div><div class="value">${escapeHtml(app.qualification)}</div></div>
      <div><div class="label">Previous Institution</div><div class="value">${escapeHtml(app.institution)}</div></div>
      <div><div class="label">Graduation Year</div><div class="value">${escapeHtml(app.graduationYear)}</div></div>
      ${app.gpa ? `<div><div class="label">GPA / Percentage</div><div class="value">${escapeHtml(app.gpa)}</div></div>` : ''}
    </div>

    <h2>03. Mailing Address</h2>
    <div class="grid">
      <div class="full"><div class="label">Correspondence Address</div><div class="value">${addressHtml}</div></div>
    </div>

    <h2>04. Skills &amp; Statement of Purpose</h2>
    <div class="grid">
      <div class="full"><div class="label">Selected Skills</div><div class="value">${skillsText}</div></div>
      ${safeUrl ? `<div class="full"><div class="label">Portfolio / Profile</div><div class="value"><a href="${escapeHtml(safeUrl)}" style="color:#1e3a8a;">${escapeHtml(safeUrl)}</a></div></div>` : ''}
      <div class="full"><div class="label">Statement of Purpose</div><div class="statement">${statementHtml}</div></div>
    </div>

    <div class="footer">
      <span>Declaration confirmed by applicant on ${escapeHtml(app.submittedAt)}</span>
      <span>Meridian Registry · Admissions Office</span>
    </div>
  </article>
</body>
</html>`;
}

export function ConfirmationView({
  application,
  history,
  onSelectApplication,
  onEditCurrent,
  onStartNew,
}: ConfirmationViewProps) {
  if (!application) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-widest text-slate-500">
            Registration Record
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-slate-900">
            No submitted record yet
          </h1>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-600">
          Complete and submit the online registration form to generate your formatted,
          printable confirmation summary. You can also choose Fill Sample in the header to
          test a full submission immediately.
        </p>
        <button
          type="button"
          onClick={onStartNew}
          className="mt-8 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm bg-[#1e3a8a] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#172554]"
        >
          <Plus className="h-4 w-4" />
          <span>Go to Application Form</span>
        </button>
      </div>
    );
  }

  const safePortfolioUrl = getSafeExternalUrl(application.portfolioUrl);

  const handleDownloadHtml = () => {
    const html = buildDownloadableHtml(application);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${application.referenceId}-summary.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="no-print mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#1e3a8a]">
            Submission Confirmed · Formatted Record
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
            Application Summary
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm bg-[#1e3a8a] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#172554]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print Summary</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download HTML</span>
          </button>
          <button
            type="button"
            onClick={() => onEditCurrent(application)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
          >
            <FileEdit className="h-3.5 w-3.5" />
            <span>Edit Copy</span>
          </button>
        </div>
      </div>

      {/* Formal Printable Registration Sheet */}
      <article className="print-sheet rounded-sm border border-slate-300 bg-white px-6 py-8 sm:px-12 sm:py-12">
        <header className="flex flex-col gap-6 border-b-2 border-slate-900 pb-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium tracking-widest text-slate-500">
              Meridian Registry · Admissions Record
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {application.fullName}
            </h2>
            <p className="mt-2 text-sm font-medium text-[#1e3a8a]">{application.program}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>{application.email}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{application.phone}</span>
            </div>
          </div>

          <div className="flex items-start gap-5 sm:shrink-0">
            <dl className="space-y-1.5 text-left font-mono text-xs text-slate-600 tabular-nums sm:text-right">
              <div>
                <dt className="inline text-slate-400">Ref: </dt>
                <dd className="inline font-medium text-slate-900">
                  {application.referenceId}
                </dd>
              </div>
              <div>
                <dt className="inline text-slate-400">Filed: </dt>
                <dd className="inline">{application.submittedAt}</dd>
              </div>
              <div>
                <dt className="inline text-slate-400">Status: </dt>
                <dd className="inline font-medium text-[#1e3a8a]">Recorded</dd>
              </div>
            </dl>

            {application.photoDataUrl ? (
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-sm border border-slate-300 bg-slate-100">
                <img
                  src={application.photoDataUrl}
                  alt={`Portrait of ${application.fullName}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
          </div>
        </header>

        <div className="divide-y divide-slate-200">
          {/* 01. Personal Details */}
          <section className="py-8">
            <h3 className="text-xs font-semibold tracking-widest text-[#1e3a8a]">
              01. Personal Details
            </h3>
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-slate-500">Full Name</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {application.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Date of Birth</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                  {application.formattedDob}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Gender</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {application.gender}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Email Address</dt>
                <dd className="mt-1 break-all text-sm font-medium text-slate-900">
                  {application.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Mobile Number</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                  {application.phone}
                </dd>
              </div>
            </dl>
          </section>

          {/* 02. Academic Background */}
          <section className="py-8">
            <h3 className="text-xs font-semibold tracking-widest text-[#1e3a8a]">
              02. Academic Credentials
            </h3>
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Program Selected</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {application.program}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Highest Qualification</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {application.qualification}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Previous Institution</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {application.institution}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs text-slate-500">Graduation Year</dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                    {application.graduationYear}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">GPA / Percentage</dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                    {application.gpa || 'Not provided'}
                  </dd>
                </div>
              </div>
            </dl>
          </section>

          {/* 03. Mailing Address */}
          <section className="py-8">
            <h3 className="text-xs font-semibold tracking-widest text-[#1e3a8a]">
              03. Contact &amp; Mailing Address
            </h3>
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Residential Address</dt>
                <dd className="mt-1 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900">
                  {application.formattedAddress}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Postal Code</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                  {application.postalCode}
                </dd>
              </div>
            </dl>
          </section>

          {/* 04. Skills & Statement */}
          <section className="py-8">
            <h3 className="text-xs font-semibold tracking-widest text-[#1e3a8a]">
              04. Skills &amp; Statement of Purpose
            </h3>
            <dl className="mt-5 space-y-6">
              <div>
                <dt className="text-xs text-slate-500">Technical Skills &amp; Interests</dt>
                <dd className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900">
                  {application.skills.join(' · ')}
                </dd>
              </div>

              {safePortfolioUrl ? (
                <div>
                  <dt className="text-xs text-slate-500">Portfolio / LinkedIn</dt>
                  <dd className="mt-1">
                    <a
                      href={safePortfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 break-all text-sm font-medium text-[#1e3a8a] underline decoration-[#1e3a8a]/30 underline-offset-4 hover:decoration-[#1e3a8a]"
                    >
                      <span>{safePortfolioUrl}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </dd>
                </div>
              ) : null}

              <div>
                <dt className="text-xs text-slate-500">Statement of Purpose</dt>
                <dd className="mt-2 rounded-sm border border-slate-200 bg-slate-50/70 px-6 py-5 font-serif text-[15px] leading-relaxed text-slate-800 whitespace-pre-line">
                  {application.statement}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <footer className="mt-4 flex flex-col gap-2 border-t border-slate-300 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Applicant declaration confirmed on{' '}
            <span className="font-mono tabular-nums">{application.submittedAt}</span>
          </span>
          <span className="font-serif italic text-slate-600">
            Meridian Registry · Official Copy
          </span>
        </footer>
      </article>

      {/* Session Archive Table (if more than one application has been submitted) */}
      {history.length > 1 ? (
        <section className="no-print mt-12 border-t border-slate-200 pt-8">
          <h2 className="font-serif text-xl font-semibold text-slate-900">
            Recent Submissions in This Session
          </h2>
          <div className="mt-4 overflow-x-auto border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                <tr>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Applicant</th>
                  <th className="px-4 py-3">Program</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {history.map((item) => {
                  const isCurrent = item.referenceId === application.referenceId;
                  return (
                    <tr
                      key={item.referenceId}
                      className={isCurrent ? 'bg-slate-50/70' : 'hover:bg-slate-50/40'}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        {item.referenceId}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                        {item.fullName}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{item.program}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {item.submittedAt}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectApplication(item)}
                          className={`cursor-pointer text-xs font-medium ${
                            isCurrent
                              ? 'text-slate-400'
                              : 'text-[#1e3a8a] hover:underline'
                          }`}
                        >
                          {isCurrent ? 'Viewing' : 'View Record'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </div>
  );
}
