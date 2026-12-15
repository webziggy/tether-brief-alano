import { useEffect, useMemo, useRef, useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import { PhoneFrame } from './components/PhoneFrame';
import { ControlDeck } from './components/ControlDeck';
import { AboutBuildModal } from './components/AboutBuildModal';
import type {
  BuildMode,
  ChatMessage,
  LockNotification,
  NetworkKind,
  PhoneScreen,
  TraceStep,
} from './types';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'maya',
    senderName: 'Maya Chen',
    timestamp: '19:10',
    text: 'Morning Alan — uploading the 4K client cut for Berlin review shortly.',
    bytes: 162,
    delivery: 'delivered-direct',
  },
];

export function App() {
  const [activeScene, setActiveScene] = useState<number>(1);
  const [mode, setMode] = useState<BuildMode>('before');
  const [screen, setScreen] = useState<PhoneScreen>('lock');
  const [prevScreen, setPrevScreen] = useState<PhoneScreen>('lock');
  const [network, setNetwork] = useState<NetworkKind>('strict-hotel');
  const [mayaOnline, setMayaOnline] = useState<boolean>(false);
  const [backgroundEnabled, setBackgroundEnabled] = useState<boolean>(false);
  const [personalHelperActive, setPersonalHelperActive] = useState<boolean>(false);
  const [helperNodeDown, setHelperNodeDown] = useState<boolean>(false);
  const [aboutOpen, setAboutOpen] = useState<boolean>(false);
  const [resetToken, setResetToken] = useState<number>(0);
  const [hasSimulatedExpiry, setHasSimulatedExpiry] = useState<boolean>(false);

  const [ghostLoadingStage, setGhostLoadingStage] = useState<'idle' | 'loading' | 'stalled'>(
    'idle'
  );
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [notification, setNotification] = useState<LockNotification | null>({
    id: 'n-init',
    title: 'Keet · New encrypted activity',
    body: '✉️ You may have unread messages — open app to sync.',
    isGenericPlaceholder: true,
    bytes: 64,
    decryptedLocally: false,
    opened: false,
    arrivalSeconds: 6.4,
    arrivedAtLabel: 'now',
  });

  const ghostTimerRef = useRef<number | null>(null);
  const backfillTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (ghostTimerRef.current) {
      window.clearTimeout(ghostTimerRef.current);
      ghostTimerRef.current = null;
    }
    if (backfillTimerRef.current) {
      window.clearInterval(backfillTimerRef.current);
      backfillTimerRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  // Automatically backfill any waiting media + deliver helper-held messages when Maya comes online!
  useEffect(() => {
    if (!mayaOnline) return;
    const hasPendingWork = messages.some(
      (m) =>
        (m.media && m.media.availability === 'ttl-expired') ||
        (m.sender === 'alex' && m.delivery === 'held-by-helper')
    );
    if (!hasPendingWork) return;

    setMessages((prev) =>
      prev.map((m) => {
        const updatedDelivery =
          m.sender === 'alex' && m.delivery === 'held-by-helper'
            ? ('delivered-direct' as const)
            : m.delivery;
        const updatedMedia =
          m.media && m.media.availability === 'ttl-expired'
            ? {
                ...m.media,
                availability: 'fetching-peer' as const,
                fetchSource: 'peer' as const,
                progress: 12,
              }
            : m.media;
        return { ...m, delivery: updatedDelivery, media: updatedMedia };
      })
    );
  }, [mayaOnline, messages]);

  // Animate progress bar when fetching-peer (only recreate when active boolean changes)
  const isBackfilling = messages.some(
    (m) => m.media && m.media.availability === 'fetching-peer'
  );

  useEffect(() => {
    if (!isBackfilling) return;

    const timer = window.setInterval(() => {
      setMessages((prev) =>
        prev.map((m) => {
          if (!m.media || m.media.availability !== 'fetching-peer') return m;
          const next = Math.min(100, m.media.progress + 22);
          return {
            ...m,
            media: {
              ...m.media,
              progress: next,
              availability: next >= 100 ? 'downloaded' : 'fetching-peer',
            },
          };
        })
      );
    }, 320);

    return () => window.clearInterval(timer);
  }, [isBackfilling]);

  const changeScreen = (nextScreen: PhoneScreen) => {
    if (nextScreen === 'chat' && mode === 'before' && notification?.isGenericPlaceholder && ghostLoadingStage === 'idle') {
      handleTapNotification();
      return;
    }
    if (nextScreen !== 'chat' && ghostTimerRef.current) {
      window.clearTimeout(ghostTimerRef.current);
      ghostTimerRef.current = null;
      if (ghostLoadingStage === 'loading') {
        setGhostLoadingStage('idle');
      }
    }
    if (nextScreen !== screen) {
      setPrevScreen(screen);
      setScreen(nextScreen);
    }
  };

  const handleBackFromSubscreen = () => {
    if (screen === 'helper-upgrade' && prevScreen === 'settings') {
      setScreen('settings');
      setPrevScreen('lock');
      return;
    }
    if (prevScreen === 'lock') {
      setScreen('lock');
      return;
    }
    changeScreen('chat');
  };

  const handleResetDemo = () => {
    clearTimers();
    setBackgroundEnabled(false);
    setPersonalHelperActive(false);
    setHelperNodeDown(false);
    setMayaOnline(false);
    setHasSimulatedExpiry(false);
    setNetwork('strict-hotel');
    setActiveScene(1);
    setMode('before');
    setResetToken((t) => t + 1);
    triggerShortText('before');
  };

  const triggerShortText = (overrideMode?: BuildMode) => {
    clearTimers();
    const effectiveMode = overrideMode ?? mode;
    setGhostLoadingStage('idle');
    setScreen('lock');

    const incomingMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'maya',
      senderName: 'Maya Chen',
      timestamp: '19:42',
      text: 'Sent the colour grade — can you check 01:14 before 4pm?',
      bytes: 184,
      delivery: effectiveMode === 'before' ? 'ghost-stalled' : 'delivered-direct',
    };

    if (effectiveMode === 'before') {
      setMessages(INITIAL_MESSAGES);
      setNotification({
        id: `n-${Date.now()}`,
        title: 'Keet · New encrypted activity',
        body: '✉️ You may have unread messages — open app to sync.',
        isGenericPlaceholder: true,
        bytes: 64,
        decryptedLocally: false,
        arrivalSeconds: 6.4,
        arrivedAtLabel: 'now',
      });
    } else {
      setMessages([
        ...INITIAL_MESSAGES,
        { ...incomingMsg, delivery: 'delivered-direct' },
      ]);
      setNotification({
        id: `n-${Date.now()}`,
        title: 'Maya Chen · Rough Cut Review',
        subtitle: 'Decrypted on device (184 B / 4,096 B cap)',
        body: 'Sent the colour grade — can you check 01:14 before 4pm?',
        isGenericPlaceholder: false,
        bytes: 184,
        decryptedLocally: true,
        arrivalSeconds: 0.4,
        arrivedAtLabel: 'now',
      });
    }
  };

  const triggerBigVideo = () => {
    clearTimers();
    setMode('proposed');
    setGhostLoadingStage('idle');
    setHasSimulatedExpiry(false);
    setScreen('lock');

    const videoMsg: ChatMessage = {
      id: `m-vid-${Date.now()}`,
      sender: 'maya',
      senderName: 'Maya Chen',
      timestamp: '19:43',
      text: 'Uploaded the 4K master + notes at 01:14. Text synced ahead of the video file.',
      bytes: 420 * 1024 * 1024,
      delivery: 'syncing-relay',
      media: {
        filename: 'Rough_Cut_ProRes_4K.mov',
        sizeMb: 420,
        ttlDaysLeft: personalHelperActive ? null : 6,
        availability: 'cached-on-helper',
        progress: 0,
      },
    };

    setMessages([...INITIAL_MESSAGES, videoMsg]);
    setNotification({
      id: `n-${Date.now()}`,
      title: 'Maya Chen · Rough Cut Review',
      subtitle: 'Text ready + 420 MB clip cached on helper',
      body: 'Uploaded the 4K master + notes at 01:14 (tap to view; text ready first).',
      isGenericPlaceholder: false,
      bytes: 292,
      decryptedLocally: true,
      arrivalSeconds: 1.1,
      arrivedAtLabel: 'now',
    });
  };

  const handleTapNotification = () => {
    setNotification((prev) => (prev ? { ...prev, opened: true } : prev));
    setScreen('chat');
    if (mode === 'before') {
      setGhostLoadingStage('loading');
      clearTimers();
      ghostTimerRef.current = window.setTimeout(() => {
        if (network === 'home-wifi') {
          setGhostLoadingStage('idle');
          setNotification((prev) =>
            prev
              ? {
                  ...prev,
                  isGenericPlaceholder: false,
                  decryptedLocally: true,
                  subtitle: 'Synced after opening (~2.4s cold wake)',
                  body: 'Sent the colour grade — can you check 01:14 before 4pm?',
                }
              : prev
          );
          setMessages([
            ...INITIAL_MESSAGES,
            {
              id: `m-home-${Date.now()}`,
              sender: 'maya',
              senderName: 'Maya Chen',
              timestamp: '19:42',
              text: 'Sent the colour grade — can you check 01:14 before 4pm?',
              bytes: 184,
              delivery: 'delivered-direct',
            },
          ]);
        } else {
          setGhostLoadingStage('stalled');
        }
      }, 2400);
    } else {
      setGhostLoadingStage('idle');
    }
  };

  const handleSelectScene = (sceneId: number) => {
    setActiveScene(sceneId);
    setHasSimulatedExpiry(false);
    setResetToken((t) => t + 1);
    if (sceneId === 1) {
      setMode('before');
      setMayaOnline(false);
      setNetwork('strict-hotel');
      triggerShortText('before');
    } else if (sceneId === 2) {
      setMode('proposed');
      setMayaOnline(false);
      setNetwork('strict-hotel');
      triggerShortText('proposed');
    } else if (sceneId === 3) {
      setActiveScene(3);
      setMayaOnline(false);
      setNetwork('strict-hotel');
      triggerBigVideo();
    } else if (sceneId === 4) {
      setMode('proposed');
      setGhostLoadingStage('idle');
      setMayaOnline(false);
      setScreen('chat');
      setMessages([
        ...INITIAL_MESSAGES,
        {
          id: 'm-s4-1',
          sender: 'maya',
          senderName: 'Maya Chen',
          timestamp: '19:42',
          text: 'Sent the colour grade — can you check 01:14 before 4pm?',
          bytes: 184,
          delivery: 'delivered-direct',
        },
        {
          id: 'm-s4-2',
          sender: 'alex',
          senderName: 'Alan',
          timestamp: '19:45',
          text: 'Looks sharp — approved for Berlin! Send the audio stems when you wake.',
          bytes: 196,
          delivery: 'held-by-helper',
        },
      ]);
    }
  };

  const handleExpireHelperTtl = () => {
    setActiveScene(3);
    setMode('proposed');
    setMayaOnline(false);
    setHasSimulatedExpiry(true);
    setGhostLoadingStage('idle');
    setScreen('chat');
    setMessages((prev) => {
      const hasMedia = prev.some((m) => m.media);
      const base = hasMedia
        ? prev
        : [
            ...INITIAL_MESSAGES,
            {
              id: 'm-vid-exp',
              sender: 'maya' as const,
              senderName: 'Maya Chen',
              timestamp: '19:43',
              text: 'Uploaded the 4K master + notes at 01:14. Text synced ahead of the video file.',
              bytes: 420 * 1024 * 1024,
              delivery: 'syncing-relay' as const,
              media: {
                filename: 'Rough_Cut_ProRes_4K.mov',
                sizeMb: 420,
                ttlDaysLeft: 0,
                availability: 'ttl-expired' as const,
                progress: 0,
              },
            },
          ];

      return base.map((m) =>
        m.media && m.media.availability !== 'downloaded'
          ? {
              ...m,
              media: {
                ...m.media,
                ttlDaysLeft: personalHelperActive ? null : 0,
                availability: personalHelperActive ? 'cached-on-helper' : 'ttl-expired',
              },
            }
          : m
      );
    });
  };

  const handleDownloadMedia = (msgId: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId && m.media
          ? {
              ...m,
              media: {
                ...m.media,
                availability: 'fetching-peer',
                fetchSource: 'helper',
                progress: 18,
              },
            }
          : m
      )
    );
  };

  const handleSendMessage = (text: string) => {
    setGhostLoadingStage('idle');
    const newMsg: ChatMessage = {
      id: `alex-${Date.now()}`,
      sender: 'alex',
      senderName: 'Alan',
      timestamp: '19:46',
      text,
      bytes: text.length + 64,
      delivery: mayaOnline ? 'delivered-direct' : 'held-by-helper',
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const handleSwitchToProposed = () => {
    setMode('proposed');
    setGhostLoadingStage('idle');
    setActiveScene(2);
    setNotification({
      id: `n-fixed-${Date.now()}`,
      title: 'Maya Chen · Rough Cut Review',
      subtitle: 'Decrypted on device (184 B / 4,096 B cap)',
      body: 'Sent the colour grade — can you check 01:14 before 4pm?',
      isGenericPlaceholder: false,
      bytes: 184,
      decryptedLocally: true,
      arrivalSeconds: 0.4,
      arrivedAtLabel: 'now',
    });
    setMessages([
      ...INITIAL_MESSAGES,
      {
        id: 'm-fixed',
        sender: 'maya',
        senderName: 'Maya Chen',
        timestamp: '19:42',
        text: 'Sent the colour grade — can you check 01:14 before 4pm?',
        bytes: 184,
        delivery: 'delivered-direct',
      },
    ]);
  };

  const traceData = useMemo((): {
    steps: TraceStep[];
    latency: string;
    bytesLabel: string;
  } => {
    if (mode === 'before') {
      return {
        latency:
          ghostLoadingStage === 'stalled'
            ? '6.4s+ (Blank timeout)'
            : ghostLoadingStage === 'loading'
            ? '2.4s+ (Cold wake…)'
            : 'Pending tap…',
        bytesLabel: '64 B proof only',
        steps: [
          {
            label: '1. Blind Helper Mirror',
            detail: 'Helper stored write, sent generic wake signal only',
            status: 'warn',
          },
          {
            label: '2. Push Relay -> Apple/Google',
            detail: 'Generic "✉️ New message" banner — no inline decrypt',
            status: 'warn',
          },
          {
            label: '3. Cold Wake Sync',
            detail:
              network === 'home-wifi'
                ? 'Waiting for full peer sync on Home Wi-Fi after tap…'
                : 'Trying direct UDP hole-punch behind strict network…',
            status: ghostLoadingStage === 'stalled' ? 'fail' : 'active',
          },
          {
            label: '4. User Screen',
            detail:
              ghostLoadingStage === 'stalled'
                ? 'Blank "Taking longer than expected" spinner'
                : 'No inline preview until cold wake completes',
            status: ghostLoadingStage === 'stalled' ? 'fail' : 'warn',
          },
        ],
      };
    }

    const mediaMsg = messages.find((m) => m.media);
    const lastAlexMsg = [...messages].reverse().find((m) => m.sender === 'alex');
    const lastSentBytes = lastAlexMsg?.bytes ?? 196;
    const hasOutboundQueued =
      activeScene === 4 || messages.some((m) => m.sender === 'alex' && m.delivery === 'held-by-helper');

    if (activeScene === 4 && mayaOnline) {
      return {
        latency: '0.2s (Direct P2P)',
        bytesLabel: `${lastSentBytes} B ciphertext`,
        steps: [
          {
            label: '1. Local Encrypt (On Device)',
            detail: 'Alan’s reply signed & encrypted locally before leaving phone',
            status: 'ok',
          },
          {
            label: '2. Direct Peer Overlap',
            detail: 'Maya came online — delivered directly peer-to-peer',
            status: 'ok',
          },
          {
            label: '3. Shared History (Autobase)',
            detail: 'Both devices merged signed logs cleanly with zero server inbox',
            status: 'ok',
          },
          {
            label: '4. Delivery Status Updated',
            detail: 'Held messages promoted cleanly to Direct P2P',
            status: 'ok',
          },
        ],
      };
    }

    if (hasOutboundQueued && !mayaOnline) {
      return {
        latency: '0.3s -> Helper',
        bytesLabel: `${lastSentBytes} B ciphertext`,
        steps: [
          {
            label: '1. Local Encrypt (On Device)',
            detail: 'Alan’s reply signed & encrypted locally before leaving phone',
            status: 'ok',
          },
          {
            label: '2. Blind Peer Mirroring (pick: 2)',
            detail: helperNodeDown
              ? 'Helper #1 offline → auto-routed cleanly to Mirror #2'
              : 'Pinned onto replaceable zero-key helpers (Mirror #1 & #2)',
            status: 'ok',
          },
          {
            label: '3. Helper triggers Maya push',
            detail: 'blind-push -> blind-push-gateway wakes Maya’s locked phone',
            status: 'ok',
          },
          {
            label: '4. Honest Sender State',
            detail: 'UI shows "Held by encrypted helper" — never fake read ticks',
            status: 'ok',
          },
        ],
      };
    }

    if (activeScene === 3 && mediaMsg?.media) {
      const mState = mediaMsg.media.availability;
      return {
        latency: '1.1s (Text first)',
        bytesLabel: notification ? `${notification.bytes} B / 4,096 B` : '292 B / 4,096 B',
        steps: [
          {
            label: '1. Two-Tier Cache Rule',
            detail:
              mState === 'ttl-expired'
                ? 'Text log stayed pinned; 420 MB video evicted after TTL window'
                : personalHelperActive
                ? 'Personal Helper pinned text + 420 MB video (no expiry)'
                : helperNodeDown
                ? 'Mirror #1 down → Mirror #2 serving text + 7d media cache'
                : 'Text pinned longer; 420 MB clip kept for 7-day pickup window',
            status: mState === 'ttl-expired' ? 'warn' : 'ok',
          },
          {
            label: '2. Priority Hydration',
            detail: 'Autobase text rendered first (~1.1s) ahead of 420 MB video',
            status: 'ok',
          },
          {
            label: '3. Transport & Battery',
            detail: backgroundEnabled
              ? 'Running in background enabled contextually for large clip'
              : 'Idle swarming stays OFF until user confirms big transfer',
            status: 'ok',
          },
          {
            label: '4. Direct Peer Backfill',
            detail:
              mState === 'downloaded'
                ? '420 MB fetched directly P2P (0 bytes central server bandwidth)'
                : mState === 'ttl-expired'
                ? 'Waiting cleanly for Maya or peer online to swap chunks'
                : 'Ready to pull directly from helper or Maya online',
            status: mState === 'ttl-expired' ? 'warn' : 'ok',
          },
        ],
      };
    }

    const relayDetail =
      network === 'home-wifi'
        ? 'Direct P2P succeeded on Home Wi-Fi'
        : 'Immediate encrypted relay failover (no UDP timeout)';

    return {
      latency: '0.4s (Instant read)',
      bytesLabel: notification ? `${notification.bytes} B / 4,096 B` : '184 B / 4,096 B',
      steps: [
        {
          label: '1. Helper Cache (0 keys)',
          detail: helperNodeDown
            ? 'Mirror #1 down → auto-routed to Mirror #2 (pick: 2)'
            : 'Pinned lightweight text log + 7d media window',
          status: 'ok',
        },
        {
          label: '2. Helper initiates blind-push',
          detail: 'Sent compact encrypted block via blind-push-gateway',
          status: 'ok',
        },
        {
          label: '3. Local OS Extension Decrypt',
          detail: 'Keet decrypted payload locally with on-device key before banner',
          status: 'ok',
        },
        {
          label: '4. Tap-to-Read & Transport',
          detail: relayDetail,
          status: 'ok',
        },
      ],
    };
  }, [
    mode,
    ghostLoadingStage,
    network,
    activeScene,
    notification,
    helperNodeDown,
    messages,
    mayaOnline,
    personalHelperActive,
    backgroundEnabled,
  ]);

  return (
    <div className="min-h-screen bg-[#080a0f] text-slate-100 flex flex-col">
      {/* Compact Top Bar */}
      <header className="border-b border-slate-800/80 bg-[#0b0e16]/90 backdrop-blur px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#29c5e6] to-[#0284c7] flex items-center justify-center font-extrabold text-[#06121c] text-sm shadow">
              K
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold text-white">
                  Keet · Offline Delivery &amp; Honest Sync Prototype
                </h1>
                <span className="hidden md:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#171922] border border-slate-700 text-[#29c5e6]">
                  Part 3 · Clickable Flow
                </span>
              </div>
              <p className="text-[11.5px] text-slate-400">
                Alan Ogilvie · Grounded in Keet v4.27.2 &amp; Part 2 Technical Deep Dive
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151822] hover:bg-[#1b2030] border border-slate-800 text-xs text-slate-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo</span>
            </button>
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#29c5e6]/15 hover:bg-[#29c5e6]/25 border border-[#29c5e6]/40 text-xs font-medium text-[#29c5e6] cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              <span>About Build</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Column Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 flex flex-col items-center gap-2.5">
          {/* Narrow-screen cue so mobile visitors notice Guided Demo controls below */}
          <div className="lg:hidden text-[11px] font-medium px-3 py-1 rounded-full bg-[#11141f] border border-[#29c5e6]/40 text-[#29c5e6]">
            Step {activeScene} of 4 · Guided Demo controls &amp; trace below ↓
          </div>

          {/* Quick Screen Switcher Pill */}
          <div
            className="inline-flex items-center rounded-xl bg-[#11141f] p-1 border border-slate-800 text-[11px]"
            role="tablist"
            aria-label="Phone screen selector"
          >
            {(
              [
                { id: 'lock', label: 'Lock Screen' },
                { id: 'chat', label: 'Chat' },
                { id: 'settings', label: 'Settings' },
                { id: 'helper-upgrade', label: 'Personal Helper' },
              ] as { id: PhoneScreen; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={screen === tab.id}
                onClick={() => changeScreen(tab.id)}
                className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                  screen === tab.id
                    ? 'bg-[#29c5e6]/20 text-[#29c5e6] border border-[#29c5e6]/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <PhoneFrame
            mode={mode}
            screen={screen}
            setScreen={changeScreen}
            network={network}
            mayaOnline={mayaOnline}
            backgroundEnabled={backgroundEnabled}
            setBackgroundEnabled={setBackgroundEnabled}
            personalHelperActive={personalHelperActive}
            setPersonalHelperActive={(val) => {
              setPersonalHelperActive(val);
              setMessages((prev) =>
                prev.map((m) =>
                  m.media && m.media.availability === 'cached-on-helper'
                    ? {
                        ...m,
                        media: {
                          ...m.media,
                          ttlDaysLeft: val ? null : 6,
                        },
                      }
                    : m
                )
              );
            }}
            helperNodeDown={helperNodeDown}
            ghostLoadingStage={ghostLoadingStage}
            notification={notification}
            messages={messages}
            resetToken={resetToken}
            onBack={handleBackFromSubscreen}
            onTapNotification={handleTapNotification}
            onDownloadMedia={handleDownloadMedia}
            onSendMessage={handleSendMessage}
            onSwitchToProposed={handleSwitchToProposed}
          />
        </div>

        <div className="lg:col-span-7">
          <ControlDeck
            activeScene={activeScene}
            mode={mode}
            screen={screen}
            network={network}
            mayaOnline={mayaOnline}
            helperNodeDown={helperNodeDown}
            ghostLoadingStage={ghostLoadingStage}
            notification={notification}
            messages={messages}
            hasSimulatedExpiry={hasSimulatedExpiry}
            traceSteps={traceData.steps}
            latencyLabel={traceData.latency}
            payloadBytesLabel={traceData.bytesLabel}
            onSelectScene={handleSelectScene}
            onResetDemo={handleResetDemo}
            onSetMode={(nextMode) => {
              setMode(nextMode);
              if (nextMode === 'before') {
                setActiveScene(1);
                triggerShortText('before');
              } else {
                setActiveScene(2);
                triggerShortText('proposed');
              }
            }}
            onSetNetwork={setNetwork}
            onToggleMayaOnline={() => setMayaOnline((v) => !v)}
            onSendShortText={() => {
              setActiveScene(mode === 'before' ? 1 : 2);
              triggerShortText();
            }}
            onSendBigVideo={() => {
              setActiveScene(3);
              triggerBigVideo();
            }}
            onExpireHelperTtl={handleExpireHelperTtl}
            onToggleHelperOutage={() => setHelperNodeDown((v) => !v)}
            onSendMessage={handleSendMessage}
          />
        </div>
      </main>

      <AboutBuildModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}

export default App;
