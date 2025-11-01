import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ConfirmationScreen() {
  // Grabbing the user data that was passed from the registration screen
  // This is how we share data between screens in Expo Router
  const { firstName, lastName, email } = useLocalSearchParams<{
    firstName: string;
    lastName: string;
    email: string;
  }>();
  
  const router = useRouter();

  // Send them back to the home page when they're done
  const handleGoHome = () => {
    router.push('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Show the user their registration was successful with their info */}
        <Text style={styles.confirmationMessage}>
          Thank you, {firstName} {lastName}, for registering with us! We have sent you an email at {email}.
        </Text>
        
        {/* Simple continue button to get back to the main screen */}
        <Pressable 
          style={styles.continueButton}
          onPress={handleGoHome}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Basic container setup
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  // Confirmation message styling - make it easy to read and centered
  confirmationMessage: {
    fontSize: 18,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 40,
  },
  // Continue button - same blue as our registration button for consistancy
  continueButton: {
    backgroundColor: '#2563EB',
    borderRadius: 6,
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});