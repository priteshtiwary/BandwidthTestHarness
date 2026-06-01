export type EventCategory = 'bandwidth' | 'track' | 'load' | 'other';

export interface LogEntry {
  id: string;
  timestamp: number;
  platform: string;
  event: string;
  category: EventCategory;
  payload: unknown;
}

export interface StreamPreset {
  label: string;
  url: string;
}

export const STREAM_PRESETS: StreamPreset[] = [
  {
    label: 'HEVC',
    url: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/bipbop_adv_example_hevc/master.m3u8',
  },
  {
    label: 'AVC',
    url: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_ts/master.m3u8',
  },
];

export type TrackChoice =
  | { type: 'auto' }
  | { type: 'resolution'; value: number };

export const TRACK_CHOICES: { label: string; value: TrackChoice }[] = [
  { label: 'Auto', value: { type: 'auto' } },
  { label: '360p', value: { type: 'resolution', value: 360 } },
  { label: '480p', value: { type: 'resolution', value: 480 } },
  { label: '720p', value: { type: 'resolution', value: 720 } },
];
