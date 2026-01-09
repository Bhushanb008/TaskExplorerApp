import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Button,
  Dimensions,
} from 'react-native';
import TaskItem from '../components/TaskItem';
import {loadTasks, saveTasks} from '../storage/storage';
import axios from 'axios';
import NetworkError from '../components/NetworkError';
import NetInfo from '@react-native-community/netinfo';
import CustomHeader from '../components/CustomHeader';

const WIDTH = Dimensions?.get('screen')?.width;

const HomeScreen = ({navigation}) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [isNetConnected, setIsNetConnected] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsNetConnected(state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(false);

      const cached = await loadTasks();
      if (cached) {
        setTasks(cached);
        setLoading(false);
        return;
      }

      const {data} = await axios.get(
        'https://jsonplaceholder.typicode.com/todos',
      );

      setTasks(data);
      saveTasks(data);
    } catch (error) {
      console.log(error, 'error');
      setLoading(false);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = tasks.filter(item => {
    if (filter === 'completed') return item?.completed === true;
    if (filter === 'incomplete') return item?.completed === false;
    return true;
  });

  const toggleComplete = id => {
    const updated = tasks?.map(item =>
      item?.id === id ? {...item, completed: !item?.completed} : item,
    );
    setTasks(updated);
    saveTasks(updated);
  };

  if (loading)
    return (
      <View style={styles.loaderView}>
        <ActivityIndicator color={'black'} size="large" />
      </View>
    );

  const hasCache = tasks?.length > 0;
  if ((!isNetConnected && !hasCache) || error) {
    return <NetworkError onRetry={fetchTasks} />;
  }

  return (
    <View style={styles.mainView}>
      <CustomHeader Heading={'Tasks'}/>


      <View style={styles.filterRowStyle}>
        <TouchableOpacity
          style={[
            styles.filterButtonStyle,
            {
              backgroundColor: filter === 'all' ? '#fff' : undefined,
            },
          ]}
          onPress={() => setFilter('all')}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: filter === 'all' ? '600' : '400',
            }}>
            📋 All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButtonStyle,
            {
              backgroundColor: filter === 'completed' ? '#fff' : undefined,
            },
          ]}
          onPress={() => setFilter('completed')}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: filter === 'completed' ? '600' : '400',
            }}>
            ✓ Completed
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButtonStyle,
            {
              backgroundColor: filter === 'incomplete' ? '#fff' : undefined,
            },
          ]}
          onPress={() => setFilter('incomplete')}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: filter === 'incomplete' ? '600' : '400',
            }}>
            ✗ Incomplete
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={({item}) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Detail', {task: item, toggleComplete})
            }>
            <TaskItem task={item} />
          </TouchableOpacity>
        )}
        keyExtractor={item => item?.id?.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  filterRowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 10,
    marginTop:12,
    backgroundColor: '#E5E5E5',
    borderRadius: 30,
    width: WIDTH * 0.94,
    alignSelf: 'center',
  },
  filterButtonStyle: {
    padding: 5,
    borderRadius: 30,
    width: WIDTH * 0.28,
    margin: 3,
    alignItems: 'center',
  },
  loaderView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
