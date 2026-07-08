import { View, Text, StyleSheet, Image, Dimensions, StatusBar } from 'react-native';
import React, { useState, useEffect } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import OtpInput from './Components/OtpInput';
import { FontSize, Fonts } from '../../../Theme/FontsSize';
import { Colours } from '../../../Theme/Colours/Color';
import CheckBox from '../../../Component/CheckBox';
import InputFeild from '../../../Component/InputFeild';
import Button from '../../../Component/Button';
import Toast from 'react-native-toast-message';
import LottieView from 'lottie-react-native';
import Carousel from 'react-native-reanimated-carousel';
import { CarouselData } from '../../../Data/LottieData';
import { scale, verticalScale } from '../../../Theme/Normalization';
import AsyncStorage from '@react-native-async-storage/async-storage';
const { width } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {


  const [checkNumber, setCheckNumber] = useState(false)

  const [number, setNumber] = useState("")
  const sendOtp = () => {

    if (number.length !== 10) {

      setCheckNumber(true);

      return;
    }


    setCheckNumber(false);


    Toast.show({
      type: "success",
      text1: "OTP sent successfully",
      position: "bottom"
    });


    navigation.navigate("Otp", {
      mobile: number
    });

  }



  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        enableOnAndroid={true}
        extraScrollHeight={verticalScale(150)}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.ImageContainer}>
          <Carousel
            width={width}
            height={verticalScale(300)}
            data={CarouselData}
            autoPlay
            loop
            autoPlayInterval={3000}
            pagingEnabled
            renderItem={({ item }) => (
              <LottieView
                source={item.animation}
                autoPlay
                loop
                resizeMode="contain"
                style={styles.lottie}
              />
            )}
          />
        </View>

        <View>
          <Text style={styles.LoginText}>Login</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "flex-start", paddingHorizontal: scale(16), marginTop: verticalScale(25), gap: scale(10) }}>
          <View style={{ height: verticalScale(50), width: scale(50), backgroundColor: "white", borderRadius: scale(10), justifyContent: "center", alignItems: "center", borderWidth: 0.8, borderColor: "grey", elevation: 5 }}>
            <Image source={require('../../../assets/Images/indianFlag.png')} style={{ height: "70%", width: "70%" }} resizeMode='contain' />
          </View>
          <View style={{ flex: 1 }}>
            <InputFeild
              placeHolder="Enter your mobile number"
              length={10}
              value={number}
              onChangeText={(text) => {
                setNumber(text)

                if (text.length === 10) {
                  setCheckNumber(false)
                }
              }}
            />
          </View>
        </View>

        {checkNumber ? (<View>
          <Text style={{ color: "red", paddingLeft: 90, marginTop: 5 }}>Enter Phone Number is not valid</Text>
        </View>) : null}


        <View style={styles.btn}>
          <Button
            title="Send OTP"
            onPress={sendOtp}
          />
        </View>


      </KeyboardAwareScrollView>

    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colours.BoneWhite,
  },
  contentContainer: {
    flexGrow: 1,
  },
  ImageContainer: {
    height: verticalScale(300),
  },
  image: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: scale(30),
    borderBottomRightRadius: scale(30),
  },
  LoginText: {
    fontSize: FontSize.lr,
    fontFamily: Fonts.MonserratExtraBold,
    textAlign: 'center',
    marginTop: verticalScale(20),
  },
  inputStyle: {
    marginTop: verticalScale(25),
    paddingHorizontal: scale(20),
  },
  Otp: {
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",

  },
  checkbox: {
    flexDirection: "row",
    gap: scale(10),
    paddingHorizontal: scale(20),
    marginTop: verticalScale(16),
    alignSelf: "flex-end"

  },
  btn: {
    marginTop: verticalScale(15),
    paddingHorizontal: scale(16),
    height: scale(20),
    marginBottom: verticalScale(30),
    backgroundColor: Colours.BoneWhite,
  },


  lottie: {
    width: "100%",
    height: "100%",
  },
});