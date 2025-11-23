import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button, Alert } from 'react-native';
import { useAuth } from '../../../context/AuthContext';
import { getTasksForUser, toggleCompleteForUser, deleteTaskForUser, Task } from '../../../lib/tasks';
import TodoItem from '@/components/todo-item';
import { router } from 'expo-router';
import { useIsFocused } from '@react-navigation/native';

export default function TodosList() {
  const { userEmail } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const isFocused = useIsFocused();

  const load = React.useCallback(async () => {
    if (!userEmail) return;
    const t = await getTasksForUser(userEmail);
    setTasks(t);
  }, [userEmail]);

  useEffect(() => {
    // Reload when component mounts or when screen comes into focus
    if (userEmail && isFocused) load();
  }, [userEmail, isFocused]);

  const onToggle = async (id: string) => {
    if (!userEmail) return;
    await toggleCompleteForUser(userEmail, id);
    load();
  };

  const onDelete = (id: string) => {
    Alert.alert('Eliminar', '¿Eliminar tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          if (!userEmail) return;
          await deleteTaskForUser(userEmail, id);
          load();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Tareas</Text>
        <Button title="Nueva" onPress={() => router.push('/todos/new')} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(i) => (i ? i.id : Math.random().toString())}
        renderItem={({ item }) =>
          item ? (
            <TodoItem task={item} onToggle={() => onToggle(item.id)} onDelete={() => onDelete(item.id)} />
          ) : null
        }
        ListEmptyComponent={() => <Text style={styles.empty}>No hay tareas todavía.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  empty: { textAlign: 'center', marginTop: 40, color: 'gray' },
});
