import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import Toast, {
  BaseToast,
  ErrorToast,
} from 'react-native-toast-message';


export const toastConfig = {

  success: (props: any) => (

    <View pointerEvents="none">
      <BaseToast
        {...props}
        style={{
          borderColor: 'red',
          borderLeftColor: 'red',
          backgroundColor: '#FFCCCB',
          borderWidth: 1,
          borderLeftWidth: 1,
          height: 50,
          borderRadius: 10,
        }}

        contentContainerStyle={{
          paddingHorizontal: 10,
        }}

        text1Style={{
          fontSize: 12,
          fontWeight: '600',
          color: '#000',
        }}

        text2Style={{
          fontSize: 14,
          color: 'gray',
        }}
      />
    </View>

  ),


  error: (props: any) => (

    <View pointerEvents="none">
      <ErrorToast
        {...props}
        style={{
          borderColor: 'red',
          borderLeftColor: 'red',
          borderWidth: 1,
          borderLeftWidth: 1,
          height: 70,
          borderRadius: 10,
        }}

        text1Style={{
          fontSize: 16,
        }}
      />
    </View>

  ),


  info: (props: any) => (
    <TouchableOpacity
      activeOpacity={props.activeOpacity ?? 0.9}
      onPress={() => {
        console.log("Info Toast pressed");
        if (props.onPress) props.onPress();
        Toast.hide();
      }}
      style={styles.infoToast}
    >
      <Text style={styles.title}>
        {props.text1}
      </Text>

      <Text style={styles.message}>
        {props.text2}
      </Text>
    </TouchableOpacity>
  )

}



const styles = StyleSheet.create({

  infoToast: {
    width: '90%',
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 15,
  },


  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },


  message: {
    color: '#ddd',
    marginTop: 5
  }

})