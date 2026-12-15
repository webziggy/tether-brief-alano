import React, { useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  Clock,
  CloudOff,
  Download,
  Film,
  Lock,
  Play,
  RefreshCw,
  Send,
  Settings as SettingsIcon,
  Shield,
  Signal,
  Sparkles,
  Wifi,
  Zap,
} from 'lucide-react';
import type {
  BuildMode,
  ChatMessage,
  LockNotification,
  NetworkKind,
  PhoneScreen,
} from '../types';

interface PhoneFrameProps {
  mode: BuildMode;
  screen: PhoneScreen;
  setScreen: (screen: PhoneScreen) => void;
  network: NetworkKind;
  mayaOnline: boolean;
  backgroundEnabled: boolean;
  setBackgroundEnabled: (val: boolean) => void;
  personalHelperActive: boolean;
  setPersonalHelperActive: (val: boolean) => void;
  helperNodeDown: boolean;
  ghostLoadingStage: 'idle' | 'loading' | 'stalled';
  notification: LockNotification | null;
  messages: ChatMessage[];
  resetToken: number;
  onBack: () => void;
  onTapNotification: () => void;
  onDownloadMedia: (msgId: string) => void;
  onSendMessage: (text: string) => void;
  onSwitchToProposed: () => void;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  mode,
  screen,
  setScreen,
  network,
  mayaOnline,
  backgroundEnabled,
  setBackgroundEnabled,
  personalHelperActive,
  setPersonalHelperActive,
  helperNodeDown,
  ghostLoadingStage,
  notification,
  messages,
  resetToken,
  onBack,
  onTapNotification,
  onDownloadMedia,
  onSendMessage,
  onSwitchToProposed,
}) => {
  const [draft, setDraft] = useState('');
  const [showBgPrompt, setShowBgPrompt] = useState(false);

  React.useEffect(() => {
    setShowBgPrompt(false);
  }, [resetToken, mode, screen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  const networkBadge = (() => {
    if (mode === 'before') {
      if (ghostLoadingStage === 'loading') {
        return {
          label: 'Probing direct P2P… (no fast relay)',
          accent: 'border-l-amber-400 text-amber-300',
        };
      }
      if (ghostLoadingStage === 'stalled') {
        return {
          label: 'Direct P2P timed out (Wi-Fi block)',
          accent: 'border-l-rose-500 text-rose-300',
        };
      }
    }
    if (network === 'strict-hotel') {
      return {
        label: 'Stable network · Encrypted relay',
        accent: 'border-l-emerald-400 text-emerald-300',
      };
    }
    if (network === 'mobile-4g') {
      return {
        label: 'Stable network · 4G relay ready',
        accent: 'border-l-emerald-400 text-emerald-300',
      };
    }
    return {
      label: 'Stable network · Direct P2P',
      accent: 'border-l-emerald-400 text-emerald-300',
    };
  })();

  return (
    <div className="relative mx-auto w-[340px] sm:w-[360px] rounded-[42px] border-[6px] border-[#1f2433] bg-[#0c0d12] shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden select-none">
      {/* Status bar */}
      <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-medium text-slate-300 bg-[#0c0d12]">
        <span>19:42</span>
        <div className="h-4 w-20 rounded-full bg-black/80 border border-slate-800/80" />
        <div className="flex items-center gap-1.5 text-slate-300">
          <Wifi className="w-3.5 h-3.5" />
          <Signal className="w-3.5 h-3.5" />
          <span className="inline-flex items-center gap-0.5 text-[10px] rounded px-1 bg-slate-800 text-slate-200">
            65
          </span>
        </div>
      </div>

      {/* Main screen viewport */}
      <div className="h-[580px] flex flex-col bg-[#0c0d12] relative overflow-hidden">
        {screen === 'lock' && (
          <div className="flex-1 flex flex-col justify-between p-5 bg-gradient-to-b from-[#101421] via-[#0c0d12] to-[#080a0f]">
            <div className="text-center mt-5">
              <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 mb-2">
                <Lock className="w-3 h-3" />
                <span>Phone Locked · App Closed</span>
              </div>
              <div className="text-5xl font-light tracking-tight text-white">19:42</div>
              <div className="text-xs text-slate-400 mt-1">Monday, 14 December</div>
            </div>

            <div className="space-y-3 my-auto">
              {notification ? (
                <button
                  type="button"
                  onClick={onTapNotification}
                  className={`w-full text-left rounded-2xl p-3.5 border transition-all cursor-pointer group ${
                    notification.isGenericPlaceholder
                      ? 'bg-[#171922]/95 border-rose-500/60 hover:border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.18)]'
                      : 'bg-[#171922]/95 border-[#29c5e6]/50 hover:border-[#29c5e6] keet-pulse'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-[#29c5e6] text-[#081018] font-bold flex items-center justify-center text-[9px]">
                        K
                      </span>
                      <span className="font-semibold text-slate-200">Keet</span>
                      <span className="text-slate-500">· {notification.arrivedAtLabel}</span>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        notification.decryptedLocally
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-rose-500/15 text-rose-300'
                      }`}
                    >
                      {notification.decryptedLocally ? 'Local decrypt' : 'No inline text'}
                    </span>
                  </div>

                  <div className="text-[13px] font-semibold text-white">
                    {notification.title}
                  </div>
                  {notification.subtitle && (
                    <div className="text-[11px] text-[#29c5e6] mt-0.5">
                      {notification.subtitle}
                    </div>
                  )}
                  <div className="text-[12.5px] text-slate-200 mt-1 leading-snug">
                    {notification.body}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[10.5px] text-slate-400 border-t border-slate-800/80 pt-2">
                    <span>
                      {notification.opened
                        ? 'Previously opened · Tap to view room'
                        : 'Tap banner to open room'}
                    </span>
                    <span className="text-[#29c5e6] font-medium group-hover:translate-x-0.5 transition-transform">
                      {notification.opened ? 'Re-open →' : 'Open →'}
                    </span>
                  </div>
                </button>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-800 bg-[#12151e]/60 p-4 text-center">
                  <Bell className="w-5 h-5 text-slate-500 mx-auto mb-1.5" />
                  <p className="text-xs text-slate-400">
                    Waiting for incoming push… trigger a message from Maya on the right panel.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2">
              <button
                type="button"
                onClick={() => setScreen('chat')}
                className="px-3 py-1.5 rounded-full bg-[#171922] border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                Unlock to Chats
              </button>
              <button
                type="button"
                onClick={() => setScreen('settings')}
                className="px-3 py-1.5 rounded-full bg-[#171922] border border-slate-800 text-slate-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <SettingsIcon className="w-3 h-3" /> Settings
              </button>
            </div>
          </div>
        )}

        {screen === 'chat' && (
          <>
            {/* Top Room Bar matching Keet UI */}
            <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#12141c] border-b border-slate-800/80">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setScreen('lock')}
                  title="Lock phone"
                  className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="w-8 h-8 rounded-full bg-[#7c3aed] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  MC
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-white truncate">
                    Maya Chen · Rough Cut
                  </div>
                  <div className="text-[10.5px] flex items-center gap-1.5 truncate">
                    {mode === 'before' && ghostLoadingStage !== 'idle' ? (
                      <span className="text-amber-300">0 member · Loading messages…</span>
                    ) : mayaOnline ? (
                      <span className="text-emerald-300 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                        Maya online · Direct sync active
                      </span>
                    ) : (
                      <span className="text-slate-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-500 inline-block" />
                        Maya offline · Helper sync
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setScreen('settings')}
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#29c5e6] hover:bg-slate-800 cursor-pointer"
                title="Keet Settings"
              >
                <SettingsIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Stable network green-stripe bar from v4.27.2 Profile screenshot */}
            <div
              className={`mx-3 mt-2.5 rounded-lg bg-[#171922] border border-slate-800/90 border-l-[3px] px-3 py-1.5 flex items-center justify-between text-[11px] ${networkBadge.accent}`}
            >
              <span className="font-medium truncate">{networkBadge.label}</span>
              <span className="text-[10px] text-slate-400 font-mono shrink-0 ml-2">
                {helperNodeDown ? 'Mirror #2 active' : 'Zero-key cache'}
              </span>
            </div>

            {/* Live backfill toast when fetching-peer */}
            {(() => {
              const activeTransfer = messages.find(
                (m) => m.media && m.media.availability === 'fetching-peer'
              );
              if (!activeTransfer?.media) return null;
              const isPeer = activeTransfer.media.fetchSource === 'peer';
              return (
                <div className="mx-3 mt-2 rounded-lg bg-[#0d222e] border border-[#29c5e6]/60 px-3 py-1.5 flex items-center justify-between text-[11px] text-[#7ae4f8] shadow-[0_0_20px_rgba(41,197,230,0.18)]">
                  <span className="inline-flex items-center gap-1.5 font-medium truncate">
                    <RefreshCw className="w-3 h-3 animate-spin text-[#29c5e6] shrink-0" />
                    <span className="truncate">
                      {isPeer
                        ? `Auto-backfilling ${activeTransfer.media.sizeMb} MB via Maya (0 B server)`
                        : helperNodeDown
                        ? `Fetching ${activeTransfer.media.sizeMb} MB from Mirror #2…`
                        : `Fetching ${activeTransfer.media.sizeMb} MB from helper…`}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] font-bold shrink-0 ml-2">
                    {activeTransfer.media.progress}%
                  </span>
                </div>
              );
            })()}

            {/* Chat body */}
            <div className="flex-1 overflow-y-auto phone-scroll px-3 py-3 space-y-2.5">
              {mode === 'before' && ghostLoadingStage !== 'idle' ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <RefreshCw
                    className={`w-7 h-7 mb-3 ${
                      ghostLoadingStage === 'loading'
                        ? 'text-[#29c5e6] animate-spin'
                        : 'text-rose-400'
                    }`}
                  />
                  <div className="text-sm font-semibold text-white">
                    {ghostLoadingStage === 'loading'
                      ? 'Loading messages…'
                      : 'Taking longer than expected'}
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {ghostLoadingStage === 'loading'
                      ? 'Alert gave no inline text; app is cold-starting peer discovery behind Wi-Fi firewall…'
                      : 'Ghost notification bug: the alert buzzed, yet text is still blank because background wake failed before timeout.'}
                  </p>
                  {ghostLoadingStage === 'stalled' && (
                    <button
                      type="button"
                      onClick={onSwitchToProposed}
                      className="mt-4 px-3.5 py-2 rounded-xl bg-[#29c5e6] text-[#071019] text-xs font-bold hover:brightness-110 cursor-pointer"
                    >
                      See Proposed Fix (Scene 2) →
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {messages.map((msg) => {
                    const isSelf = msg.sender === 'alex';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-snug border ${
                            isSelf
                              ? 'bg-[#183044] border-[#29c5e6]/30 text-slate-100 rounded-br-sm'
                              : 'bg-[#171922] border-slate-800 text-slate-100 rounded-bl-sm'
                          }`}
                        >
                          <div className="text-[12.5px]">{msg.text}</div>

                          {msg.media && (
                            <div className="mt-2 rounded-xl bg-[#0e1118] border border-slate-800 p-2.5 space-y-2">
                              <div className="flex items-start gap-2">
                                <div className="p-2 rounded-lg bg-[#29c5e6]/15 text-[#29c5e6] shrink-0">
                                  <Film className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[11.5px] font-semibold text-white truncate">
                                    {msg.media.filename}
                                  </div>
                                  <div className="text-[10.5px] text-slate-400">
                                    {msg.media.sizeMb} MB · Uncompressed video
                                  </div>
                                </div>
                              </div>

                              {msg.media.availability === 'cached-on-helper' && (
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between text-[10.5px] text-emerald-300">
                                    <span className="inline-flex items-center gap-1">
                                      <Shield className="w-3 h-3" />
                                      {msg.media.ttlDaysLeft === null
                                        ? 'Pinned on Personal Helper (No expiry)'
                                        : `Held by encrypted helper (${msg.media.ttlDaysLeft}d left)`}
                                    </span>
                                  </div>

                                  {!backgroundEnabled && showBgPrompt ? (
                                    <div className="rounded-lg bg-[#191d2b] border border-amber-400/40 p-2 text-[10.5px] text-slate-200 space-y-1.5">
                                      <div className="font-semibold text-amber-300 flex items-center gap-1">
                                        <BatteryCharging className="w-3.5 h-3.5" />
                                        Allow background sync for this 420 MB clip?
                                      </div>
                                      <p className="text-slate-400 leading-snug">
                                        Keet keeps background swarming off by default to spare battery.
                                      </p>
                                      <div className="flex gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setBackgroundEnabled(true);
                                            setShowBgPrompt(false);
                                            onDownloadMedia(msg.id);
                                          }}
                                          className="px-2.5 py-1 rounded bg-[#29c5e6] text-[#071019] font-semibold cursor-pointer"
                                        >
                                          Allow &amp; Fetch
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setShowBgPrompt(false);
                                            onDownloadMedia(msg.id);
                                          }}
                                          className="px-2 py-1 rounded bg-slate-800 text-slate-300 cursor-pointer"
                                        >
                                          Just now
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (!backgroundEnabled) {
                                          setShowBgPrompt(true);
                                        } else {
                                          onDownloadMedia(msg.id);
                                        }
                                      }}
                                      className="w-full py-1.5 rounded-lg bg-[#29c5e6]/15 hover:bg-[#29c5e6]/25 border border-[#29c5e6]/40 text-[#29c5e6] text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                      <Download className="w-3.5 h-3.5" />
                                      Fetch video from helper
                                    </button>
                                  )}
                                </div>
                              )}

                              {msg.media.availability === 'ttl-expired' && (
                                <div className="space-y-2">
                                  <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-2 text-[11px] text-amber-200 flex items-start gap-1.5">
                                    <CloudOff className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-300" />
                                    <span>
                                      {personalHelperActive
                                        ? 'Already expired before upgrade — waiting for Maya online once to auto-pin future copies.'
                                        : 'Waiting for Maya or a group peer online to fetch video (420 MB helper window ended).'}
                                    </span>
                                  </div>
                                  {!personalHelperActive && (
                                    <button
                                      type="button"
                                      onClick={() => setScreen('helper-upgrade')}
                                      className="w-full py-1.5 px-2.5 rounded-lg bg-[#7c3aed]/25 hover:bg-[#7c3aed]/40 border border-[#7c3aed]/50 text-purple-200 text-[10.5px] font-medium flex items-center justify-between cursor-pointer"
                                    >
                                      <span className="inline-flex items-center gap-1">
                                        <Sparkles className="w-3 h-3 text-purple-300" />
                                        Prevent future expiry · Personal Helper
                                      </span>
                                      <span>View →</span>
                                    </button>
                                  )}
                                </div>
                              )}

                              {msg.media.availability === 'fetching-peer' && (
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between text-[10.5px] text-[#29c5e6]">
                                    <span>
                                      {msg.media.fetchSource === 'peer'
                                        ? 'P2P chunks streaming from Maya…'
                                        : 'Pulling chunks from encrypted helper…'}
                                    </span>
                                    <span className="font-mono">{msg.media.progress}%</span>
                                  </div>
                                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                                    <div
                                      className="h-full bg-[#29c5e6] transition-all duration-150"
                                      style={{ width: `${msg.media.progress}%` }}
                                    />
                                  </div>
                                </div>
                              )}

                              {msg.media.availability === 'downloaded' && (
                                <div className="flex items-center justify-between text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-2.5 py-1.5">
                                  <span className="inline-flex items-center gap-1 font-medium">
                                    <Play className="w-3 h-3" />
                                    Saved on device · Ready offline
                                  </span>
                                  <span className="text-[10px] font-mono">0 B server</span>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="mt-1 flex items-center justify-end gap-1.5 text-[10px] text-slate-400">
                            <span>{msg.timestamp}</span>
                            {isSelf && msg.delivery === 'held-by-helper' && (
                              <span className="inline-flex items-center gap-0.5 text-amber-300 font-medium">
                                <Clock className="w-2.5 h-2.5" /> Held by encrypted helper
                              </span>
                            )}
                            {isSelf && msg.delivery === 'delivered-direct' && (
                              <span className="inline-flex items-center gap-0.5 text-emerald-300 font-medium">
                                <CheckCheck className="w-3 h-3" /> Direct P2P
                              </span>
                            )}
                            {!isSelf && (
                              <span className="inline-flex items-center gap-0.5 text-[#29c5e6]">
                                <Check className="w-2.5 h-2.5" /> Text synced first
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-2.5 bg-[#12141c] border-t border-slate-800/80 flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                disabled={mode === 'before' && ghostLoadingStage !== 'idle'}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  mode === 'before' && ghostLoadingStage !== 'idle'
                    ? 'Waiting for room sync…'
                    : mayaOnline
                    ? 'Message Maya directly…'
                    : 'Send to encrypted helper…'
                }
                className="flex-1 rounded-full bg-[#171922] border border-slate-700/80 px-3.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#29c5e6] disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={mode === 'before' && ghostLoadingStage !== 'idle'}
                className="p-2 rounded-full bg-[#29c5e6] text-[#071019] hover:brightness-110 cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                title="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </>
        )}

        {screen === 'settings' && (
          <div className="flex-1 flex flex-col bg-[#0c0d12]">
            <div className="flex items-center gap-2.5 px-3.5 py-3 bg-[#12141c] border-b border-slate-800/80">
              <button
                type="button"
                onClick={onBack}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 cursor-pointer"
                aria-label="Go back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-semibold text-white">Settings (v4.27.2 UX)</span>
            </div>

            <div className="p-3.5 space-y-3 overflow-y-auto phone-scroll text-xs">
              <div className="rounded-xl bg-[#171922] border border-slate-800 p-3 flex items-center justify-between">
                <div className="pr-2">
                  <div className="text-white font-medium">Running in background</div>
                  <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                    {mode === 'before'
                      ? 'Allow Keet to run in the background during large tasks. Defaults OFF with no smart transfer prompt.'
                      : 'Allow Keet to run in the background during large tasks. Defaults OFF; prompted only when needed.'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBackgroundEnabled(!backgroundEnabled)}
                  className={`w-10 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                    backgroundEnabled ? 'bg-[#29c5e6]' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                      backgroundEnabled ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="rounded-xl bg-[#171922] border border-slate-800 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">Helper Cache Mirrors (pick: 2)</span>
                  <span className="text-[10.5px] text-emerald-300 font-mono">0 keys held</span>
                </div>
                <div className="text-[11px] text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Helper A (Primary)</span>
                    <span className={helperNodeDown ? 'text-rose-400' : 'text-emerald-300'}>
                      {helperNodeDown ? 'Offline (failover)' : 'Healthy'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Helper B (Fallback)</span>
                    <span className="text-emerald-300">Active mirror</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setScreen('helper-upgrade')}
                className="w-full rounded-xl bg-[#6d28d9] hover:bg-[#7c3aed] p-3 text-left text-white flex items-center justify-between cursor-pointer"
              >
                <div>
                  <div className="font-semibold">Personal Helper Cache</div>
                  <div className="text-[11px] text-purple-200">
                    {personalHelperActive
                      ? 'Active · Zero media expiry enabled'
                      : 'Optional 24/7 personal mirror (zero lock-in)'}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        )}

        {screen === 'helper-upgrade' && (
          <div className="flex-1 flex flex-col bg-[#0c0d12]">
            <div className="flex items-center gap-2.5 px-3.5 py-3 bg-[#12141c] border-b border-slate-800/80">
              <button
                type="button"
                onClick={onBack}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 cursor-pointer"
                aria-label="Go back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-semibold text-white">Personal Helper Cache</span>
            </div>

            <div className="p-4 space-y-3 text-xs">
              <div className="rounded-2xl bg-[#171922] border border-[#7c3aed]/50 p-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[#29c5e6] font-semibold">
                  <Zap className="w-4 h-4" />
                  <span>Keep heavy videos ready 24/7</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Core text chat &amp; short alerts stay <strong>100% free</strong>. Add a zero-key Personal Helper for persistent video seeding while your phone sleeps.
                </p>
                <ul className="space-y-1 text-slate-400 pt-1">
                  <li>• End-to-end encrypted — server holds zero keys</li>
                  <li>• Works outbound &amp; inbound for all your rooms</li>
                  <li>
                    • Self-host anytime (<code className="text-[#29c5e6]">pear blind-peer</code>) — zero lock-in
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPersonalHelperActive(!personalHelperActive);
                  setScreen('chat');
                }}
                className="w-full py-2.5 rounded-xl bg-[#29c5e6] text-[#071019] font-bold hover:brightness-110 cursor-pointer"
              >
                {personalHelperActive
                  ? 'Disable Personal Helper Simulation'
                  : 'Enable Personal Helper ($1.99/mo or USDT)'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Home bar */}
      <div className="py-2 flex justify-center bg-[#0c0d12]">
        <div className="h-1 w-28 rounded-full bg-slate-700" />
      </div>
    </div>
  );
};
