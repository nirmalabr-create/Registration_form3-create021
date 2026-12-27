import { Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';
import { ASSIGNMENT_FILES, type AssignmentFile } from '../data/assignmentBundle';

export function SourceFilesView() {
  const [selectedId, setSelectedId] = useState<AssignmentFile['id']>('php');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFile =
    ASSIGNMENT_FILES.find((file) => file.id === selectedId) ?? ASSIGNMENT_FILES[0];

  const handleCopy = async (file: AssignmentFile) => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopiedId(file.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === file.id ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownload = (file: AssignmentFile) => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    ASSIGNMENT_FILES.forEach((file, index) => {
      window.setTimeout(() => handleDownload(file), index * 180);
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-slate-500">
            Standalone Assignment Package · HTML, CSS, JS, jQuery &amp; PHP
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-slate-900">
            Source Files
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            This live cloud app runs on Node.js and Express. Below are the matching
            standalone HTML, CSS, JavaScript, jQuery, and PHP files ready to run on any
            PHP host such as XAMPP, Apache, InfinityFree, or Render.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadAll}
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm bg-[#1e3a8a] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#172554]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download All 4 Files</span>
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <nav aria-label="Source files" className="lg:col-span-3">
          <div className="divide-y divide-slate-200 border border-slate-200 bg-white">
            {ASSIGNMENT_FILES.map((file) => {
              const isSelected = file.id === activeFile.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setSelectedId(file.id)}
                  className={`flex w-full cursor-pointer flex-col items-start px-4 py-3.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-slate-50 text-slate-900'
                      : 'bg-white text-slate-600 hover:bg-slate-50/70 hover:text-slate-900'
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-medium ${
                      isSelected ? 'text-[#1e3a8a]' : 'text-slate-900'
                    }`}
                  >
                    {file.filename}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500">{file.language}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="min-w-0 lg:col-span-9">
          <div className="overflow-hidden rounded-sm border border-slate-200 bg-white">
            <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-medium text-slate-900">
                    {activeFile.filename}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeFile.language}</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{activeFile.role}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(activeFile)}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-100"
                >
                  {copiedId === activeFile.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1e3a8a]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(activeFile)}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            <pre className="max-h-[620px] overflow-auto bg-[#0f172a] p-5 font-mono text-xs leading-relaxed text-slate-100">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
