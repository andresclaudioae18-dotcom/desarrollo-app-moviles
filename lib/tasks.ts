// Delay native module imports to runtime to avoid bundler/native initialization errors


export interface Task {
  id: string;
  title: string;
  imageUri?: string;
  location?: { latitude: number; longitude: number } | null;
  completed: boolean;
  createdAt: number;
}

async function ensureDir() {
  try {
    // Prefer the legacy filesystem API if available for SDK compatibility
    let FileSystemModule: any;
    try {
      FileSystemModule = await import('expo-file-system/legacy');
    } catch (e) {
      // fallback to main package
      FileSystemModule = await import('expo-file-system');
    }
    const FS = (FileSystemModule as any).default ?? FileSystemModule;
    const TASKS_DIR = `${FS.documentDirectory ?? ''}tasks/`;
    try {
      const info = await FS.getInfoAsync(TASKS_DIR);
      if (!info.exists) {
        await FS.makeDirectoryAsync(TASKS_DIR, { intermediates: true });
      }
    } catch (e) {
      console.warn('ensureDir getInfo/mkdir warning', e);
    }
    return TASKS_DIR;
  } catch (e) {
    console.warn('ensureDir error', e);
    // fallback to documentDirectory or empty string
    try {
      let FileSystemModule = null;
      try {
        FileSystemModule = await import('expo-file-system/legacy');
      } catch (e2) {
        FileSystemModule = await import('expo-file-system');
      }
      const FS = (FileSystemModule as any).default ?? FileSystemModule;
      return `${FS.documentDirectory ?? ''}`;
    } catch (e2) {
      return '';
    }
  }
}

export const storageKeyForUser = (userEmail: string) => `tasks:${userEmail}`;

export async function getTasksForUser(userEmail: string): Promise<Task[]> {
  try {
    const AsyncStorageModule = await import('@react-native-async-storage/async-storage');
    const AsyncStorage = (AsyncStorageModule as any).default ?? AsyncStorageModule;
    const raw = await AsyncStorage.getItem(storageKeyForUser(userEmail));
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('getTasksForUser error', e);
    return [];
  }
}

export async function saveTasksForUser(userEmail: string, tasks: Task[]) {
  try {
    const AsyncStorageModule = await import('@react-native-async-storage/async-storage');
    const AsyncStorage = (AsyncStorageModule as any).default ?? AsyncStorageModule;
    await AsyncStorage.setItem(storageKeyForUser(userEmail), JSON.stringify(tasks));
  } catch (e) {
    console.warn('saveTasksForUser error', e);
    throw e;
  }
}

export async function addTaskForUser(userEmail: string, task: Task) {
  const tasks = await getTasksForUser(userEmail);
  tasks.unshift(task);
  await saveTasksForUser(userEmail, tasks);
}

export async function deleteTaskForUser(userEmail: string, taskId: string) {
  const tasks = await getTasksForUser(userEmail);
  const filtered = tasks.filter((t) => t.id !== taskId);
  await saveTasksForUser(userEmail, filtered);
}

export async function toggleCompleteForUser(userEmail: string, taskId: string) {
  const tasks = await getTasksForUser(userEmail);
  const updated = tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t));
  await saveTasksForUser(userEmail, updated);
}

export async function saveImageToLocal(uri: string) {
  try {
    // Try legacy FS first for SDK compatibility
    let FileSystemModule: any;
    try {
      FileSystemModule = await import('expo-file-system/legacy');
    } catch (e) {
      FileSystemModule = await import('expo-file-system');
    }
    const FS = (FileSystemModule as any).default ?? FileSystemModule;
    const TASKS_DIR = await ensureDir();
    const filename = uri.split('/').pop();
    const dest = `${TASKS_DIR}${Date.now()}_${filename}`;
    try {
      if (typeof FS.copyAsync === 'function') {
        await FS.copyAsync({ from: uri, to: dest });
        return dest;
      }
      if (typeof FS.moveAsync === 'function') {
        await FS.moveAsync({ from: uri, to: dest });
        return dest;
      }
      console.warn('saveImageToLocal: no copy/move functions available on FS, returning original uri');
      return uri;
    } catch (e) {
      // If copy/move fails due to deprecation or other FS issues, log and return original uri
      console.warn('saveImageToLocal copy/move failed', e);
      return uri;
    }
  } catch (e) {
    console.warn('saveImageToLocal error', e);
    return uri;
  }
}
