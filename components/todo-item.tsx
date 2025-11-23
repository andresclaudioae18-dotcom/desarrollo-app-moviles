import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Task } from '../lib/tasks';

interface Props {
  task?: Task | null;
  onToggle: () => void;
  onDelete: () => void;
}

export default function TodoItem({ task, onToggle, onDelete }: Props) {
  if (!task) {
    return null;
  }

  return (
    <View style={[styles.row, task.completed ? styles.completed : null]}>
      {task.imageUri ? <Image source={{ uri: task.imageUri }} style={styles.thumb} /> : null}
      <View style={styles.content}>
        <Text style={styles.title}>{task.title}</Text>
        {task.location ? (
          <Text style={styles.meta}>Lat: {task.location.latitude.toFixed(4)}, Lon: {task.location.longitude.toFixed(4)}</Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={onToggle} style={styles.button}>
          <Text>{task.completed ? '↺' : '✓'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={styles.button}>
          <Text>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 8, borderBottomWidth: 1, borderColor: '#eee' },
  completed: { opacity: 0.6 },
  thumb: { width: 64, height: 64, borderRadius: 6, marginRight: 8 },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 12, color: 'gray' },
  actions: { flexDirection: 'row', marginLeft: 8 },
  button: { padding: 8, marginLeft: 6 },
});
