import React from 'react';
import { Download } from 'lucide-react';
import { PORTFOLIO_CONFIG, RESUME_DATA } from '../../data/portfolioData';

export const ResumeWindow: React.FC = () => {
  const handleDownloadResume = () => {
    const htmlDoc = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${PORTFOLIO_CONFIG.name} — Resume</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #111827; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { font-size: 30px; margin: 0 0 6px; letter-spacing: -0.02em; }
  .meta { color: #4B5563; font-size: 14px; margin-bottom: 24px; }
  h2 { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #6B7280; border-bottom: 1px solid #E5E7EB; padding-bottom: 6px; margin-top: 26px; }
  .item { margin-top: 12px; }
  .role { font-weight: 700; font-size: 15px; }
  .sub { color: #4B5563; font-size: 13px; }
  ul { margin: 8px 0 0; padding-left: 18px; font-size: 14px; color: #374151; }
  li { margin-bottom: 5px; }
</style>
</head>
<body>
  <h1>${PORTFOLIO_CONFIG.name}</h1>
  <div class="meta">${PORTFOLIO_CONFIG.course} · ${PORTFOLIO_CONFIG.location} · ${PORTFOLIO_CONFIG.email} · superdragon.in</div>
  <h2>Education</h2>
  ${RESUME_DATA.education
    .map(
      (ed) => `<div class="item"><div class="role">${ed.degree}</div><div class="sub">${ed.institution} — ${ed.location} (${ed.period})</div><p style="font-size:14px;color:#374151;margin:6px 0 0;">${ed.focus}</p></div>`
    )
    .join('')}
  <h2>Experience</h2>
  ${RESUME_DATA.experience
    .map(
      (exp) => `<div class="item"><div class="role">${exp.role}</div><div class="sub">${exp.org} · ${exp.period}</div><ul>${exp.points.map((pt) => `<li>${pt}</li>`).join('')}</ul></div>`
    )
    .join('')}
  <h2>Core Skills</h2>
  <p style="font-size:14px;color:#374151;">${RESUME_DATA.skills.join(' · ')}</p>
  <h2>Toolkit</h2>
  <p style="font-size:14px;color:#374151;">${RESUME_DATA.tools.join(' · ')}</p>
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yash-Wajge-Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#F1F5F9] dark:bg-[#141416] transition-colors duration-500">
      {/* Preview Toolbar */}
      <div className="shrink-0 bg-white dark:bg-[#232326] border-b border-[#E5E7EB] dark:border-white/10 px-5 py-2.5 flex items-center justify-between gap-3 transition-colors duration-500">
        <div className="text-[12.5px] text-[#6B7280] dark:text-[#AEAEB2] truncate">
          Preview · <span className="font-medium text-[#111827] dark:text-[#F5F5F7]">Resume.pdf</span>
        </div>
        <button
          type="button"
          onClick={handleDownloadResume}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[9px] bg-[#111827] dark:bg-white text-white dark:text-[#111827] text-[12.5px] font-medium hover:bg-[#1F2937] dark:hover:bg-[#E5E7EB] transition-colors shrink-0"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Download Resume</span>
        </button>
      </div>

      {/* Document Page Sheet */}
      <div className="flex-1 min-h-0 overflow-y-auto mac-scroll p-4 sm:p-7 selectable-text">
        <article className="mx-auto max-w-[650px] bg-white dark:bg-[#1E1E21] rounded-[12px] shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] border border-transparent dark:border-white/8 p-6 sm:p-9 space-y-6 transition-colors duration-500">
          <header className="pb-5 border-b border-[#E5E7EB] dark:border-white/10">
            <h2 className="text-[28px] font-bold tracking-[-0.03em] text-[#111827] dark:text-[#F5F5F7]">
              {PORTFOLIO_CONFIG.name}
            </h2>
            <p className="mt-1 text-[14px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {PORTFOLIO_CONFIG.roleLine}
            </p>
            <p className="mt-1.5 text-[12.5px] text-[#6B7280] dark:text-[#AEAEB2]">
              {PORTFOLIO_CONFIG.location} · {PORTFOLIO_CONFIG.email} · superdragon.in
            </p>
          </header>

          <section>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
              Education
            </h3>
            {RESUME_DATA.education.map((ed) => (
              <div key={ed.degree} className="mt-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-[15.5px] font-semibold text-[#111827] dark:text-[#F5F5F7]">{ed.degree}</h4>
                  <span className="text-[12px] text-[#9CA3AF] dark:text-[#8E8E93] shrink-0">{ed.period}</span>
                </div>
                <p className="text-[13.5px] text-[#4B5563] dark:text-[#D1D5DB] mt-0.5">{ed.institution}</p>
                <p className="text-[13.5px] text-[#6B7280] dark:text-[#AEAEB2] mt-1.5 leading-relaxed">{ed.focus}</p>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
              Experience
            </h3>
            <div className="mt-2.5 space-y-5">
              {RESUME_DATA.experience.map((exp) => (
                <div key={exp.role}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-[15.5px] font-semibold text-[#111827] dark:text-[#F5F5F7]">{exp.role}</h4>
                    <span className="text-[12px] text-[#9CA3AF] dark:text-[#8E8E93] shrink-0">{exp.period}</span>
                  </div>
                  <p className="text-[13px] font-medium text-[#6B7280] dark:text-[#AEAEB2] mt-0.5">{exp.org}</p>
                  <ul className="mt-2 space-y-1.5 text-[13.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.6]">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold shrink-0">·</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="grid sm:grid-cols-2 gap-5 pt-4 border-t border-[#E5E7EB] dark:border-white/10">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
                Skills
              </h3>
              <p className="mt-2 text-[13.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.7]">
                {RESUME_DATA.skills.join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] dark:text-[#8E8E93]">
                Toolkit
              </h3>
              <p className="mt-2 text-[13.5px] text-[#374151] dark:text-[#D1D5DB] leading-[1.7]">
                {RESUME_DATA.tools.join(' · ')}
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
