'use client';

import { PORTFOLIO_CONTENT } from '@/data/content';
import { useState } from 'react';

type TabKey = 'terminal' | 'profile.ts' | 'stack.json' | 'certs.log';
type CmdKey = 'whoami' | 'projects' | 'stack' | 'certs' | 'contact';

const COMMANDS: { id: CmdKey; label: string; cmd: string }[] = [
  { id: 'whoami', label: 'whoami', cmd: 'whoami --verbose' },
  { id: 'projects', label: 'ls projects', cmd: 'ls -la ~/deployments' },
  { id: 'stack', label: 'stack', cmd: 'cat stack.json --summary' },
  { id: 'certs', label: 'certs', cmd: 'verify --credentials' },
  { id: 'contact', label: 'contact', cmd: 'echo $CONTACT_CHANNELS' }
];

export function TechWorkbench() {
  const { site, hero, about, selectedWork } = PORTFOLIO_CONTENT;
  const [activeTab, setActiveTab] = useState<TabKey>('terminal');
  const [activeCmd, setActiveCmd] = useState<CmdKey>('whoami');

  const liveProjects = selectedWork.items.filter((item) =>
    Boolean(item.liveUrl)
  );

  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-surface surface-card-shadow">
      {/* Workbench Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-elevated px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-live/85"
          />
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-accent-2/75"
          />
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-line-strong"
          />
          <span className="ml-2 font-mono text-[11px] text-muted">
            rafly@mataram:~/portfolio
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[10px] text-live">
          <span className="h-1.5 w-1.5 rounded-full bg-live" />
          READY
        </span>
      </div>

      {/* File / Console Tabs */}
      <div
        role="tablist"
        aria-label="Workbench views"
        className="flex overflow-x-auto border-b border-line bg-bg/65 font-mono text-xs"
      >
        {(
          ['terminal', 'profile.ts', 'stack.json', 'certs.log'] as TabKey[]
        ).map((tab) => {
          const selected = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 cursor-pointer border-r border-line px-3.5 py-2 transition-colors ${
                selected
                  ? 'border-b-2 border-b-accent bg-surface font-medium text-primary'
                  : 'text-muted hover:bg-surface/60 hover:text-primary'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Active Panel Content */}
      <div className="min-h-[312px] p-4 font-mono text-xs leading-relaxed sm:p-5">
        {activeTab === 'terminal' && (
          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              {/* Clickable Quick Commands */}
              <div className="flex flex-wrap items-center gap-1.5 pb-4">
                <span className="mr-1 text-[11px] text-muted">run:</span>
                {COMMANDS.map((c) => {
                  const isCurrent = activeCmd === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveCmd(c.id)}
                      className={`cursor-pointer rounded-[6px] border px-2.5 py-1 text-[11px] transition-colors ${
                        isCurrent
                          ? 'border-accent bg-accent text-accent-fg font-medium'
                          : 'border-line bg-bg text-muted hover:border-line-strong hover:text-primary'
                      }`}
                    >
                      $ {c.label}
                    </button>
                  );
                })}
              </div>

              {/* Command Echo */}
              <p className="text-muted">
                <span className="text-live">rafly@mataram</span>
                <span className="text-muted">:</span>
                <span className="text-accent">~</span>
                <span className="text-muted">$ </span>
                <span className="text-primary">
                  {COMMANDS.find((c) => c.id === activeCmd)?.cmd}
                </span>
              </p>

              {/* Command Output */}
              <div className="mt-3 space-y-2 border-l-2 border-accent-2/60 pl-3.5 text-muted">
                {activeCmd === 'whoami' && (
                  <>
                    <p className="text-primary font-medium">{site.fullName}</p>
                    <p>role      : {site.role}</p>
                    <p>location  : {site.location}</p>
                    <p>education : B.Eng. Informatics Engineering, UNRAM</p>
                    <p>status    : {hero.availability}</p>
                  </>
                )}

                {activeCmd === 'projects' && (
                  <div className="space-y-1.5">
                    <p className="text-primary">
                      total {selectedWork.items.length} projects (
                      {liveProjects.length} live on Vercel):
                    </p>
                    {liveProjects.map((p) => (
                      <p key={p.slug} className="truncate">
                        <span className="text-live">●</span> {p.number}{' '}
                        <span className="text-primary">{p.title}</span> —{' '}
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent underline-offset-2 hover:underline"
                        >
                          {p.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        </a>
                      </p>
                    ))}
                    <p className="pt-1 text-[11px] text-muted">
                      + {selectedWork.items.length - liveProjects.length}{' '}
                      internship, AR, &amp; ML research systems below ↓
                    </p>
                  </div>
                )}

                {activeCmd === 'stack' && (
                  <div className="space-y-1.5">
                    {hero.stackChips.map((chip) => (
                      <div
                        key={chip.name}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-primary">{chip.name}</span>
                        <span className="text-accent">
                          {chip.count} {chip.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeCmd === 'certs' && (
                  <div className="space-y-1.5">
                    {about.credentials.slice(0, 4).map((cred) => (
                      <p key={cred.id} className="leading-snug">
                        <span className="text-live">[OK]</span>{' '}
                        <span className="text-primary">{cred.year}</span> ·{' '}
                        {cred.title}
                      </p>
                    ))}
                  </div>
                )}

                {activeCmd === 'contact' && (
                  <div className="space-y-1.5">
                    <p>
                      email    :{' '}
                      <a
                        href={`mailto:${site.email}`}
                        className="text-accent hover:underline"
                      >
                        {site.email}
                      </a>
                    </p>
                    <p>
                      github   :{' '}
                      <a
                        href="https://github.com/Ridho2830"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        github.com/Ridho2830
                      </a>
                    </p>
                    <p>
                      resume   :{' '}
                      <a
                        href={site.cvUrl}
                        download="Rafly-Ridho-Sukardi-Resume.pdf"
                        className="text-accent hover:underline"
                      >
                        Rafly-Ridho-Sukardi-Resume.pdf
                      </a>
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-line pt-3 text-[11px] text-muted">
              <span>tip: press Ctrl/⌘ + K for quick command palette</span>
              <a href="#works" className="text-accent hover:underline">
                cd ./works →
              </a>
            </div>
          </div>
        )}

        {activeTab === 'profile.ts' && (
          <pre className="overflow-x-auto text-[12px] leading-relaxed text-muted">
            <code>
              <span className="text-accent">export const</span>{' '}
              <span className="text-primary">engineer</span> = {'{\n'}
              {'  '}name: <span className="text-live">&quot;{site.fullName}&quot;</span>,{'\n'}
              {'  '}role: <span className="text-live">&quot;{site.role}&quot;</span>,{'\n'}
              {'  '}location: <span className="text-live">&quot;{site.location}&quot;</span>,{'\n'}
              {'  '}education: <span className="text-live">&quot;University of Mataram&quot;</span>,{'\n'}
              {'  '}teachingAssistant: <span className="text-accent">4</span>,{' '}
              <span className="text-muted/70">{'// CS Labs'}</span>
              {'\n'}
              {'  '}registeredIP: <span className="text-live">&quot;HKI 000788321&quot;</span>,{'\n'}
              {'  '}focus: [
              <span className="text-live">&quot;Full-Stack&quot;</span>,{' '}
              <span className="text-live">&quot;Applied AI&quot;</span>,{' '}
              <span className="text-live">&quot;Spatial AR&quot;</span>]
              {'\n'}
              {'}'} <span className="text-accent">as const</span>;
            </code>
          </pre>
        )}

        {activeTab === 'stack.json' && (
          <pre className="overflow-x-auto text-[12px] leading-relaxed text-muted">
            <code>
              {'{\n'}
              {hero.stackChips.map((chip, i) => (
                <span key={chip.name}>
                  {'  '}
                  <span className="text-accent">&quot;{chip.name}&quot;</span>:{' '}
                  <span className="text-primary">
                    &quot;{chip.count} {chip.unit}&quot;
                  </span>
                  {i < hero.stackChips.length - 1 ? ',' : ''}
                  {'\n'}
                </span>
              ))}
              {'}'}
            </code>
          </pre>
        )}

        {activeTab === 'certs.log' && (
          <div className="space-y-2.5 text-[11.5px]">
            {about.credentials.map((cred) => (
              <div
                key={cred.id}
                className="rounded-[6px] border border-line bg-bg/70 px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-live">VERIFIED · {cred.year}</span>
                  <span className="truncate text-muted">{cred.issuer}</span>
                </div>
                <p className="mt-1 text-primary">{cred.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
