import { View, Text, TextInput, StyleSheet } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Colours } from '../Theme/Colours/Color';
import { scale, verticalScale } from '../Theme/Normalization';
import { FontSize, Fonts } from '../Theme/FontsSize';

type props = {
  placeHolder: string;
  length?: number;
  editable?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
  hasError?: boolean;
}

const InputFeild = ({
  placeHolder,
  length,
  editable = true,
  value: propValue,
  onChangeText,
  hasError = false,
}: props) => {
  const [value, setValue] = useState(propValue || "")

  useEffect(() => {
    if (propValue !== undefined) {
      setValue(propValue)
    }
  }, [propValue])

  return (
    <View>
      <View style={[Style.inputContainer, { borderColor: hasError ? Colours.error : "grey" }]}>
        <View>
          <Text style={{ fontSize: 16, fontWeight: '600' }}>+91</Text>
        </View>
        <TextInput
          placeholder={placeHolder}
          value={value}
          placeholderTextColor="grey"
          editable={editable}
          onChangeText={(val) => {
            setValue(val);
            onChangeText?.(val);
          }}
          maxLength={length}
          style={{ fontSize: 16, width: "100%" }}
          keyboardType='number-pad'
        />
      </View>
      {hasError && (
        <View style={Style.errorContainer}>
          <Text style={Style.errorText}>Please Enter Valid Number</Text>
        </View>
      )}
    </View>
  )
}

export default InputFeild

const Style = StyleSheet.create({
  inputContainer: {
    height: verticalScale(50),
    width: '100%',

    borderWidth: 0.5,
    borderColor: "grey",
    elevation: 5,
    alignItems: "center",
    paddingHorizontal: scale(16),
    gap: scale(15),
    flexDirection: "row",
    backgroundColor: Colours.white,
    borderRadius: scale(10),
  },
  errorContainer: {
    marginTop: verticalScale(6),
    paddingHorizontal: scale(4),
  },
  errorText: {
    color: Colours.error,
    fontSize: FontSize.small + 2, // 12
    fontFamily: Fonts.MontserrateRegular,
  }
})