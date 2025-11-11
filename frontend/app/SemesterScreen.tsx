import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RootStackParamList } from './index';

// ---- Type Definitions ----
type SemesterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Semester'>;

type Props = {
  navigation: SemesterScreenNavigationProp;
};

const gradePoints: Record<string, number> = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0,
  'E': 0.0, 'F': 0.0,
};

export default function SemesterScreen({ navigation }: Props) {
  const route = useRoute();
  const { semester, existingData, onReturn} = route.params as RootStackParamList['Semester'];

  const [subjects, setSubjects] = useState(
    existingData?.subjects || Array.from({ length: 10 }, () => ({ name: '', grade: '', credits: '' }))
  );
  const [gpa, setGpa] = useState(existingData?.gpa || '0.00');
  const [totalCredits, setTotalCredits] = useState(existingData?.totalCredits || 0);
  const [insights, setInsights] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const gradeOptions = [''].concat(Object.keys(gradePoints));

  // ---- Save to AsyncStorage automatically ----
  useEffect(() => {
    const saveData = async () => {
      try {
        const stored = await AsyncStorage.getItem('semesterResults');
        const allResults = stored ? JSON.parse(stored) : {};
        allResults[semester] = { gpa, totalCredits, subjects };
        await AsyncStorage.setItem('semesterResults', JSON.stringify(allResults));
      } catch (error) {
        console.error('Error saving semester data:', error);
      }
    };
    saveData();
  }, [gpa, totalCredits, subjects]);

  const handleInputChange = (index: number, field: string, value: string) => {
    const updated = [...subjects];
    updated[index] = { ...updated[index], [field]: value };
    setSubjects(updated);
  };

  const openGradeModal = (index: number) => {
    setModalIndex(index);
    setModalVisible(true);
  };

  const chooseGrade = (index: number | null, grade: string) => {
    if (index !== null) handleInputChange(index, 'grade', grade);
    setModalVisible(false);
    setModalIndex(null);
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let creditSum = 0;

    subjects.forEach(({ grade, credits }) => {
      const creditVal = parseFloat(credits);
      const gradeVal = gradePoints[grade] ?? 0;
      if (!Number.isNaN(creditVal) && creditVal > 0) {
        totalPoints += gradeVal * creditVal;
        creditSum += creditVal;
      }
    });

    if (creditSum === 0) {
      Alert.alert('Invalid input', 'Please enter at least one valid credit value.');
      return;
    }

    const calculatedGpa = (totalPoints / creditSum).toFixed(2);
    setGpa(calculatedGpa);
    setTotalCredits(creditSum);

    const lowGrades = subjects
      .map((s, i) => ({ ...s, idx: i + 1 }))
      .filter(s => {
        const gp = gradePoints[s.grade] ?? 0;
        return !Number.isNaN(parseFloat(s.credits)) && parseFloat(s.credits) > 0 && gp < 2.0;
      });

    let autoInsight = `SGPA: ${calculatedGpa}.`;
    if (lowGrades.length) {
      autoInsight += ` Consider reviewing subjects: ${lowGrades.map(s => s.name || `#${s.idx}`).join(', ')}.`;
    } else {
      autoInsight += ' Great performance overall!';
    }
    setInsights(autoInsight);

    if (typeof onReturn === 'function') {
      onReturn(semester, { gpa: calculatedGpa, totalCredits: creditSum, subjects });
    }
  };

  const resetFields = () => {
    setSubjects(Array.from({ length: 10 }, () => ({ name: '', grade: '', credits: '' })));
    setGpa('0.00');
    setTotalCredits(0);
    setInsights('');
    if (typeof onReturn === 'function') {
      onReturn(semester, { gpa: '0.00', totalCredits: 0 });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{semester}</Text>
      </View>

      <Text style={styles.gpaText}>GPA : {gpa}</Text>
      <Text style={styles.creditText}>Total Credits : {totalCredits}</Text>

      <ScrollView style={styles.scrollArea} contentContainerStyle={{ paddingBottom: 140 }}>
        {subjects.map((subject, index) => (
          <View key={index} style={styles.subjectRow}>
            <TextInput
              placeholder="Subject"
              style={[styles.input, { flex: 1.5 }]}
              value={subject.name}
              onChangeText={(text) => handleInputChange(index, 'name', text)}
            />

            <TouchableOpacity
              style={[styles.input, styles.gradeBox]}
              onPress={() => openGradeModal(index)}
              activeOpacity={0.7}
            >
              <Text style={[styles.gradeText, subject.grade ? null : styles.placeholderText]}>
                {subject.grade || 'Grade'}
              </Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Credits"
              style={[styles.input, styles.creditBox]}
              keyboardType="numeric"
              value={subject.credits}
              onChangeText={(text) => handleInputChange(index, 'credits', text)}
            />
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomBtns}>
        <TouchableOpacity style={styles.calcBtn} onPress={calculateGPA}>
          <Text style={styles.btnText}>Calculate</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.resetBtn} onPress={resetFields}>
          <Text style={styles.btnText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.insightsWrap}>
        <Text style={styles.insightsLabel}>Data Insights</Text>
        <View style={styles.insightsBox}>
          <Text style={styles.insightsText}>
            {insights || 'Waiting for analysis...'}
          </Text>
        </View>
      </View>

      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      {/* Modal for Grade Selection */}
      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Select Grade</Text>
                <FlatList
                  data={gradeOptions}
                  keyExtractor={(item, idx) => `${item}-${idx}`}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.gradeItem}
                      onPress={() => chooseGrade(modalIndex, item)}
                    >
                      <Text style={[styles.gradeItemText, item === '' ? styles.placeholderText : null]}>
                        {item === '' ? 'Select Grade' : item}
                      </Text>
                    </TouchableOpacity>
                  )}
                  ItemSeparatorComponent={() => <View style={styles.sep} />}
                />
                <TouchableOpacity
                  style={styles.modalClose}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.modalCloseText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e8f2fd' },
  header: {
    backgroundColor: '#0a1e45',
    paddingVertical: 15,
    alignItems: 'center',
  },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  gpaText: { fontSize: 16, fontWeight: '600', marginTop: 10, textAlign: 'center' },
  creditText: { fontSize: 14, textAlign: 'center', marginBottom: 6 },
  scrollArea: { flex: 1, paddingHorizontal: 15 },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginVertical: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
    backgroundColor: '#fff',
    height: 45,
    marginHorizontal: 5,
  },
  gradeBox: { flex: 0.8, justifyContent: 'center', alignItems: 'center' },
  gradeText: { fontSize: 16 },
  creditBox: { width: 60, textAlign: 'center' },
  placeholderText: { color: '#999' },
  bottomBtns: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginTop: 12,
  },
  calcBtn: {
    backgroundColor: '#0a1e45',
    paddingVertical: 10,
    borderRadius: 8,
    width: 120,
    alignItems: 'center',
  },
  resetBtn: {
    backgroundColor: '#0a1e45',
    paddingVertical: 10,
    borderRadius: 8,
    width: 120,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '600' },
  insightsWrap: { marginHorizontal: 20, marginTop: 12 },
  insightsLabel: { color: '#444', marginBottom: 6, fontWeight: '600' },
  insightsBox: {
    minHeight: 70,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#fff',
    padding: 10,
    justifyContent: 'center',
  },
  insightsText: { color: '#333' },
  backBtn: { marginVertical: 15, alignSelf: 'center' },
  backText: { color: '#0a1e45', fontWeight: '600' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(10, 30, 69, 0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    maxHeight: '70%',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  gradeItem: { paddingVertical: 12, paddingHorizontal: 8 },
  gradeItemText: { fontSize: 16 },
  sep: { height: 1, backgroundColor: '#ececec' },
  modalClose: { paddingVertical: 12, marginTop: 8, alignItems: 'center' },
  modalCloseText: { color: '#0a1e45', fontWeight: '600' },
});
