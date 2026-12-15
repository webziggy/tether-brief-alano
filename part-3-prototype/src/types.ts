export type BuildMode = 'before' | 'proposed';

export type PhoneScreen = 'lock' | 'chat' | 'settings' | 'helper-upgrade';

export type NetworkKind = 'strict-hotel' | 'mobile-4g' | 'home-wifi';

export type MediaAvailability =
  | 'cached-on-helper'
  | 'ttl-expired'
  | 'fetching-peer'
  | 'downloaded';

export type DeliveryBadge =
  | 'delivered-direct'
  | 'held-by-helper'
  | 'syncing-relay'
  | 'ghost-stalled';

export interface ChatMessage {
  id: string;
  sender: 'maya' | 'alex';
  senderName: string;
  timestamp: string;
  text: string;
  bytes: number;
  delivery: DeliveryBadge;
  media?: {
    filename: string;
    sizeMb: number;
    ttlDaysLeft: number | null;
    availability: MediaAvailability;
    fetchSource?: 'helper' | 'peer';
    progress: number;
  };
}

export interface LockNotification {
  id: string;
  title: string;
  subtitle?: string;
  body: string;
  isGenericPlaceholder: boolean;
  bytes: number;
  decryptedLocally: boolean;
  opened?: boolean;
  arrivalSeconds: number;
  arrivedAtLabel: string;
}

export interface TraceStep {
  label: string;
  detail: string;
  status: 'ok' | 'warn' | 'fail' | 'active';
}
