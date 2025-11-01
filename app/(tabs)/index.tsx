import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();

  // Quick helper to jump to the registration screen
  const goToRegistration = () => {
    router.push('/registration');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>

        {/* Simple intro section for our Lab 6 demo */}
        <View style={styles.welcomeSection}>
          <Text style={styles.title}>Lab 6: Registration Demo</Text>
          <Text style={styles.description}>
            Try our two-step registration process to see navigation and parameter passing in action.
          </Text>
        </View>

        {/* Main call-to-action button */}
        <Pressable 
          style={styles.registrationButton} 
          onPress={goToRegistration}
        >
          <Text style={styles.buttonText}>
            Start Registration
          </Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Container styles
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  // Welcome section - keeping it simple and centered
  welcomeSection: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
  },
  // Registration button - our primary action on this screen
  registrationButton: {
    backgroundColor: '#2563EB',
    borderRadius: 6,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignSelf: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
