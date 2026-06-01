import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Video, { SelectedVideoTrackType } from 'react-native-video';
import type {
  OnBandwidthUpdateData,
  OnBufferData,
  OnLoadData,
  OnPlaybackStateChangedData,
  OnPlaybackRateChangeData,
  OnProgressData,
  OnVideoAspectRatioData,
  OnVideoErrorData,
  OnVideoTracksData,
  ReactVideoProps,
} from 'react-native-video';
import Clipboard from '@react-native-clipboard/clipboard';
import { ControlBar } from './ControlBar';
import { LogPanel } from './LogPanel';
import { STREAM_PRESETS } from './types';
import type { TrackChoice } from './types';
import { useEventLog } from './useEventLog';

export const TestHarnessScreen: React.FC = () => {
  const [url, setUrl] = useState<string>(STREAM_PRESETS[0].url);
  const [draftUrl, setDraftUrl] = useState<string>(STREAM_PRESETS[0].url);
  const [trackChoice, setTrackChoice] = useState<TrackChoice>({ type: 'auto' });

  const log = useEventLog();

  const applyUrl = useCallback(() => {
    if (draftUrl.trim().length === 0) return;
    setUrl(draftUrl.trim());
  }, [draftUrl]);

  const handlePresetSelect = useCallback((presetUrl: string) => {
    setUrl(presetUrl);
    setDraftUrl(presetUrl);
  }, []);

  const handleCopyLog = useCallback(() => {
    const text = log.toText();
    Clipboard.setString(text);
    Alert.alert('Copied', `${log.entries.length} entries copied to clipboard.`);
  }, [log]);

  const selectedVideoTrack = useMemo<ReactVideoProps['selectedVideoTrack']>(
    () =>
      trackChoice.type === 'auto'
        ? { type: SelectedVideoTrackType.AUTO }
        : {
            type: SelectedVideoTrackType.RESOLUTION,
            value: trackChoice.value,
          },
    [trackChoice],
  );

  // Callback wiring — log every payload as-is.
  const onLoad = useCallback(
    (data: OnLoadData) => log.push('onLoad', 'load', data),
    [log],
  );
  const onVideoTracks = useCallback(
    (data: OnVideoTracksData) => log.push('onVideoTracks', 'track', data),
    [log],
  );
  const onBandwidthUpdate = useCallback(
    (data: OnBandwidthUpdateData) =>
      log.push('onBandwidthUpdate', 'bandwidth', data),
    [log],
  );
  const onPlaybackRateChange = useCallback(
    (data: OnPlaybackRateChangeData) =>
      log.push('onPlaybackRateChange', 'other', data),
    [log],
  );
  const onProgress = useCallback(
    (data: OnProgressData) =>
      log.pushProgress({
        currentTime: data.currentTime,
        playableDuration: data.playableDuration,
        seekableDuration: data.seekableDuration,
      }),
    [log],
  );
  const onBuffer = useCallback(
    (data: OnBufferData) => log.push('onBuffer', 'other', data),
    [log],
  );
  const onAspectRatio = useCallback(
    (data: OnVideoAspectRatioData) => log.push('onAspectRatio', 'other', data),
    [log],
  );
  const onPlaybackStateChanged = useCallback(
    (data: OnPlaybackStateChangedData) =>
      log.push('onPlaybackStateChanged', 'other', data),
    [log],
  );
  const onError = useCallback(
    (data: OnVideoErrorData) => log.push('onError', 'other', data),
    [log],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.kav}>
        <View style={styles.urlRow}>
          <TextInput
            style={styles.urlInput}
            value={draftUrl}
            onChangeText={setDraftUrl}
            onSubmitEditing={applyUrl}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Paste HLS .m3u8 URL"
            placeholderTextColor="#666"
          />
          <Text style={styles.applyHint} onPress={applyUrl}>
            Load
          </Text>
        </View>

        <View style={styles.videoWrap}>
          <Video
            key={url}
            source={{ uri: url }}
            style={styles.video}
            controls
            paused={false}
            resizeMode="contain"
            reportBandwidth
            selectedVideoTrack={selectedVideoTrack}
            onLoad={onLoad}
            onVideoTracks={onVideoTracks}
            onBandwidthUpdate={onBandwidthUpdate}
            onPlaybackRateChange={onPlaybackRateChange}
            onProgress={onProgress}
            onBuffer={onBuffer}
            onAspectRatio={onAspectRatio}
            onPlaybackStateChanged={onPlaybackStateChanged}
            onError={onError}
          />
        </View>

        <ControlBar
          selected={trackChoice}
          onSelect={setTrackChoice}
          onClearLog={log.clear}
          onCopyLog={handleCopyLog}
          onPresetSelect={handlePresetSelect}
        />

        <View style={styles.logPanelWrap}>
          <LogPanel entries={log.entries} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  kav: {
    flex: 1,
  },
  urlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: '#111',
  },
  urlInput: {
    flex: 1,
    color: '#EEE',
    backgroundColor: '#222',
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === 'ios' ? 8 : 4,
    borderRadius: 4,
    fontSize: 13,
  },
  applyHint: {
    color: '#7AB8FF',
    fontWeight: '700',
    marginLeft: 10,
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  videoWrap: {
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
  },
  video: {
    flex: 1,
  },
  logPanelWrap: {
    flex: 1,
  },
});
