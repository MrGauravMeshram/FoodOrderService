import { View, Text } from 'react-native'
import React from 'react'
import StackNavigation from './src/Navigations/StackNavigation'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Provider } from 'react-redux'
import { store } from './src/State/Store'
import NoInternetScreen from './src/Screens/NoInternetScreen/NoInternetScreen'
import Toast from 'react-native-toast-message';
import useInternet from './src/utility/NoInternet';
import {toastConfig} from './src/Component/CustomToast/CustomToast';
const App = () => {
  const isConnected = useInternet();
  return (
    isConnected ? <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StackNavigation />
        <Toast position="bottom" config={toastConfig} swipeable={false} />
      </GestureHandlerRootView>
    </Provider> : <NoInternetScreen />
  )

}

export default App