import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';

const WIDTH = Dimensions?.get('screen')?.width;
const TaskItem = ({task}) => {
  return (
    <View style={[styles.itemStyle, {}]}>
      <Text style={styles.textStyle}>{task?.title}</Text>
      <Text
        style={[
          styles.statusTextStle,
          {backgroundColor: task?.completed ? '#88E788' : '#FA5053'},
        ]}>
        {task?.completed ? '✓ Completed' : '✗ Incomplete'}
      </Text>
    </View>
  );
};

export default TaskItem;

const styles = StyleSheet.create({
  itemStyle: {
    padding: 8,
    margin: 6,
    width:WIDTH*0.92,
    alignSelf:'center',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'grey',
    backgroundColor: '#fff',
    shadowColor: '#fff',
    // backgroundColor: '#FDAA48',
    // shadowColor: '#FDAA48',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  textStyle: {
    fontSize: 15,
    fontWeight: '500',
  },
  statusTextStle: {
    marginTop: 5,
    width: WIDTH * 0.3,
    textAlign: 'center',
    borderRadius: 10,
    padding: 2,
  },
});
