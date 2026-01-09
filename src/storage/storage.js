import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'TASKS';

export const saveTasks = async (tasks) => {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
  } catch (error) {
    console.log('Errorwhilesavee', error);
  }
};

export const loadTasks = async () => {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json != null ? JSON.parse(json) : null;
  } catch (error) {
    console.log('Errorinloadddddddddd', error);
    return null;
  }
};
