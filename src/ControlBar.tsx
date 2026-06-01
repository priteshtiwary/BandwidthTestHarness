import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { TRACK_CHOICES, STREAM_PRESETS } from './types';
import type { TrackChoice } from './types';

interface ControlBarProps {
  selected: TrackChoice;
  onSelect: (choice: TrackChoice) => void;
  onClearLog: () => void;
  onCopyLog: () => void;
  onPresetSelect: (url: string) => void;
}

const trackEqual = (a: TrackChoice, b: TrackChoice): boolean => {
  if (a.type !== b.type) return false;
  if (a.type === 'resolution' && b.type === 'resolution') {
    return a.value === b.value;
  }
  return true;
};

export const ControlBar: React.FC<ControlBarProps> = ({
  selected,
  onSelect,
  onClearLog,
  onCopyLog,
  onPresetSelect,
}) => {
  return (
    <View style={styles.bar}>
      <View style={styles.row}>
        <Text style={styles.label}>Track:</Text>
        {TRACK_CHOICES.map((choice) => {
          const active = trackEqual(selected, choice.value);
          return (
            <Pressable
              key={choice.label}
              onPress={() => onSelect(choice.value)}
              style={[styles.btn, active && styles.btnActive]}>
              <Text style={[styles.btnText, active && styles.btnTextActive]}>
                {choice.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Preset:</Text>
        {STREAM_PRESETS.map((p) => (
          <Pressable
            key={p.label}
            onPress={() => onPresetSelect(p.url)}
            style={styles.btn}>
            <Text style={styles.btnText}>{p.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.row}>
        <Pressable onPress={onClearLog} style={[styles.btn, styles.utility]}>
          <Text style={styles.btnText}>Clear Log</Text>
        </Pressable>
        <Pressable onPress={onCopyLog} style={[styles.btn, styles.utility]}>
          <Text style={styles.btnText}>Copy Log</Text>
        </Pressable>
      </View>

      <Text style={styles.note}>
        Note: simulate network throttling via Xcode Network Link Conditioner (3G
        preset). Cannot be triggered from inside the app.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    backgroundColor: '#1A1A1D',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#333',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginVertical: 2,
  },
  label: {
    color: '#999',
    fontSize: 12,
    marginRight: 8,
    minWidth: 56,
  },
  btn: {
    backgroundColor: '#2A2A30',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
    marginRight: 6,
    marginVertical: 2,
  },
  btnActive: {
    backgroundColor: '#3E7AE6',
  },
  utility: {
    backgroundColor: '#3A2A2A',
  },
  btnText: {
    color: '#DDD',
    fontSize: 12,
    fontWeight: '600',
  },
  btnTextActive: {
    color: '#FFF',
  },
  note: {
    color: '#888',
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 4,
  },
});
