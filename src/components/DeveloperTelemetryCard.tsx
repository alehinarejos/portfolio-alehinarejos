import { useState, useEffect } from 'react';
import { Terminal, Play, CheckCircle2, Clock, Cpu, Activity } from 'lucide-react';
import { type Language } from '../data/translations';
import { SpotlightCard } from './MotionPrimitives';

interface DeveloperTelemetryCardProps {
  lang: Language;
}

type TabId = 'profile' | 'impact' | 'audit';

export function DeveloperTelemetryCard({ lang }: DeveloperTelemetryCardProps) {
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [valenciaTime, setValenciaTime] = useState<string>('');
  const [auditRunning, setAuditRunning] = useState(false);
  const [auditStep, setAuditStep] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', {
          timeZone: 'Europe/Madrid',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setValenciaTime(`${formatted} CET`);
      } catch {
        setValenciaTime('Valencia, ES');
      }
    };

    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, [lang]);

  const runLiveAudit = () => {
    setActiveTab('audit');
    if (auditRunning) return;
    setAuditRunning(true);
    setAuditStep(1);

    setTimeout(() => setAuditStep(2), 380);
    setTimeout(() => setAuditStep(3), 820);
    setTimeout(() => {
      setAuditStep(4);
      setAuditRunning(false);
    }, 1300);
  };

  const auditLines =
    lang === 'en'
      ? [
          { label: 'tsc --noEmit (Strict TypeScript)', result: '0 errors · PASS' },
          { label: 'WebGL Volumetric Shader Pipeline', result: '60 FPS GPU · ACTIVE' },
          { label: 'Bundle & Core Web Vitals Check', result: '99 / 100 · OPTIMAL' },
          { label: 'Availability Status (Valencia / Remote)', result: 'READY TO DEPLOY' },
        ]
      : [
          { label: 'tsc --noEmit (TypeScript Estricto)', result: '0 errores · OK' },
          { label: 'Motor Shader WebGL Volumétrico', result: '60 FPS GPU · ACTIVO' },
          { label: 'Rendimiento & Core Web Vitals', result: '99 / 100 · ÓPTIMO' },
          { label: 'Estado Operativo (Valencia / Remoto)', result: 'DISPONIBLE 100%' },
        ];

  return (
    <SpotlightCard className="telemetry-ide-card" enableTilt maxTilt={3}>
      {/* IDE Window Top Bar */}
      <div className="telemetry-ide-topbar">
        <div className="traffic-lights">
          <span className="traffic-dot red" />
          <span className="traffic-dot yellow" />
          <span className="traffic-dot green" />
        </div>

        <div className="telemetry-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'profile'}
            onClick={() => setActiveTab('profile')}
            className={`telemetry-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          >
            perfil.ts
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'impact'}
            onClick={() => setActiveTab('impact')}
            className={`telemetry-tab-btn ${activeTab === 'impact' ? 'active' : ''}`}
          >
            metricas.json
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'audit'}
            onClick={() => {
              setActiveTab('audit');
              if (auditStep === 0) runLiveAudit();
            }}
            className={`telemetry-tab-btn ${activeTab === 'audit' ? 'active' : ''}`}
          >
            diagnostico.sh
          </button>
        </div>
      </div>

      {/* Identity Header Strip inside Card */}
      <div className="telemetry-identity-strip">
        <div className="telemetry-avatar-wrap">
          <img
            src="/image-pc.webp"
            alt="Alejandro Hinarejos"
            className="telemetry-avatar-img"
            loading="lazy"
          />
          <span className="telemetry-online-ring" />
        </div>
        <div className="telemetry-identity-meta">
          <span className="telemetry-identity-name">Alejandro Hinarejos</span>
          <span className="telemetry-identity-sub">
            Full-Stack Engineer · DAM + DAW
          </span>
        </div>
        <div className="telemetry-clock-pill" title="Hora local en Valencia">
          <Clock size={11} />
          <span>{valenciaTime}</span>
        </div>
      </div>

      {/* Interactive Code / Telemetry Body */}
      <div className="telemetry-code-viewport">
        {activeTab === 'profile' && (
          <pre className="telemetry-code-pre">
            <code>
              <span className="tok-kw">export const</span>{' '}
              <span className="tok-id">engineer</span> = {'{\n'}
              {'  '}
              <span className="tok-prop">location</span>:{' '}
              <span className="tok-str">'Valencia, ES'</span>,{'\n'}
              {'  '}
              <span className="tok-prop">focus</span>: [
              <span className="tok-str">'React 19'</span>,{' '}
              <span className="tok-str">'TypeScript'</span>,{' '}
              <span className="tok-str">'Next.js'</span>],{'\n'}
              {'  '}
              <span className="tok-prop">backend</span>: [
              <span className="tok-str">'Node.js'</span>,{' '}
              <span className="tok-str">'PHP / Laravel'</span>,{' '}
              <span className="tok-str">'REST'</span>],{'\n'}
              {'  '}
              <span className="tok-prop">mobile</span>:{' '}
              <span className="tok-str">'Swift & SwiftUI (iOS)'</span>,{'\n'}
              {'  '}
              <span className="tok-prop">degrees</span>: [
              <span className="tok-str">'CFGS DAW'</span>,{' '}
              <span className="tok-str">'CFGS DAM'</span>],{'\n'}
              {'  '}
              <span className="tok-prop">available</span>:{' '}
              <span className="tok-bool">true</span>
              {'\n};'}
            </code>
          </pre>
        )}

        {activeTab === 'impact' && (
          <pre className="telemetry-code-pre">
            <code>
              {'{\n'}
              {'  '}
              <span className="tok-prop">"company"</span>:{' '}
              <span className="tok-str">"Digital Value S.L."</span>,{'\n'}
              {'  '}
              <span className="tok-prop">"tenure"</span>:{' '}
              <span className="tok-str">
                {lang === 'en' ? '"1 yr 2 mos"' : '"1 año 2 meses"'}
              </span>
              ,{'\n'}
              {'  '}
              <span className="tok-prop">"loadTimeDelta"</span>:{' '}
              <span className="tok-bool">"-20%"</span>,{'\n'}
              {'  '}
              <span className="tok-prop">"deliveryVelocity"</span>:{' '}
              <span className="tok-bool">"+30%"</span>,{'\n'}
              {'  '}
              <span className="tok-prop">"certifications"</span>:{' '}
              <span className="tok-num">5</span>,{'\n'}
              {'  '}
              <span className="tok-prop">"architecture"</span>:{' '}
              <span className="tok-str">"Modular UI + MVC"</span>
              {'\n}'}
            </code>
          </pre>
        )}

        {activeTab === 'audit' && (
          <div className="telemetry-audit-console">
            <div className="audit-cmd-line">
              <Terminal size={12} />
              <span>$ pnpm verify:architecture --strict</span>
            </div>
            <div className="audit-steps-list">
              {auditLines.map((line, i) => {
                const done = auditStep > i || (!auditRunning && auditStep === 4);
                const active = auditRunning && auditStep === i + 1;
                if (auditStep < i + 1 && auditStep !== 4) return null;
                return (
                  <div key={i} className={`audit-step-row ${done ? 'done' : ''}`}>
                    <span className="audit-step-left">
                      {active ? (
                        <Activity size={12} className="spin-pulse" />
                      ) : (
                        <CheckCircle2 size={12} className="audit-ok-icon" />
                      )}
                      <span>{line.label}</span>
                    </span>
                    <span className="audit-step-badge">{line.result}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer Action Bar */}
      <div className="telemetry-ide-footer">
        <span className="telemetry-status-left">
          <Cpu size={12} />
          <span>UTF-8 · TypeScript 6.0 · React 19</span>
        </span>
        <button type="button" onClick={runLiveAudit} className="telemetry-run-btn">
          <Play size={11} />
          <span>
            {auditRunning
              ? lang === 'en'
                ? 'Running...'
                : 'Ejecutando...'
              : lang === 'en'
              ? 'Run Diagnostics'
              : 'Ejecutar Diagnóstico'}
          </span>
        </button>
      </div>
    </SpotlightCard>
  );
}
