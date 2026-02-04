import { useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import {
  Activity,
  Cpu,
  GitBranch,
  KeyRound,
  Link2,
  Moon,
  PlugZap,
  Shield,
  Sun,
  Timer,
  Wallet,
} from 'lucide-react'
import {
  connections,
  crons,
  missingTools,
  projects,
  security,
  skills,
  subAgents,
  systemHealth,
  usage,
} from './mock'

const PASSWORD = 'IWThalassa4!'

type Theme = 'dark' | 'light'

function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const saved = (localStorage.getItem('mc_theme') as Theme | null) ?? 'dark'
    setTheme(saved)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('mc_theme', theme)
  }, [theme])

  return { theme, setTheme }
}

function Badge({ tone, children }: { tone: 'good' | 'warn' | 'bad' | 'neutral'; children: React.ReactNode }) {
  return (
    <span
      className={clsx(
        'mc-pill inline-flex items-center gap-2 px-2.5 py-1 text-xs',
        tone === 'good' && 'border-good/30 bg-good/10 text-fg',
        tone === 'warn' && 'border-warn/35 bg-warn/10 text-fg',
        tone === 'bad' && 'border-bad/35 bg-bad/10 text-fg',
        tone === 'neutral' && 'text-fg'
      )}
    >
      {children}
    </span>
  )
}

function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mc-card p-5">
      <header className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-border/10 bg-card/60">
            {icon}
          </span>
          <h2 className="text-sm font-semibold tracking-wide text-fg">{title}</h2>
        </div>
      </header>
      {children}
    </section>
  )
}

function ThemeToggle({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="mc-pill inline-flex items-center gap-2 px-3 py-2 text-sm text-fg hover:opacity-90 transition"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}

function Login({ onOk }: { onOk: () => void }) {
  const { theme, setTheme } = useTheme()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 mc-grid opacity-60" />

      <div className="relative mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <div className="text-xs tracking-[0.25em] text-muted/70">MISSION CONTROL</div>
            <h1 className="mt-2 text-2xl font-semibold text-fg">Access Gateway</h1>
          </div>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>

        <div className="mc-card p-6">
          <p className="text-sm text-muted/70">Enter the passphrase to continue.</p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (password === PASSWORD) {
                localStorage.setItem('mc_auth', '1')
                onOk()
              } else {
                setError('Mot de passe incorrect.')
              }
            }}
            className="mt-6 space-y-4"
          >
            <label className="block">
              <span className="text-xs font-medium text-muted/70">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError(null)
                }}
                className="mt-2 w-full rounded-2xl border border-border/10 bg-transparent px-4 py-3 text-fg outline-none focus:ring-2 focus:ring-accent/60"
                placeholder="••••••••••"
                autoFocus
              />
            </label>

            {error ? (
              <div className="rounded-2xl border border-bad/30 bg-bad/10 px-4 py-3 text-sm text-fg">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-2xl bg-fg px-4 py-3 text-sm font-semibold text-bg hover:opacity-90 transition"
            >
              Authenticate
            </button>
          </form>
        </div>

        <div className="mt-6 text-center text-xs text-muted/60">Prototype auth (local-only).</div>
      </div>
    </div>
  )
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { theme, setTheme } = useTheme()

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 mc-grid opacity-55" />

      <div className="relative mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs tracking-[0.35em] text-muted/70">MISSION CONTROL</div>
            <h1 className="mt-2 text-3xl font-semibold text-fg">Monitoring Dashboard</h1>
            <p className="mt-2 max-w-xl text-sm text-muted/70">
              Futuristic minimal overview — mock data for now.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <button className="mc-pill px-3 py-2 text-sm text-fg hover:opacity-90" onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-8">
            <Card title="Skills" icon={<Cpu size={16} />}>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <Badge
                    key={s.name}
                    tone={s.status === 'ok' ? 'good' : s.status === 'warn' ? 'warn' : 'bad'}
                  >
                    <span>{s.name}</span>
                    {s.version ? <span className="text-muted/70">v{s.version}</span> : null}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-4">
            <Card title="Santé système" icon={<Activity size={16} />}>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted/70">Uptime</span>
                  <span className="font-medium text-fg">{systemHealth.uptime}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted/70">Erreurs récentes</span>
                  <span className="font-medium text-fg">{systemHealth.recentErrors}</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {systemHealth.apiStatus.map((a) => (
                    <div key={a.name} className="mc-pill rounded-2xl px-3 py-2 text-xs text-fg">
                      <div className="flex items-center justify-between">
                        <span className="text-muted/70">{a.name}</span>
                        <span
                          className={clsx(
                            'font-semibold',
                            a.status === 'ok' && 'text-good',
                            a.status === 'warn' && 'text-warn'
                          )}
                        >
                          {a.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="md:col-span-6">
            <Card title="Connexions" icon={<Link2 size={16} />}>
              <div className="space-y-2">
                {connections.map((c) => (
                  <div key={c.name} className="mc-pill rounded-2xl px-3 py-3 text-fg">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">{c.name}</div>
                        <div className="mt-1 text-xs text-muted/70">{c.note}</div>
                      </div>
                      <Badge
                        tone={c.status === 'connected' ? 'good' : c.status === 'degraded' ? 'warn' : 'bad'}
                      >
                        {c.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-6">
            <Card title="Manques" icon={<PlugZap size={16} />}>
              <div className="grid gap-2 sm:grid-cols-2">
                {missingTools.map((m) => (
                  <div key={m.name} className="mc-pill rounded-2xl px-3 py-3 text-fg">
                    <div className="text-sm font-semibold">{m.name}</div>
                    <div className="mt-1 text-xs text-muted/70">{m.why}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-7">
            <Card title="Projets" icon={<GitBranch size={16} />}>
              <div className="space-y-2">
                {projects.map((p) => (
                  <div key={p.name} className="mc-pill rounded-2xl px-3 py-3 text-fg">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">{p.name}</div>
                        <div className="mt-1 text-xs text-muted/70">Updated {p.updated}</div>
                      </div>
                      <Badge tone={p.status === 'done' ? 'good' : p.status === 'blocked' ? 'bad' : 'neutral'}>
                        {p.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-5">
            <Card title="Sub-agents" icon={<Shield size={16} />}>
              <div className="space-y-2">
                {subAgents.map((a) => (
                  <div key={a.id} className="mc-pill rounded-2xl px-3 py-3 text-fg">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted/70">{a.id}</span>
                      <span className="text-xs text-muted/70">{a.when}</span>
                    </div>
                    <div className="mt-2 text-sm font-semibold">{a.task}</div>
                    <div className="mt-1 text-xs text-muted/70">{a.result}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-6">
            <Card title="Crons" icon={<Timer size={16} />}>
              <div className="space-y-2">
                {crons.map((c) => (
                  <div key={c.name} className="mc-pill rounded-2xl px-3 py-3 text-fg">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-semibold">{c.name}</div>
                        <div className="mt-1 text-xs text-muted/70">{c.schedule}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted/70">next</div>
                        <div className="text-sm font-medium">{c.next}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-6">
            <Card title="Usage" icon={<Wallet size={16} />}>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="mc-pill rounded-2xl px-3 py-3 text-fg">
                    <div className="text-xs text-muted/70">Tokens (24h)</div>
                    <div className="mt-1 text-xl font-semibold">{usage.tokens24h.toLocaleString()}</div>
                  </div>
                  <div className="mc-pill rounded-2xl px-3 py-3 text-fg">
                    <div className="text-xs text-muted/70">Cost (24h)</div>
                    <div className="mt-1 text-xl font-semibold">${usage.cost24h.toFixed(2)}</div>
                  </div>
                </div>
                <div className="mc-pill rounded-2xl px-3 py-3 text-fg">
                  <div className="text-xs text-muted/70">Top models</div>
                  <div className="mt-3 space-y-2">
                    {usage.topModels.map((m) => (
                      <div key={m.name} className="flex items-center justify-between text-sm">
                        <span className="text-muted/70">{m.name}</span>
                        <span className="font-semibold">{m.share}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="md:col-span-12">
            <Card title="Sécurité" icon={<KeyRound size={16} />}>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <div className="mc-pill rounded-2xl px-4 py-4">
                    <div className="text-xs text-muted/70">Score global</div>
                    <div className="mt-2 flex items-end justify-between">
                      <div className="text-3xl font-semibold">{security.score}</div>
                      <Badge tone={security.score >= 85 ? 'good' : security.score >= 70 ? 'warn' : 'bad'}>
                        {security.score >= 85 ? 'STRONG' : security.score >= 70 ? 'WATCH' : 'RISK'}
                      </Badge>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-fg/10">
                      <div
                        className={clsx(
                          'h-full rounded-full',
                          security.score >= 85 ? 'bg-good' : security.score >= 70 ? 'bg-warn' : 'bg-bad'
                        )}
                        style={{ width: `${security.score}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="mc-pill rounded-2xl px-4 py-4">
                    <div className="text-xs font-semibold">Status clés API</div>
                    <div className="mt-3 space-y-2">
                      {security.apiKeys.map((k) => (
                        <div key={k.name} className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold">{k.name}</div>
                            <div className="mt-0.5 text-xs text-muted/70">{k.note}</div>
                          </div>
                          <Badge tone={k.status === 'ok' ? 'good' : k.status === 'warn' ? 'warn' : 'bad'}>
                            {k.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="mc-pill rounded-2xl px-4 py-4">
                    <div className="text-xs font-semibold">Alertes & accès</div>
                    <div className="mt-3 space-y-2">
                      {security.alerts.map((a) => (
                        <div key={a.title} className="rounded-2xl border border-border/10 bg-card/40 px-3 py-3">
                          <div className="flex items-center justify-between">
                            <div className="text-sm font-semibold">{a.title}</div>
                            <Badge tone={a.severity === 'high' ? 'bad' : a.severity === 'med' ? 'warn' : 'neutral'}>
                              {a.severity}
                            </Badge>
                          </div>
                          <div className="mt-1 text-xs text-muted/70">{a.note}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 space-y-2">
                      {security.access.map((x) => (
                        <div key={`${x.when}-${x.ip}-${x.action}`} className="flex items-center justify-between text-xs">
                          <span className="text-muted/70">{x.when} • {x.ip}</span>
                          <span className={clsx('font-semibold', x.result === 'success' ? 'text-good' : 'text-bad')}>
                            {x.action}:{x.result}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-2xl border border-border/10 bg-card/40 px-3 py-3">
                      <div className="text-xs font-semibold">Recommandations</div>
                      <ul className="mt-2 space-y-1 text-xs text-muted/70">
                        {security.recommendations.map((r) => (
                          <li key={r}>• {r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <footer className="mt-10 flex flex-col gap-2 text-xs text-muted/60 sm:flex-row sm:items-center sm:justify-between">
          <div>v1 • Glass-grid layout</div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> live
            </span>
            <span className="opacity-60">•</span>
            <span>mock data</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

function App() {
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    setAuthed(localStorage.getItem('mc_auth') === '1')
  }, [])

  const view = useMemo(() => {
    if (!authed) return <Login onOk={() => setAuthed(true)} />
    return (
      <Dashboard
        onLogout={() => {
          localStorage.removeItem('mc_auth')
          setAuthed(false)
        }}
      />
    )
  }, [authed])

  return view
}

export default App
