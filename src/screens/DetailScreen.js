import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import CustomHeader from '../components/CustomHeader';

const WIDTH = Dimensions?.get('screen')?.width;

const DetailScreen = ({route, navigation}) => {
  const {task, toggleComplete} = route?.params;

  const handleToggle = () => {
    toggleComplete(task?.id);
    navigation.goBack();
  };

  return (
    <View style={styles.mainViewStyle}>
      <View>
        <CustomHeader
          Heading="Task Details"
          backIcon
          onBackPress={() => navigation.goBack()}
        />

        <View style={styles.detailsCardStyle}>
          <Text style={styles.titleTextStyle}>{task?.title}</Text>

          <View style={styles.horizontalViewStyle}>
            <Text style={styles.labelTextStyle}>User ID:</Text>
            <Text style={styles.itemTextStyle}>{task?.userId}</Text>
          </View>

          <View style={styles.horizontalViewStyle}>
            <Text style={styles.labelTextStyle}>Task ID:</Text>
            <Text style={styles.itemTextStyle}>{task?.id}</Text>
          </View>

          <View style={styles.statusView}>
            <Text
              style={[
                styles.statusTextStyle,
                {
                  color: task?.completed ? 'green' : 'red',
                },
              ]}>
              {task?.completed ? '✓ Completed' : '✗ Incomplete'}
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.buttonStyle} onPress={handleToggle}>
        <Text style={styles.buttonTextStyle}>
          {task?.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default DetailScreen;

const styles = StyleSheet.create({
  mainViewStyle: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between'
  },
  detailsCardStyle: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 10,
    marginTop: 13,
    width: WIDTH * 0.9,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  titleTextStyle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
    color: '#000',
  },
  horizontalViewStyle: {
    flexDirection: 'row',
    marginTop: 6,
  },
  labelTextStyle: {
    fontSize: 15,
    fontWeight: '500',
    width: 90,
    color: '#555',
  },
  itemTextStyle: {
    fontSize: 15,
    fontWeight: '400',
    color: '#222',
  },
  statusView: {
    marginTop: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#EFEFEF',
    alignItems: 'flex-start',
  },
  statusTextStyle: {
    fontSize: 15,
    fontWeight: '600',
    paddingLeft: 4,
  },
  buttonStyle: {
    backgroundColor: 'rgb(226, 133, 62)',
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom:18,
    width: WIDTH * 0.9,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonTextStyle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
