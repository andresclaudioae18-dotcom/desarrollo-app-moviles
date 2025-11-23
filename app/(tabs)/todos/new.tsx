import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Alert } from 'react-native';
// Delay native module imports to runtime to avoid expo-router scanning-time errors
import { useAuth } from '../../../context/AuthContext';
import { addTaskForUser, saveImageToLocal, Task } from '../../../lib/tasks';
import { router } from 'expo-router';

export default function NewTask() {
  const { userEmail } = useAuth();
  const [title, setTitle] = useState('');
  const [image, setImage] = useState<string | undefined>(undefined);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  const pickImage = async () => {
    try {
      const ImagePickerModule = await import('expo-image-picker');
      console.warn('ImagePickerModule keys', Object.keys(ImagePickerModule));
      const ImagePicker = (ImagePickerModule as any).default ?? ImagePickerModule;
      console.warn('Resolved ImagePicker', !!ImagePicker, typeof ImagePicker);
      // Prefer functions on resolved ImagePicker, but fall back to the raw module in case of bundler wrappers
      const requestPerm =
        (ImagePicker as any).requestMediaLibraryPermissionsAsync ??
        (ImagePicker as any).requestPermissionsAsync ??
        (ImagePicker as any).requestMediaLibraryPermissions ??
        (ImagePickerModule as any).requestMediaLibraryPermissionsAsync ??
        (ImagePickerModule as any).requestPermissionsAsync ??
        (ImagePickerModule as any).requestMediaLibraryPermissions;
      const launch =
        (ImagePicker as any).launchImageLibraryAsync ??
        (ImagePicker as any).launchImageLibrary ??
        (ImagePickerModule as any).launchImageLibraryAsync ??
        (ImagePickerModule as any).launchImageLibrary;
      console.warn('ImagePicker functions', {
        hasRequest: !!requestPerm,
        hasLaunch: !!launch,
      });
      if (typeof requestPerm !== 'function' || typeof launch !== 'function') {
        console.warn('ImagePicker API missing - module keys', Object.keys(ImagePickerModule));
        Alert.alert('No disponible', 'El selector de imágenes no está disponible en este entorno.');
        return;
      }
      let permission;
      try {
        permission = await requestPerm();
      } catch (permErr) {
        console.warn('requestPerm threw', permErr);
        Alert.alert('Error de permisos', 'No se pudo solicitar permisos de la galería.');
        return;
      }
      const granted = (permission && (permission.granted || permission.status === 'granted')) ?? false;
      if (!granted) {
        Alert.alert('Permiso denegado', 'No se pudo acceder a la galería. Por favor habilita permisos.');
        return;
      }
      const result = await launch({ quality: 0.7, mediaTypes: (ImagePicker as any).MediaTypeOptions?.Images ?? (ImagePickerModule as any).MediaTypeOptions?.Images });
      const cancelled = (result as any).canceled ?? (result as any).cancelled ?? false;
      if (!cancelled) {
        const uri = (result as any).uri ?? (result as any).assets?.[0]?.uri ?? (result as any).output?.uri;
        if (uri) setImage(uri);
      }
    } catch (e) {
      console.warn('pickImage error', e);
      Alert.alert('Error', 'No se pudo abrir la galería.');
    }
  };

  const takePhoto = async () => {
    try {
      const ImagePickerModule = await import('expo-image-picker');
      console.warn('ImagePickerModule(keys) camera', Object.keys(ImagePickerModule));
      const ImagePicker = (ImagePickerModule as any).default ?? ImagePickerModule;
      console.warn('Resolved ImagePicker (camera)', !!ImagePicker, typeof ImagePicker);
      const requestCam =
        (ImagePicker as any).requestCameraPermissionsAsync ??
        (ImagePicker as any).requestPermissionsAsync ??
        (ImagePicker as any).requestCameraPermissions ??
        (ImagePickerModule as any).requestCameraPermissionsAsync ??
        (ImagePickerModule as any).requestPermissionsAsync ??
        (ImagePickerModule as any).requestCameraPermissions;
      const launchCam =
        (ImagePicker as any).launchCameraAsync ??
        (ImagePicker as any).launchCamera ??
        (ImagePickerModule as any).launchCameraAsync ??
        (ImagePickerModule as any).launchCamera;
      console.warn('ImagePicker camera functions', { hasRequestCam: !!requestCam, hasLaunchCam: !!launchCam });
      if (typeof requestCam !== 'function' || typeof launchCam !== 'function') {
        console.warn('ImagePicker camera API missing - module keys', Object.keys(ImagePickerModule));
        Alert.alert('No disponible', 'La cámara no está disponible en este entorno.');
        return;
      }
      let camPerm;
      try {
        camPerm = await requestCam();
      } catch (permErr) {
        console.warn('requestCam threw', permErr);
        Alert.alert('Error de permisos', 'No se pudo solicitar permisos de la cámara.');
        return;
      }
      const camGranted = (camPerm && (camPerm.granted || camPerm.status === 'granted')) ?? false;
      if (!camGranted) {
        Alert.alert('Permiso denegado', 'No se pudo acceder a la cámara. Por favor habilita permisos.');
        return;
      }
      const resultCam = await launchCam({ quality: 0.7 });
      const cancelledCam = (resultCam as any).canceled ?? (resultCam as any).cancelled ?? false;
      if (!cancelledCam) {
        const uri = (resultCam as any).uri ?? (resultCam as any).assets?.[0]?.uri ?? (resultCam as any).output?.uri;
        if (uri) setImage(uri);
      }
    } catch (e) {
      console.warn('takePhoto error', e);
      Alert.alert('Error', 'No se pudo abrir la cámara.');
    }
  };

  const getLocation = async () => {
    try {
      const LocationModule = await import('expo-location');
      console.warn('LocationModule keys', Object.keys(LocationModule));
      const Location = (LocationModule as any).default ?? LocationModule;
      console.warn('Resolved Location', !!Location, typeof Location, Object.keys(Location || {}));
      const requestPerm =
        (Location as any).requestForegroundPermissionsAsync ??
        (Location as any).requestPermissionsAsync ??
        (LocationModule as any).requestForegroundPermissionsAsync ??
        (LocationModule as any).requestPermissionsAsync ??
        null;
      const getPos =
        (Location as any).getCurrentPositionAsync ??
        (Location as any).getLastKnownPositionAsync ??
        (LocationModule as any).getCurrentPositionAsync ??
        (LocationModule as any).getLastKnownPositionAsync ??
        null;
      console.warn('Location functions', { hasRequest: !!requestPerm, hasGetPos: !!getPos });
      if (typeof requestPerm !== 'function' || typeof getPos !== 'function') {
        console.warn('Location API missing - module keys', Object.keys(LocationModule));
        Alert.alert('No disponible', 'Servicios de ubicación no están disponibles en este entorno.');
        return;
      }
      let permRes;
      try {
        permRes = await requestPerm();
      } catch (permErr) {
        console.warn('requestForegroundPermissionsAsync threw', permErr);
        Alert.alert('Error de permisos', 'No se pudo solicitar permisos de ubicación.');
        return;
      }
      const status = permRes?.status ?? permRes?.granted ? 'granted' : permRes;
      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'No se pudo obtener la ubicación.');
        return;
      }
      const loc = await getPos({ accuracy: (Location as any).Accuracy?.Lowest ?? 1 });
      setLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
    } catch (e) {
      console.warn('getLocation error', e);
      Alert.alert('Error', 'No se pudo obtener la ubicación.');
    }
  };

  const onSubmit = async () => {
    if (!userEmail) {
      Alert.alert('No autenticado', 'Inicia sesión para crear tareas.');
      return;
    }
    if (!title.trim()) {
      Alert.alert('Título requerido', 'Agrega un título para la tarea.');
      return;
    }

    let savedImage = undefined;
    if (image) {
      savedImage = await saveImageToLocal(image);
    }

    const task: Task = {
      id: `${Date.now()}-${Math.floor(Math.random() * 100000)}`,
      title: title.trim(),
      imageUri: savedImage,
      location,
      completed: false,
      createdAt: Date.now(),
    };

    await addTaskForUser(userEmail, task);
    Alert.alert('Tarea creada', 'Tarea creada con éxito.', [
      {
        text: 'Ver tareas',
        onPress: () => router.push('/todos'),
      },
      {
        text: 'Crear otra',
        style: 'cancel',
        onPress: () => {
          setTitle('');
          setImage(undefined);
          setLocation(null);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nueva Tarea</Text>
      <TextInput style={styles.input} placeholder="Título" value={title} onChangeText={setTitle} />

      <View style={styles.row}>
        <Button title="Seleccionar foto" onPress={pickImage} />
        <View style={{ width: 12 }} />
        <Button title="Tomar foto" onPress={takePhoto} />
      </View>

      {image ? <Image source={{ uri: image }} style={styles.preview} /> : null}

      <View style={{ height: 12 }} />
      <Button title="Obtener ubicación" onPress={getLocation} />
      {location ? <Text style={styles.meta}>Lat: {location.latitude.toFixed(4)} Lon: {location.longitude.toFixed(4)}</Text> : null}

      <View style={{ height: 12 }} />
      <Button title="Guardar" onPress={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 8, marginBottom: 12 },
  row: { flexDirection: 'row', marginBottom: 12 },
  preview: { width: '100%', height: 200, borderRadius: 8, marginTop: 8 },
  meta: { marginTop: 8, color: 'gray' },
});
