import { View, Text, StyleSheet, Image, Dimensions, StatusBar, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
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
  const backPressed = useRef(false);
  const [number, setNumber] = useState("")
  useFocusEffect(
    useCallback(() => {

      const backAction = () => {

        if (backPressed.current) {
          BackHandler.exitApp();
          return true;
        }


        backPressed.current = true;


        Toast.show({
          type: 'info',
          text1: 'Are you sure want to exit?',
          text2: 'Press back again to exit',
          visibilityTime: 1500,
        });


        const timer = setTimeout(() => {
          backPressed.current = false;
        }, 2000);


        return true;
      };


      const backHandle = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );


      return () => {
        backHandle.remove();
      };


    }, [])
  );
  const sendOtp = () => {

    if (number.length !== 10) {

      setCheckNumber(true);

      return;
    }


    setCheckNumber(false);


    Toast.show({
      type: "success",
      text1: "OTP sent successfully",
      position: "top"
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
              hasError={checkNumber}
              onChangeText={(text) => {
                setNumber(text)
                setCheckNumber(false)
              }}
            />
          </View>
        </View>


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