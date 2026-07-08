import { TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { Colours } from '../Theme/Colours/Color';
import Entypo from 'react-native-vector-icons/Entypo';
import Toast from 'react-native-toast-message';
type Props = {
  checked: boolean;
  onPress: () => void;
  disabled?: boolean;
};

const CheckBox = ({
  checked,
  onPress,
  disabled,
}: Props) => {

   const handlePress = () => {
    if (disabled===false) {
      Toast.show({
        type: 'success',
        text1: 'OTP send Successfully.',
        position:"top",
        visibilityTime:1500
      });
    }

    onPress();
  };
  return (
    <TouchableOpacity onPress={handlePress} disabled={disabled} style={[
      Style.Container,
      {
        opacity: disabled ? 0.4 : 1,
      },
    ]}>
      {checked && <Entypo name="check" color="orange" size={18} />}
    </TouchableOpacity>
  )
}

export default CheckBox

const Style = StyleSheet.create({
  Container: {
    height: 25,
    width: 25,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colours.white,
    borderWidth: 0.8,
    borderColor: "grey"
  }
})