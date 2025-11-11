import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import HomeScreen from './HomeScreen';
import SemesterScreen from './SemesterScreen';

export type RootStackParamList = {
  Home: undefined;
  Semester: {
    semester: string;
    onReturn: (sem: string, result: any) => void;
    existingData?: any;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Semester" component={SemesterScreen} />
      </Stack.Navigator>
  );
}
