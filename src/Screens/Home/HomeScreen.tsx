import {View, Text, StatusBar, ImageBackground, Alert, Linking,} from 'react-native'
import React,{useState} from 'react'
import { Colours } from '../../Theme/Colours/Color'
import HomeHeader from './Component/HomeHeader'
import LinearGradient from 'react-native-linear-gradient';
import SearchBar from '../../Component/SearchBar'
import Pill from './Component/Pill'
import requestLocationPermission from '../../utility/LocationPremission'
import { useEffect } from 'react'
import ServiceCard from '../../Component/MostBookCard'
import { MostBookedServices } from '../../Data/MostBookService'
import Animated, { useAnimatedRef, useScrollOffset, useAnimatedStyle, interpolateColor } from 'react-native-reanimated'
import { FlatList } from 'react-native-gesture-handler'
import Carousel from 'react-native-reanimated-carousel';
import ServiceBanner from './Component/ServiceBanner';
import { BannerData } from '../../Data/BannerData';
import { Dimensions } from 'react-native';
import RecentBookingCard from './Component/RecentBooking'
import { RecentBookingServices } from '../../Data/RecentBookingData'
import { CleaningEssentials } from '../../Data/CleaningEssentials'
import { verticalScale } from '../../Theme/Normalization'
import ExitApp from '../../utility/ExitApp'
import { style } from '../../Style/HomeScreenStyle'
import { useDispatch, useSelector } from 'react-redux';
import { setIsSticky } from '../../State/StickySlice';
import { AppDispatch, RootState } from '../../State/Store';
import { loadSavedData, setSelectedLocation, setIsLoadingLocation } from '../../State/AddressSlice';
import { getStorage, saveStorage } from '../../Storage/AddressStore';
import Geolocation from 'react-native-geolocation-service';
import { reverseGeocode } from '../../helpers/geoapify';
import { Address } from '../../utility/Address';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
const [isSticky, setLocalIsSticky] = useState(false);
const [stickyPosition, setStickyPosition] = useState(0);
const scrollRef = useAnimatedRef();
const scrollOffset = useScrollOffset(scrollRef)
const dispatch = useDispatch<AppDispatch>()
const selectedLocation = useSelector((state: RootState) => state.address.selectedLocation);
const addressState = useSelector((state: RootState) => state.address);
const [storageLoaded, setStorageLoaded] = useState(false);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const storedData = await getStorage();
        if (storedData) {
          dispatch(loadSavedData({
            ...storedData,
            selectedLocation: null
          }));
        }
      } catch (err) {
        console.log("Error loading storage:", err);
      } finally {
        setStorageLoaded(true);
      }
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    if (!storageLoaded) return;

    if (!selectedLocation) {
      fetchCurrentLocation();
    }
  }, [storageLoaded, selectedLocation]);

  ExitApp();                                                                                                                                                                                  

  useEffect(() => {
    dispatch(setIsSticky(isSticky));
  }, [isSticky, dispatch]);

  const HeaderAnimationStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      scrollOffset.value,
      [330, 380],
      ['rgba(255,255,255,0)', 'rgba(255,255,255,1.0)']
    );
    return {
      backgroundColor,

    };
  })

  const fetchCurrentLocation = async () => {
    dispatch(setIsLoadingLocation(true));
    const hasPermission = await requestLocationPermission();

    if (!hasPermission) {
      Alert.alert(
        'Location Permission Required',
        'This app needs location permission to find and show nearby services. Please enable it in Settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
      dispatch(setIsLoadingLocation(false));
      return;
    }

    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;

        try {
          const location = await reverseGeocode(latitude, longitude);
          const formatted = location?.properties?.formatted || 'Unknown Location';

          const currentAddr: Address = {
            id: 'current',
            title: 'Other',
            address: formatted,
            latitude,
            longitude,
            houseNumber: '',
          };

          dispatch(setSelectedLocation(currentAddr));
        } catch (error) {
          console.log("Error reverse geocoding or saving location:", error);
        } finally {
          dispatch(setIsLoadingLocation(false));
        }
      },
      error => {
        console.log("Geolocation Error:", error);
        dispatch(setIsLoadingLocation(false));
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  };
  const renderMostBookedItem = ({ item }: any) => (
    <ServiceCard
      image={item.image}
      title={item.title}
      rating={item.rating}
      reviews={item.reviews}
      price={item.price}
      onPress={() => console.log('Service pressed!')}
    />
  );

  const renderRecentBookingItem = ({ item }: any) => (
    <RecentBookingCard
      image={item.image}
      title={item.title}
      provider={item.provider}
      bookedOn={item.bookedOn}
      status={item.status}
      price={item.price}
      rating={item.rating}
    />
  );

  const renderCleaningEssentialItem = ({ item }: any) => (
    <ServiceCard
      image={item.image}
      title={item.title}
      rating={item.rating}
      reviews={item.reviews}
      price={item.price}
      onPress={() => console.log('Service pressed!')}
    />
  );

  return (
    <View style={style.Container}>
      <StatusBar barStyle= {isSticky?"dark-content":"light-content"} />
      <Animated.ScrollView ref={scrollRef}
        scrollEventThrottle={16}
        stickyHeaderIndices={[2]}
        overScrollMode='never'
      onScroll={(e) => {
  const scrollY = e.nativeEvent.contentOffset.y;

  console.log("scrollY:", scrollY);
  console.log("stickyPosition:", stickyPosition);

  const sticky = scrollY >= stickyPosition;

  console.log("sticky:", sticky);

  if (sticky !== isSticky) {
     setLocalIsSticky(sticky);
  }
}}
        contentContainerStyle={{ paddingBottom: verticalScale(70) }}
      >

        <ImageBackground
          source={{ uri: "https://i.pinimg.com/1200x/55/fa/03/55fa030c535f28fb1a54f1d87483ddda.jpg" }}
          style={style.bgim}
          resizeMode='cover'
        >
          <LinearGradient colors={['#000', 'transparent', 'transparent']} style={style.linearGradient} />
        </ImageBackground>

        <View>
          <HomeHeader />
        </View>

        <Animated.View style={[style.searchHeader,{backgroundColor:isSticky?"white":"transparent"},HeaderAnimationStyle]}
         onLayout={(e) => {
    setStickyPosition(e.nativeEvent.layout.y);
  }}>
          <SearchBar editable={false} />
        </Animated.View>

        <View style={{ height: verticalScale(260) }} />

        <View style={{ backgroundColor: Colours.BoneWhite }}>
          <Pill />
        </View>
        <View >
          <Text style={style.lebel}>Most Book Services</Text>
        </View>
        <View>
          <FlatList
            data={MostBookedServices}
            renderItem={renderMostBookedItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={style.serviceCard}
          />
        </View>
        <View
          style={style.Banner}>
          <Carousel
            loop
            autoPlay
            autoPlayInterval={3000}
            width={width}
            height={verticalScale(330)}
            pagingEnabled
            snapEnabled
            data={BannerData}
            scrollAnimationDuration={800}
           onConfigurePanGesture={(gesture: any) => {
    gesture
      .activeOffsetX([-10, 10]) 
      .failOffsetY([-5, 5]);    
  }}
            renderItem={({ item }) => (
              <ServiceBanner
                image={item.image}
                badge={item.badge}
                title={item.title}
                subtitle={item.subtitle}
                buttonText={item.buttonText}
              />
            )}
          />
        </View>
        <View>
          <Text style={style.lebel}>Recent Booking</Text>
          <FlatList
            data={RecentBookingServices}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            renderItem={renderRecentBookingItem}
            contentContainerStyle={style.serviceCard}
          />
        </View>
        <View>
          <Text style={style.lebel}>Cleaning Essentials</Text>
          <FlatList
            data={CleaningEssentials}
            renderItem={renderCleaningEssentialItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[style.serviceCard, { paddingBottom: verticalScale(20) }]}
          />
        </View>
      </Animated.ScrollView>
    </View>
  )
}

export default HomeScreen
