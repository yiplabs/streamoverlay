export type StreamMode = 'night' | 'day';
export type QueueStatus = 'next' | 'queued' | 'shown';
export type NdaTaskStatus = 'pending' | 'active' | 'done';
export type SocialPlatform = 'youtube' | 'twitter' | 'twitch' | 'dvc';

export interface StreamState {
  id: number;
  now_building_title: string;
  now_building_meta: string;
  goal_title: string;
  goal_total: number;
  goal_done: number;
  todays_build: string;
  starting_soon_minutes: number;
  starting_soon_started_at: string;
  brb_minutes: number;
  brb_started_at: string;
  nda_title: string;
  nda_subtitle: string;
  nda_client_name: string;
  nda_client_desc: string;
  mode: StreamMode;
  updated_at: string;
}

export interface QueueItem {
  id: string;
  handle: string;
  project: string;
  tech_stack: string[];
  position: number;
  status: QueueStatus;
  created_at: string;
}

export interface NdaTask {
  id: string;
  label: string;
  status: NdaTaskStatus;
  position: number;
  created_at: string;
}

export interface SocialCount {
  platform: SocialPlatform;
  handle: string;
  count: string;
  label: string;
  updated_at: string;
}
