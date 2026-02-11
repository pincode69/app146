import { useColorScheme } from '@/hooks/useColorScheme';
import { useFonts } from 'expo-font';
import 'react-native-reanimated';
import AppNavigator from './AppNavigator';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    SuseBold: require('../assets/fonts/SUSE-Bold.ttf'),
    SuseMedium: require('../assets/fonts/SUSE-Medium.ttf'),
    SuseRegular: require('../assets/fonts/SUSE-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <AppNavigator/>
    // <ANDROID_PINUP_MANAGER/>
  );
}
