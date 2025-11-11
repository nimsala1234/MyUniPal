import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { RootStackParamList } from './index';

// Define prop types for navigation
type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

export default function HomeScreen({ navigation }: Props) {
  const semesters = Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`);
  const [semesterResults, setSemesterResults] = useState<Record<string, any>>({});

  // Load saved results
  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const stored = await AsyncStorage.getItem('semesterResults');
        if (stored) setSemesterResults(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    };
    loadSavedData();
  }, []);

  // Save when updated
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('semesterResults', JSON.stringify(semesterResults));
      } catch (error) {
        console.error('Error saving data:', error);
      }
    };
    saveData();
  }, [semesterResults]);

  const handleSemesterResult = (sem: string, result: any) => {
    setSemesterResults((prev) => ({ ...prev, [sem]: result }));
  };

  // Calculate CGPA
  const totalCredits = Object.values(semesterResults).reduce(
    (sum, s: any) => sum + (parseFloat(s.totalCredits) || 0),
    0
  );
  const totalGradePoints = Object.values(semesterResults).reduce(
    (sum, s: any) =>
      sum + (parseFloat(s.gpa) * (parseFloat(s.totalCredits) || 0) || 0),
    0
  );
  const cgpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';

  const clearAll = async () => {
    setSemesterResults({});
    await AsyncStorage.removeItem('semesterResults');
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSpace}></View>

      <View style={styles.infoSection}>
        <Text style={styles.gpaText}>Cumulative GPA : {cgpa}</Text>
        <Text style={styles.creditText}>Total Credits : {totalCredits}</Text>
      </View>

      <View style={styles.semesterGrid}>
        {semesters.map((sem, index) => (
          <TouchableOpacity
            key={index}
            style={styles.semesterBtn}
            onPress={() =>
              navigation.navigate('Semester', {
                semester: sem,
                onReturn: handleSemesterResult,
                existingData: semesterResults[sem] || null,
              })
            }
          >
            <Text style={styles.semesterBtnText}>{sem}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
        <Text style={styles.clearBtnText}>Clear All Results</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        From grades to guidance,{'\n'}shaping a brighter academic future.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f2fd',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingVertical: 30,
  },
  headerSpace: { 
    height: 60 
  },
  infoSection: { 
    alignItems: 'center' 
  },
  gpaText: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#0a1e45' 
  },
  creditText: { 
    fontSize: 14, 
    color: '#333', 
    marginTop: 5 
  },
  semesterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '80%',
  },
  semesterBtn: {
    backgroundColor: '#0a1e45',
    width: '48%',
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 6,
    alignItems: 'center',
  },
  semesterBtnText: { 
    color: '#fff', 
    fontWeight: '600' 
  },
  clearBtn: {
    backgroundColor: '#0a1e45',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  clearBtnText: { 
    color: '#fff', 
    fontWeight: '600' 
  },
  footerText: { 
    fontSize: 12, 
    textAlign: 'center', 
    color: '#444' 
  },
});
