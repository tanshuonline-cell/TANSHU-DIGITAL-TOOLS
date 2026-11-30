import { useEffect, useMemo, useRef, useState } from 'react';
import { createClient, type RealtimeChannel, type Session } from '@supabase/supabase-js';
import { Radio, UserRound, Users } from 'lucide-react';
import './LiveVisitorPresence.css';

type VisitorIdentity = { visitorId: string; displayName: string; avatarUrl: string | null; signedIn: boolean; activity: string };
type Visitor = VisitorIdentity & { presenceKey: string };

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      realtime: { params: { eventsPerSecond: 2 } },
    })
  : null;

function getVisitorId() {
  const key = 'tanshu-live-presence-visitor-v1';
  try {
    const saved = sessionStorage.getItem(key);
    if (saved) return saved;
    const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : 'visitor-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem(key, id);
    return id;
  } catch {
    return 'visitor-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}

function safeAvatar(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  try { const url = new URL(value); return url.protocol === 'https:' ? url.toString() : null; }
  catch { return null; }
}

async function getIdentity(session: Session | null, visitorId: string): Promise<Omit<VisitorIdentity, 'activity'>> {
  const user = session?.user;
  if (!user) return { visitorId, displayName: 'Guest', avatarUrl: null, signedIn: false };
  const metadata = user.user_metadata || {};
  let displayName = String(metadata.full_name || metadata.name || user.email?.split('@')[0] || 'Member').trim();
  const avatarUrl = safeAvatar(metadata.avatar_url || metadata.picture);
  try {
    const { data } = await supabase!.from('profiles').select('display_name').eq('id', user.id).maybeSingle();
    if (typeof data?.display_name === 'string' && data.display_name.trim()) displayName = data.display_name.trim();
  } catch { /* Keep the non-sensitive authenticated-session fallback. */ }
  return { visitorId, displayName: displayName.slice(0, 36) || 'Member', avatarUrl, signedIn: true };
}

function readVisitors(channel: RealtimeChannel): Visitor[] {
  const state = channel.presenceState<VisitorIdentity>();
  const unique = new Map<string, Visitor>();
  Object.entries(state).forEach(([presenceKey, presences]) => {
    const first = presences[0];
    if (!first?.visitorId || unique.has(first.visitorId)) return;
    unique.set(first.visitorId, { ...first, presenceKey });
  });
  return Array.from(unique.values());
}

type Props = { toolName?: string | null; hidden?: boolean };

export default function LiveVisitorPresence({ toolName = null, hidden = false }: Props) {
  const visitorId = useMemo(getVisitorId, []);
  const [identity, setIdentity] = useState<Omit<VisitorIdentity, 'activity'>>({ visitorId, displayName: 'Guest', avatarUrl: null, signedIn: false });
  const [activity, setActivity] = useState(toolName ? `Using ${toolName}…` : 'Browsing Homepage…');
  const channelRef = useRef<RealtimeChannel | null>(null);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [connected, setConnected] = useState(false);
  const [autoExpanded, setAutoExpanded] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [activeVisitorIndex, setActiveVisitorIndex] = useState(0);
  const [typedLabel, setTypedLabel] = useState('');

  useEffect(() => {
    if (toolName) {
      setActivity(`Using ${toolName}…`);
      return;
    }
    const updateHomeActivity = () => setActivity(window.scrollY > 80 ? 'Exploring Homepage…' : 'Browsing Homepage…');
    updateHomeActivity();
    window.addEventListener('scroll', updateHomeActivity, { passive: true });
    return () => window.removeEventListener('scroll', updateHomeActivity);
  }, [toolName]);

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    const applySession = async (session: Session | null) => {
      const next = await getIdentity(session, visitorId);
      if (alive) setIdentity(next);
    };
    void supabase.auth.getSession().then(({ data }) => applySession(data.session));
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => { void applySession(session); }, 0);
    });
    const channel = supabase.channel('site-presence:home', { config: { presence: { key: visitorId } } });
    channelRef.current = channel;
    channel
      .on('presence', { event: 'sync' }, () => { if (alive) setVisitors(readVisitors(channel)); })
      .on('presence', { event: 'join' }, () => { if (alive) setVisitors(readVisitors(channel)); })
      .on('presence', { event: 'leave' }, () => { if (alive) setVisitors(readVisitors(channel)); })
      .subscribe(async (status) => {
        if (!alive) return;
        if (status === 'SUBSCRIBED') {
          setConnected(true);
          const { data } = await supabase.auth.getSession();
          const currentIdentity = await getIdentity(data.session, visitorId);
          if (!alive) return;
          setIdentity(currentIdentity);
          await channel.track({ ...currentIdentity, activity });
          setVisitors(readVisitors(channel));
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
          setConnected(false);
        }
      });
    return () => {
      alive = false;
      channelRef.current = null;
      authListener.subscription.unsubscribe();
      void supabase.removeChannel(channel);
    };
  }, [visitorId]);

  useEffect(() => {
    if (!connected) return;
    const channel = channelRef.current;
    if (channel) void channel.track({ ...identity, activity });
  }, [identity, activity, connected]);

  useEffect(() => {
    let expandTimer = 0, collapseTimer = 0, restartTimer = 0, alive = true;
    const cycle = () => {
      expandTimer = window.setTimeout(() => {
        if (!alive) return;
        setAutoExpanded(true);
        collapseTimer = window.setTimeout(() => {
          if (!alive) return;
          setAutoExpanded(false);
          restartTimer = window.setTimeout(cycle, 1600);
        }, 4300);
      }, 1100);
    };
    cycle();
    return () => {
      alive = false;
      window.clearTimeout(expandTimer);
      window.clearTimeout(collapseTimer);
      window.clearTimeout(restartTimer);
    };
  }, []);

  useEffect(() => {
    if (visitors.length < 2) { setActiveVisitorIndex(0); return; }
    const timer = window.setInterval(() => setActiveVisitorIndex(index => (index + 1) % visitors.length), 4200);
    return () => window.clearInterval(timer);
  }, [visitors.length]);

  const activeVisitor = visitors.length ? visitors[activeVisitorIndex % visitors.length] : null;
  const activeLabel = activeVisitor
    ? `${activeVisitor.signedIn ? activeVisitor.displayName : 'Guest'} · ${activeVisitor.activity || 'Browsing Homepage…'}`
    : 'Waiting for visitors…';

  useEffect(() => {
    setTypedLabel('');
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedLabel(activeLabel.slice(0, index));
      if (index >= activeLabel.length) window.clearInterval(timer);
    }, 32);
    return () => window.clearInterval(timer);
  }, [activeLabel]);

  if (!supabase || hidden) return null;
  const expanded = pinned || autoExpanded;

  return (
    <div className="live-presence-anchor" aria-live="polite">
      <button type="button" className={'live-presence-card' + (expanded ? ' is-expanded' : ' is-collapsed')}
        onClick={() => setPinned((value) => !value)}
        aria-label={expanded ? 'Collapse live visitor count' : 'Expand live visitor count'}
        aria-expanded={expanded} title="Live visitors on Tanshu Digital Tools">
        <span className="live-presence-orb" aria-hidden="true"><Users size={17} /><i /></span>
        <span className="live-presence-details">
          <span className="live-presence-heading">
            <span className="live-presence-label"><Radio size={11} /> LIVE VISITORS</span>
            <strong>{connected ? visitors.length : '—'}</strong>
          </span>
          <span className="live-presence-people">
            {connected && activeVisitor ? (
              <>
                {activeVisitor.avatarUrl ? <img className="live-presence-active-avatar" src={activeVisitor.avatarUrl} alt="" referrerPolicy="no-referrer" />
                  : <span className="live-presence-avatar"><UserRound size={10} /></span>}
                <span className="live-presence-activity" title={activeLabel}>{typedLabel}<i aria-hidden="true" /></span>
              </>
            ) : <span className="live-presence-connecting">{connected ? 'No active visitors' : 'Connecting…'}</span>}
          </span>
        </span>
      </button>
    </div>
  );
}
