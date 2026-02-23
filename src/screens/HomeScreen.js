import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Video Call App</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Call')}
      >
        <Text style={styles.btnText}>Start Call</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center' },
  title: { fontSize:22, marginBottom:30 },
  button: {
    backgroundColor:'#4CAF50',
    padding:15,
    borderRadius:8
  },
  btnText: { color:'#fff', fontSize:16 }
});
