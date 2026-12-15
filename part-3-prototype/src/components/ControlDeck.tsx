import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  CheckCircle2,
  Circle,
  FastForward,
  Film,
  MessageSquarePlus,
  RefreshCw,
  RotateCcw,
  ServerCrash,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  UserCheck,
  UserX,
} from 'lucide-react';
import type {
  BuildMode,
  ChatMessage,
  LockNotification,
  MediaAvailability,
  NetworkKind,
  PhoneScreen,
  TraceStep,
} from '../types';

interface ControlDeckProps {
  activeScene: number;
  mode: BuildMode;
  screen: PhoneScreen;
  network: NetworkKind;
  mayaOnline: boolean;
  helperNodeDown: boolean;
  ghostLoadingStage: 'idle' | 'loading' | 'stalled';
  notification: LockNotification | null;
  messages: ChatMessage[];
  hasSimulatedExpiry: boolean;
  traceSteps: TraceStep[];
  latencyLabel: string;
  payloadBytesLabel: string;
  onSelectScene: (scene: number) => void;
  onResetDemo: () => void;
  onSetMode: (mode: BuildMode) => void;
  onSetNetwork: (net: NetworkKind) => void;
  onToggleMayaOnline: () => void;
  onSendShortText: () => void;
  onSendBigVideo: () => void;
  onExpireHelperTtl: () => void;
  onToggleHelperOutage: () => void;
  onSendMessage: (text: string) => void;
}

const SCENES = [
  { id: 1, short: '1. Ghost Bug' },
  { id: 2, short: '2. <4 KB Alert' },
  { id: 3, short: '3. Video & TTL' },
  { id: 4, short: '4. Offline Reply' },
];

export const ControlDeck: React.FC<ControlDeckProps> = ({
  activeScene,
  mode,
  screen,
  network,
  mayaOnline,
  helperNodeDown,
  ghostLoadingStage,
  notification,
  messages,
  hasSimulatedExpiry,
  traceSteps,
  latencyLabel,
  payloadBytesLabel,
  onSelectScene,
  onResetDemo,
  onSetMode,
  onSetNetwork,
  onToggleMayaOnline,
  onSendShortText,
  onSendBigVideo,
  onExpireHelperTtl,
  onToggleHelperOutage,
  onSendMessage,
}) => {
  const [panelTab, setPanelTab] = useState<'guided' | 'sandbox'>('guided');

  const mediaState: MediaAvailability | undefined = messages.find((m) => m.media)?.media
    ?.availability;
  const hasRepliedCustom = messages.some(
    (m) => m.sender === 'alex' && m.id !== 'm-s4-2'
  );

  const CheckRow = ({ done, text }: { done: boolean; text: string }) => (
    <div className="flex items-center gap-2 text-xs">
      {done ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
      ) : (
        <Circle className="w-4 h-4 text-slate-500 shrink-0" />
      )}
      <span className={done ? 'text-slate-400 line-through' : 'text-slate-100 font-medium'}>
        {text}
      </span>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Main Story / Sandbox Container */}
      <div className="rounded-2xl bg-[#11141f] border border-slate-800/90 p-4 space-y-4">
        {/* Top Mode Tabs: Guided Story vs Free Sandbox */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex rounded-xl bg-[#090b10] p-1 border border-slate-800 text-xs"
            role="tablist"
            aria-label="Demo mode selector"
          >
            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'guided'}
              onClick={() => setPanelTab('guided')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                panelTab === 'guided'
                  ? 'bg-[#29c5e6]/20 text-[#29c5e6] border border-[#29c5e6]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Guided Demo (Start Here)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'sandbox'}
              onClick={() => setPanelTab('sandbox')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                panelTab === 'sandbox'
                  ? 'bg-[#29c5e6]/20 text-[#29c5e6] border border-[#29c5e6]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Free Sandbox Controls</span>
            </button>
          </div>

          <span className="text-[11px] font-mono text-slate-400">
            Step {activeScene} of 4
          </span>
        </div>

        {panelTab === 'guided' ? (
          <div className="space-y-3.5">
            {/* 4-Step Progress Stepper */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SCENES.map((s) => {
                const isActive = activeScene === s.id;
                const isDone = activeScene > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onSelectScene(s.id)}
                    className={`rounded-xl px-2.5 py-2 text-left border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#172133] border-[#29c5e6]/80 text-white shadow-[0_0_0_1px_rgba(41,197,230,0.2)]'
                        : isDone
                        ? 'bg-[#141a26] border-emerald-500/35 text-emerald-200'
                        : 'bg-[#151822]/70 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-[11.5px] font-bold truncate">{s.short}</div>
                  </button>
                );
              })}
            </div>

            {/* Active Scene Checklist & Contextual Next Buttons */}
            {activeScene === 1 && (
              <div className="rounded-xl bg-[#0b0e15] border border-rose-500/35 p-4 space-y-3">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-rose-400">
                    Scene 1 · Start Here (Today’s Behaviour)
                  </span>
                  <h2 className="text-sm font-bold text-white mt-0.5">
                    See why phones open to a blank "ghost notification"
                  </h2>
                </div>

                <div className="space-y-2">
                  <CheckRow
                    done={Boolean(notification?.opened || screen === 'chat')}
                    text="Tap the generic '✉️' banner on the phone lock screen (left)"
                  />
                  <CheckRow
                    done={ghostLoadingStage === 'stalled'}
                    text="Wait ~2.4s as direct P2P times out behind strict hotel Wi-Fi"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                  <span className="text-[11px] text-slate-400">
                    {ghostLoadingStage === 'stalled'
                      ? 'Bug reproduced — ready for the fix!'
                      : 'Phone starts locked so you see the exact cold-wake bug.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectScene(2)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#29c5e6] text-[#071019] text-xs font-bold hover:brightness-110 cursor-pointer"
                  >
                    <span>Next: Scene 2 (Proposed Fix)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {activeScene === 2 && (
              <div className="rounded-xl bg-[#0b0e15] border border-[#29c5e6]/40 p-4 space-y-3">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#29c5e6]">
                    Scene 2 · Proposed Fix (&lt;= 4 KB Local Decrypt)
                  </span>
                  <h2 className="text-sm font-bold text-white mt-0.5">
                    Read short messages right on the lock screen — open instantly
                  </h2>
                </div>

                <div className="space-y-2">
                  <CheckRow
                    done={Boolean(notification?.opened)}
                    text="Read Maya's decrypted message on the lock screen (184 B / 4,096 B)"
                  />
                  <CheckRow
                    done={Boolean(notification?.opened && screen === 'chat' && mode === 'proposed')}
                    text="Tap the banner to open a populated room immediately via encrypted relay"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                  {screen !== 'lock' && !notification?.opened ? (
                    <button
                      type="button"
                      onClick={() => onSelectScene(2)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171922] border border-slate-700 text-xs font-medium text-white hover:border-[#29c5e6] cursor-pointer"
                    >
                      <BellRing className="w-3.5 h-3.5 text-[#29c5e6]" />
                      <span>Preview Lock-Screen Alert</span>
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-400">
                      0s blank wait · Zero plaintext on server
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectScene(3)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#29c5e6] text-[#071019] text-xs font-bold hover:brightness-110 cursor-pointer ml-auto"
                  >
                    <span>Next: Scene 3 (420 MB Video &amp; TTL)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {activeScene === 3 && (
              <div className="rounded-xl bg-[#0b0e15] border border-purple-500/40 p-4 space-y-3">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-purple-300">
                    Scene 3 · Large Video + Helper TTL + Peer Backfill
                  </span>
                  <h2 className="text-sm font-bold text-white mt-0.5">
                    Text loads first; expiring heavy video backfills P2P later
                  </h2>
                </div>

                <div className="space-y-2">
                  <CheckRow
                    done={screen === 'chat'}
                    text="1. Tap the alert to verify readable text sits above the 420 MB clip"
                  />
                  <CheckRow
                    done={hasSimulatedExpiry || mediaState === 'ttl-expired'}
                    text="2. Click 'Jump +8 days' to see honest TTL expiry + Personal Helper card"
                  />
                  <CheckRow
                    done={mayaOnline && (mediaState === 'fetching-peer' || mediaState === 'downloaded')}
                    text="3. Wake Maya online to watch sparse P2P chunk backfill (0 B server)"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={onExpireHelperTtl}
                    disabled={mediaState === 'downloaded'}
                    title={
                      mediaState === 'downloaded'
                        ? 'Already downloaded to device — click 3. Video & TTL above to replay expiry'
                        : 'Simulate 8 days passing so shared helper expires the 420 MB clip'
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171922] hover:bg-[#1e2331] border border-amber-500/40 text-xs font-medium text-amber-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    <FastForward className="w-3.5 h-3.5 text-amber-400" />
                    <span>
                      {mediaState === 'downloaded' ? 'Saved on device' : 'Jump +8 days'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleMayaOnline}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                      mayaOnline
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                        : 'bg-[#171922] hover:bg-[#1e2331] border-slate-700 text-white'
                    }`}
                  >
                    {mayaOnline ? (
                      <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
                    ) : (
                      <UserX className="w-3.5 h-3.5 text-[#29c5e6]" />
                    )}
                    <span>{mayaOnline ? 'Maya Online ✓' : 'Wake Maya Online'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectScene(4)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#29c5e6] text-[#071019] text-xs font-bold hover:brightness-110 cursor-pointer ml-auto"
                  >
                    <span>Next: Scene 4</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {activeScene === 4 && (
              <div className="rounded-xl bg-[#0b0e15] border border-emerald-500/40 p-4 space-y-3">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-300">
                    Scene 4 · Outbound Reliability &amp; Mirror Continuity
                  </span>
                  <h2 className="text-sm font-bold text-white mt-0.5">
                    Honest sender cues while Maya sleeps + instant mirror failover
                  </h2>
                </div>

                <div className="space-y-2">
                  <CheckRow
                    done={hasRepliedCustom}
                    text="1. Send a reply in the phone composer (shows 'Held by encrypted helper')"
                  />
                  <CheckRow
                    done={helperNodeDown}
                    text="2. Simulate Helper #1 outage to prove zero-key Mirror #2 failover"
                  />
                  <CheckRow
                    done={mayaOnline}
                    text="3. Wake Maya online to promote held messages straight to Direct P2P"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => onSendMessage('Quick thumbs up on the final cut!')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171922] hover:bg-[#1e2331] border border-slate-700 text-xs font-medium text-white cursor-pointer"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5 text-[#29c5e6]" />
                    <span>Send Sample Reply</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleHelperOutage}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                      helperNodeDown
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                        : 'bg-[#171922] border-slate-700 text-slate-200 hover:text-white'
                    }`}
                  >
                    <ServerCrash className="w-3.5 h-3.5" />
                    <span>{helperNodeDown ? 'On Mirror #2 ✓' : 'Helper #1 Outage'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleMayaOnline}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                      mayaOnline
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                        : 'bg-[#171922] border-slate-700 text-slate-200 hover:text-white'
                    }`}
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>{mayaOnline ? 'Maya Online ✓' : 'Wake Maya'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onResetDemo}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer ml-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restart (Step 1)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Free Sandbox Controls Tab */
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-400">
                Mix network conditions, helper outages, and triggers freely.
              </span>
              <div className="inline-flex rounded-lg bg-[#090b10] p-1 border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => onSetMode('before')}
                  className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                    mode === 'before'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Today (Buggy)
                </button>
                <button
                  type="button"
                  onClick={() => onSetMode('proposed')}
                  className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                    mode === 'proposed'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Proposed Fix
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onSendShortText}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#171922] hover:bg-[#1e2230] border border-slate-700/80 text-xs font-medium text-white cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4 text-[#29c5e6]" />
                <span>Maya sends 184 B text</span>
              </button>

              <button
                type="button"
                onClick={onSendBigVideo}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#171922] hover:bg-[#1e2230] border border-slate-700/80 text-xs font-medium text-white cursor-pointer"
              >
                <Film className="w-4 h-4 text-purple-400" />
                <span>Maya sends 420 MB video + text</span>
              </button>

              <button
                type="button"
                onClick={onExpireHelperTtl}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#171922] hover:bg-[#1e2230] border border-slate-700/80 text-xs font-medium text-amber-200 cursor-pointer"
              >
                <FastForward className="w-4 h-4 text-amber-400" />
                <span>Jump +8 days (Expire helper TTL)</span>
              </button>

              <button
                type="button"
                onClick={onToggleMayaOnline}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium cursor-pointer ${
                  mayaOnline
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                    : 'bg-[#171922] hover:bg-[#1e2230] border-slate-700/80 text-slate-200'
                }`}
              >
                {mayaOnline ? (
                  <UserCheck className="w-4 h-4 text-emerald-300" />
                ) : (
                  <UserX className="w-4 h-4 text-slate-400" />
                )}
                <span>{mayaOnline ? 'Maya: Online now (P2P backfill)' : 'Maya: Phone asleep'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 text-[11px]">Network:</span>
                {(['strict-hotel', 'mobile-4g', 'home-wifi'] as NetworkKind[]).map((net) => (
                  <button
                    key={net}
                    type="button"
                    onClick={() => onSetNetwork(net)}
                    className={`px-2 py-1 rounded-md text-[11px] cursor-pointer ${
                      network === net
                        ? 'bg-[#29c5e6]/20 text-[#29c5e6] border border-[#29c5e6]/40 font-medium'
                        : 'bg-[#171922] text-slate-400 hover:text-white'
                    }`}
                  >
                    {net === 'strict-hotel'
                      ? 'Strict Wi-Fi'
                      : net === 'mobile-4g'
                      ? '4G CGNAT'
                      : 'Home Wi-Fi'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onToggleHelperOutage}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] border cursor-pointer ${
                  helperNodeDown
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                    : 'bg-[#171922] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <ServerCrash className="w-3.5 h-3.5" />
                <span>
                  {helperNodeDown ? 'Helper #1 Outage (On Mirror #2)' : 'Simulate Helper #1 Outage'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Live Packet & Privacy Receipt (Always Visible) */}
      <div className="rounded-2xl bg-[#11141f] border border-slate-800/90 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Under-the-Hood Delivery Trace
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="px-2 py-0.5 rounded bg-[#171922] border border-slate-800 text-slate-300">
              Push: {payloadBytesLabel}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#171922] border border-slate-800 text-[#29c5e6]">
              Sync: {latencyLabel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {traceSteps.map((step, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#0b0e15] border border-slate-800/80 px-3 py-2 flex items-start gap-2"
            >
              {step.status === 'ok' && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              {step.status === 'active' && (
                <RefreshCw className="w-3.5 h-3.5 text-[#29c5e6] shrink-0 mt-0.5" />
              )}
              {step.status === 'warn' && (
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              )}
              {step.status === 'fail' && (
                <Smartphone className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <div className="text-[11.5px] font-semibold text-white">{step.label}</div>
                <div className="text-[10.5px] text-slate-400 leading-snug">{step.detail}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800/80 text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            Server plaintext visible: 0 bytes (Zero-key helpers &amp; gateway)
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-slate-500">
            docs.pears.com · blind-peer · blind-push
          </span>
        </div>
      </div>
    </div>
  );
};
