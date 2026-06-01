import React, { useRef } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import type { LogEntry, EventCategory } from './types';

const CATEGORY_COLORS: Record<EventCategory, string> = {
  bandwidth: '#7CFFB2', // green
  track: '#7AB8FF',     // blue
  load: '#FFB36B',      // orange
  other: '#E6E6E6',     // off-white
};

const formatTime = (ts: number): string => {
  const d = new Date(ts);
  const pad = (n: number, w = 2) => n.toString().padStart(w, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(
    d.getMilliseconds(),
    3,
  )}`;
};

interface LogPanelProps {
  entries: LogEntry[];
}

const Row = React.memo(({ entry }: { entry: LogEntry }) => {
  const color = CATEGORY_COLORS[entry.category];
  let payloadText: string;
  try {
    payloadText = JSON.stringify(entry.payload, null, 2);
  } catch {
    payloadText = String(entry.payload);
  }
  return (
    <View style={styles.row}>
      <Text style={styles.header}>
        <Text style={{ color }}>{entry.event}</Text>
        <Text style={styles.meta}>
          {'  '}
          {formatTime(entry.timestamp)} · {entry.platform} · {entry.timestamp}
        </Text>
      </Text>
      <Text style={[styles.payload, { color }]}>{payloadText}</Text>
    </View>
  );
});

export const LogPanel: React.FC<LogPanelProps> = ({ entries }) => {
  const listRef = useRef<FlatList<LogEntry>>(null);

  const renderItem: ListRenderItem<LogEntry> = ({ item }) => (
    <Row entry={item} />
  );

  return (
    <FlatList
      ref={listRef}
      style={styles.list}
      data={entries}
      keyExtractor={(e) => e.id}
      renderItem={renderItem}
      // Newest entries are at index 0; the list scrolls back to top on new data.
      onContentSizeChange={() => {
        listRef.current?.scrollToOffset({ offset: 0, animated: false });
      }}
      initialNumToRender={20}
      windowSize={10}
      removeClippedSubviews
      ListEmptyComponent={
        <Text style={styles.empty}>
          No events yet. Start playback to see callbacks here.
        </Text>
      }
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  row: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#222',
  },
  header: {
    fontSize: 12,
    fontWeight: '700',
  },
  meta: {
    color: '#888',
    fontWeight: '400',
  },
  payload: {
    marginTop: 4,
    fontFamily: 'Menlo',
    fontSize: 11,
    lineHeight: 14,
  },
  empty: {
    color: '#666',
    padding: 20,
    textAlign: 'center',
  },
});
