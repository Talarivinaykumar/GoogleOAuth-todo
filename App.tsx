// import { Text, View } from 'react-native';
// import Front from './components/Front';

// const App = () => {
//   return (
//     <View style={{ flex: 1 }}>
//       <Front />
//     </View>
//   );
// };

// export default App;

// App.tsx

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Login from './components/Login';
import Signup from './components/Signup';
import Front from './components/Front';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '811883040613-621heiggefp9rmg49itf94dnhhuafbmr.apps.googleusercontent.com', // 🔥 Important
      offlineAccess: true,
      forceCodeForRefreshToken: true,
    });
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Signup"
          component={Signup}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Front"
          component={Front}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
