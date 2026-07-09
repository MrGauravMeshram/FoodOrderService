import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native'
import React, { useState, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Octicons from 'react-native-vector-icons/Octicons';
import { verticalScale } from '../../../Theme/Normalization';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Zocial from 'react-native-vector-icons/Zocial';
import OtpInputs from './Components/OtpInput';
import Toast from 'react-native-toast-message';
import Button from '../../../Component/Button';

const OtpScreen = ({ navigation, route }: any) => {
    const { mobile } = route.params;
    const [otpComplete, setOtpComplete] = useState(false)
    const [sendOtp, SetSendOtp] = useState(false)
    const [time, setTime] = useState(30)


    const sendMessage = () => {
        SetSendOtp(true)
        Toast.show({
            type: "success",
            text1: "OTP Re-send successfully",
            visibilityTime: 1500
        })
        const timer = setInterval(() => {

            setTime(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    SetSendOtp(false);

                    return 30;

                }

                return prev - 1;
            });

        }, 1000);


        return () => clearInterval(timer);

    }
    const handleCall = () => {
        const phoneNumber = '8767351819';

        Linking.openURL(`tel:${phoneNumber}`)
            .catch(err => {
                console.log('Error opening dialer:', err);
            });
    }


    return (
        <View style={Style.container}>
            <View style={Style.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Octicons name="arrow-left" color="#000" size={24} />
                </TouchableOpacity>

                <View><Text>Verify Detials</Text></View>
                <View><Text>{`Otp  Send Into ${mobile}`}</Text></View>
            </View>
            <View style={{ flex: 1, paddingHorizontal: 16, marginTop: 32, }}>
                <Text>Enter Otp</Text>
                <View>
                    <OtpInputs enabled={true} onOtpComplete={(value) => {
                        setOtpComplete(value)
                    }} />
                </View>
                <View style={{ marginTop: 10, }}><Text>{`Didn't Receive the Otp ? Retry`}{sendOtp ? <Text>{` in ${time}`}</Text> : <Text> Via:</Text>} </Text></View>
                <View style={{ flexDirection: "row", gap: 8, }}>
                    <TouchableOpacity style={Style.messbox} onPress={sendMessage}>
                        <MaterialIcons name="message" color="#000" size={14} />
                        <Text>SMS</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={Style.messbox} onPress={handleCall}>
                        <Zocial name="call" color="#000" size={14} />
                        <Text>Call</Text>
                    </TouchableOpacity>
                </View>
                <View style={Style.btn}>
                    <Button title="Verify and Processed" disabled={!otpComplete} onPress={() => navigation.navigate("Home")} />
                </View>
            </View>

        </View>
    )
}

export default OtpScreen

const Style = StyleSheet.create({
    container: {
        flex: 1,

        backgroundColor: "#FBFBFB"
    },
    header: {
        height: verticalScale(130),
        paddingVertical: verticalScale(40),
        paddingHorizontal: 16,
        backgroundColor: "#E8F9FF",
        gap: 5
    },
    messbox: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        marginTop: 10,
        backgroundColor: "#E8F9FF",
        borderWidth: 1.5,
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        borderColor: "#73A5CA",
        borderRadius: 8,
        flexDirection: "row"
    },
    btn: {
        marginTop: 10,
    }
})