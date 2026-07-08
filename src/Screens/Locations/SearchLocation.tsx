import { View, Text, StyleSheet, StatusBar, Alert, ScrollView, FlatList, TouchableOpacity, PermissionsAndroid } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeaderLocation from './component/HeaderLocation'
import { Colours } from '../../Theme/Colours/Color'
import { Fonts } from '../../Theme/FontsSize'
import SearchBar from '../../Component/SearchBar'
import Geolocation from 'react-native-geolocation-service';
import { searchPlaces, reverseGeocode } from "../../helpers/geoapify";
import LocationCard from './component/LocationCard'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../State/Store'
import { loadSavedData, deleteAddress, setSelectedLocation, addRecentLocation } from '../../State/AddressSlice'
import { getStorage, saveStorage } from '../../Storage/AddressStore'
import { Address } from '../../utility/Address'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { scale, verticalScale } from '../../Theme/Normalization'
import ScalePressable from '../../Component/ScalePressable'

const SearchLocation = ({ navigation }: any) => {
    const dispatch = useDispatch()
    const [searchText, setSearchText] = useState('');
    const skipNextReverseGeocode = useRef(false);
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const addressState = useSelector((state: RootState) => state.address)
    const savedAddresses = addressState.savedAddresses
    const recentLocations = addressState.recentLocations || []
    const [currentLocation, setCurrentLocation] = useState<string>('')
    const [currentCoords, setCurrentCoords] = useState<{ latitude: number; longitude: number } | null>(null);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const storedData = await getStorage();
                if (storedData) {
                    dispatch(loadSavedData(storedData));
                }
            } catch (err) {
                console.log("Error:", err);
            }
        };
        loadInitialData();
        if (skipNextReverseGeocode.current) {
            skipNextReverseGeocode.current = false;
            return;
        }

        const fetchLoc = async () => {
            const hasPermission = await PermissionsAndroid.check(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
            );
            if (!hasPermission) {
                console.log("Location permission not granted, skipping geocode on SearchLocation");
                return;
            }

            Geolocation.getCurrentPosition(
                async position => {
                    const { latitude, longitude } = position.coords;
                    setCurrentCoords({ latitude, longitude });

                    console.log("Latitude:", latitude);
                    console.log("Longitude:", longitude);

                    const location = await reverseGeocode(latitude, longitude);

                    console.log(location);

                    console.log("Address:", location?.properties?.formatted);
                    setCurrentLocation(location?.properties?.formatted || '')
                },
                error => {
                    console.log(error);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 10000,
                }
            );
        };

        fetchLoc();
    }, []);
    useEffect(() => {
        if (!searchText.trim()) {
            setSearchResults([]);
            return;
        }

        const delayDebounce = setTimeout(async () => {
            const results = await searchPlaces(searchText);
            setSearchResults(results || []);
        }, 300);

        return () => clearTimeout(delayDebounce);
    }, [searchText]);





    const handleDeleteAddress = (id: string) => {
        Alert.alert(
            "Delete Address",
            "Are you sure you want to delete this address?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            dispatch(deleteAddress(id));
                            const isSelectedDeleted = addressState.selectedLocation?.id === id;
                            if (isSelectedDeleted) {
                                dispatch(setSelectedLocation(null));
                            }
                            const updatedSavedAddresses = savedAddresses.filter(item => item.id !== id);
                            const updatedState = {
                                ...addressState,
                                savedAddresses: updatedSavedAddresses,
                                selectedLocation: isSelectedDeleted ? null : addressState.selectedLocation,
                            };
                            await saveStorage(updatedState);
                        } catch (err) {
                            console.log("Error deleting address:", err);
                        }
                    }
                }
            ]
        );
    };

    const handleSelectCurrentLocation = async () => {
        if (!currentLocation) return;
        const currentAddr: Address = {
            id: 'current',
            title: 'Other',
            address: currentLocation,
            latitude: currentCoords?.latitude || 0,
            longitude: currentCoords?.longitude || 0,
            houseNumber: '',
        };
        dispatch(setSelectedLocation(currentAddr));
        try {
            const updatedState = {
                ...addressState,
                selectedLocation: currentAddr,
            };
            await saveStorage(updatedState);
        } catch (err) {
            console.log("Error saving current location:", err);
        }
        navigation.goBack();
    };

    const handleSelectSavedLocation = async (item: Address) => {
        dispatch(setSelectedLocation(item));
        try {
            const updatedState = {
                ...addressState,
                selectedLocation: item,
            };
            await saveStorage(updatedState);
        } catch (err) {
            console.log("Error saving selected location:", err);
        }
        navigation.goBack();
    };

    return (
        <SafeAreaView style={Style.container}>
            <StatusBar barStyle={"dark-content"} />
            <View style={Style.containerBox}>
                <HeaderLocation title={"Select a Location"} icon={"down"} />
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: verticalScale(24) }} showsVerticalScrollIndicator={false}>
                <View style={Style.searchBox}>
                    <SearchBar
                        title="Search a Location"
                        value={searchText}
                        onChangeText={setSearchText}
                        onFocus={() => setIsSearchFocused(true)}
                        onBlur={() => setIsSearchFocused(false)}
                    />
                </View>
                {searchResults.length > 0 && (
                    <View style={Style.searchResultsContainer}>
                        <FlatList
                            data={searchResults}
                            keyExtractor={(item, index) => item.properties.place_id || index.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={Style.searchResultItem}
                                    onPress={async () => {
                                        const [lon, lat] = item.geometry.coordinates;
                                        const newAddress: Address = {
                                            id: Date.now().toString(),
                                            title: "Other",
                                            address: item.properties.formatted,
                                            latitude: lat,
                                            longitude: lon,
                                            houseNumber: '',
                                        };

                                        dispatch(setSelectedLocation(newAddress));
                                        dispatch(addRecentLocation(newAddress));

                                        try {
                                            const updatedRecent = [
                                                newAddress,
                                                ...recentLocations.filter(r => r.address !== newAddress.address)
                                            ];
                                            const updatedState = {
                                                ...addressState,
                                                selectedLocation: newAddress,
                                                recentLocations: updatedRecent,
                                            };
                                            await saveStorage(updatedState);
                                        } catch (err) {
                                            console.log("Error saving location:", err);
                                        }

                                        setSearchText('');
                                        setSearchResults([]);
                                        navigation.goBack();
                                    }}
                                >
                                    <MaterialIcons name="location-on" size={20} color={Colours.gray} />
                                    <Text style={Style.searchResultText} numberOfLines={2}>
                                        {item.properties.formatted}
                                    </Text>
                                </TouchableOpacity>
                            )}
                            keyboardShouldPersistTaps="handled"
                        />
                    </View>
                )}
                <ScalePressable
                    style={{
                        paddingHorizontal: scale(16),
                        overflow: 'hidden'
                    }}
                    onPress={handleSelectCurrentLocation}
                >
                    <LocationCard icon="my-location" title="Use current location" address={currentLocation} />
                </ScalePressable>

                <ScalePressable style={{
                    paddingHorizontal: scale(16),
                    overflow: 'hidden'
                }}
                    onPress={() => navigation.navigate("AddMapScreen")}>
                    <LocationCard icon="add-location" title="Add New Address" address={''} />
                </ScalePressable>

                {isSearchFocused && recentLocations.length > 0 && (
                    <View style={{ paddingHorizontal: 16, marginTop: 16 }}>

                        <Text style={Style.sectionTitle}>
                            Recent Addresses
                        </Text>

                        {recentLocations.map(item => (
                            <ScalePressable
                                key={item.id}
                                style={{ marginVertical: verticalScale(4) }}
                                onPress={() => handleSelectSavedLocation(item)}
                            >
                                <LocationCard
                                    icon="watch-later"
                                    title={item.address}
                                    address=""
                                />
                            </ScalePressable>
                        ))}

                    </View>
                )}
                {savedAddresses && savedAddresses.length > 0 && (
                    <View style={{ marginTop: verticalScale(24), paddingHorizontal: scale(16) }}>
                        <Text style={Style.sectionTitle}>Saved Addresses</Text>
                        {savedAddresses.map((item) => {
                            const iconName = item.title === 'Home' ? 'home' : item.title === 'Work' ? 'work' : 'place';
                            const displayAddress = `${item.houseNumber}${item.landmark ? `, ${item.landmark}` : ''}, ${item.address}`;
                            const distance = item.title === 'Home' ? '11 m' : item.title === 'Work' ? '2.6 km' : '4.5 km';
                            return (
                                <ScalePressable
                                    key={item.id}
                                    style={{ marginVertical: verticalScale(4) }}
                                    onPress={() => handleSelectSavedLocation(item)}
                                >
                                    <LocationCard
                                        icon={iconName}
                                        title={item.title}
                                        address={displayAddress}
                                        distance={distance}
                                        phoneNumber="+91-9834504856"
                                        showActions={true}
                                        onDelete={() => handleDeleteAddress(item.id)}
                                        onShare={() => console.log('Share pressed for', item.id)}
                                        onMore={() => console.log('More pressed for', item.id)}
                                    />
                                </ScalePressable>
                            );
                        })}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    )
}

export default SearchLocation

const Style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colours.BoneWhite,
    },
    containerBox: {
        paddingHorizontal: scale(16),
    },
    searchBox: {
        paddingHorizontal: scale(16),
        marginTop: verticalScale(20)
    },
    sectionTitle: {
        fontSize: 13,
        fontFamily: Fonts.MontserrateSemiBold,
        color: Colours.mediumGray,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        marginBottom: verticalScale(8),
        marginLeft: scale(4),
    },
    searchResultText: {
        fontSize: 14,
        color: Colours.charcoal,
        flex: 1,
    },
    searchResultItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderBottomWidth: 0.5,
        borderBottomColor: Colours.BoneWhite,
        gap: 10,
    },
    searchResultsContainer: {
        position: 'absolute',
        top: 60,
        left: 0,
        right: 0,
        backgroundColor: Colours.white,
        borderRadius: 10,
        maxHeight: 250,
        zIndex: 9999,

        shadowColor: Colours.Black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
})