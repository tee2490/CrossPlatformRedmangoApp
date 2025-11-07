import { StatusBar } from 'expo-status-bar';
import { Navigators } from './src/navigates';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={{flex:1}}>
      <Navigators/>
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

