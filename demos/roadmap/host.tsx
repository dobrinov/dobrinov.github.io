// Roadmap's own app for its film: the real interface, with the plans, the date and Claude's answers given by shots.mjs
// (as window.demo). Built by build.mjs.
import { createRoot } from 'react-dom/client';
import { App } from '@gantt/ui';
import '@gantt/ui/src/styles.css';
import { createBrowserPlatform } from '../../../roadmap/apps/web/src/browserPlatform';

const demo = (window as any).demo;
const web = createBrowserPlatform();
const never = new Promise<never>(() => {});
const answer = async (req: any, say: (m: string) => void) => {
  const a = demo.claude;
  if (!a) return never;
  if (a.saying) { say(a.saying); return never; }
  const change = (pairs: string[][]) => pairs.reduce((t, [from, to]) => { if (!t.includes(from!)) throw new Error(`the plan has no "${from}"`); return t.replace(from!, to!); }, req.text as string);
  if (req.mode === 'options') return { ok: true, summary: '', options: a.options.map((o: any) => ({ ...o, text: change(o.change) })) };
  return { ok: true, summary: a.summary, text: a.text ?? change(a.change) };
};
const settings = async (s: any) => ({ ...(await s), claude: { state: 'ready' }, readOnly: false, yourName: 'Maya Chen' });
const platform: any = {
  ...web, kind: 'desktop', askClaude: answer,
  getSettings: () => settings(web.getSettings()), setSettings: (p: any) => settings(web.setSettings(p)), checkClaude: () => settings(web.getSettings()),
  appInfo: async () => { const i = await web.appInfo(); return { ...i, previousVersion: i.version }; },
};
createRoot(document.getElementById('root')!).render(<App platform={platform} />);
