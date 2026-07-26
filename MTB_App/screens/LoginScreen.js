// Example of Splash, Login and Sign Up in React Native
// https://aboutreact.com/react-native-login-and-signup/

// Import React and Component
import React, {useState, createRef} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  Image,
  Keyboard,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';

import Loader from './components/Loader';
import { login } from '../services/auth';
import { API_URL } from '../services/config';

const LoginScreen = ({navigation}) => {
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errortext, setErrortext] = useState('');

  const passwordInputRef = createRef();

  const handleSubmitPress = async () => {
    setErrortext('');
    if (!userEmail) {
      setErrortext('Please fill Email');
      return;
    }
    if (!userPassword) {
      setErrortext('Please fill Password');
      return;
    }
    setLoading(true);
    try {
      await login(userEmail, userPassword);
      setLoading(false);
      navigation.replace('DrawerNavigationRoutes');
    } catch (error) {
      setLoading(false);
      let msg;
      if (error.response) {
        // Server responded (e.g. 401) — trust its message.
        msg =
          (error.response.data && error.response.data.message) ||
          'Login failed. Please check your credentials.';
      } else if (error.request) {
        // Request sent but no response — the backend is unreachable.
        msg = `Cannot reach the server at ${API_URL}. Make sure the backend is running and your phone is on the same Wi-Fi.`;
      } else {
        msg = error.message || 'Login failed.';
      }
      setErrortext(msg);
    }
  };

  return (
    <View style={styles.mainBody}>
      <Loader loading={loading} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
          justifyContent: 'center',
          alignContent: 'center',
        }}>
        <View>
          <KeyboardAvoidingView enabled>
            <View style={{alignItems: 'center'}}>
              <Image
                source={require('../images/aboutreact.png')}
                style={{
                  width: '50%',
                  height: 150,
                  resizeMode: 'contain',
                  margin: 30,
                }}
              />
            </View>
            <View style={styles.SectionStyle}>
              <TextInput
                style={styles.inputStyle}
                onChangeText={(UserEmail) =>
                  setUserEmail(UserEmail)
                }
                placeholder="Enter Email" //dummy@abc.com
                placeholderTextColor="#8b9cb5"
                autoCapitalize="none"
                keyboardType="email-address"
                returnKeyType="next"
                onSubmitEditing={() =>
                  passwordInputRef.current &&
                  passwordInputRef.current.focus()
                }
                underlineColorAndroid="#f000"
                blurOnSubmit={false}
              />
            </View>
            <View style={styles.SectionStyle}>
              <TextInput
                style={styles.inputStyle}
                onChangeText={(UserPassword) =>
                  setUserPassword(UserPassword)
                }
                placeholder="Enter Password" //12345
                placeholderTextColor="#8b9cb5"
                keyboardType="default"
                ref={passwordInputRef}
                onSubmitEditing={Keyboard.dismiss}
                blurOnSubmit={false}
                secureTextEntry={true}
                underlineColorAndroid="#f000"
                returnKeyType="next"
              />
            </View>
            {errortext != '' ? (
              <Text style={styles.errorTextStyle}>
                {errortext}
              </Text>
            ) : null}
            <TouchableOpacity
              style={styles.buttonStyle}
              activeOpacity={0.5}
              onPress={handleSubmitPress}>
              <Text style={styles.buttonTextStyle}>LOGIN</Text>
            </TouchableOpacity>
            <Text
              style={styles.registerTextStyle}
              onPress={() => navigation.navigate('RegisterScreen')}>
              New Here ? Register
            </Text>
          </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </View>
  );
};
export default LoginScreen;

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#9eddee',
    alignContent: 'center',
  },
  SectionStyle: {
    flexDirection: 'row',
    height: 55,
    marginTop: 20,
    marginLeft: 35,
    marginRight: 35,
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 30
  },
  buttonStyle: {
    backgroundColor: '#efc186',
    borderWidth: 0,
    color: '#FFFFFF',
    borderColor: '#ffb74d',
    height: 55,
    alignItems: 'center',
    borderRadius: 30,
    marginLeft: 120,
    marginRight: 120,
    marginTop: 40,
    marginBottom: 50,
  },
  buttonTextStyle: {
    color: '#FFFFFF',
    paddingVertical: 15,
    fontSize: 16,
    fontFamily: 'Roboto',
  },
  inputStyle: {
    flex: 1,
    color: '#333',
    paddingLeft: 15,
    paddingRight: 15,
    borderWidth: 1,
    borderRadius: 30,
    borderColor: '#dadae8',
  },
  registerTextStyle: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
    alignSelf: 'center',
    padding: 10,
    fontFamily: 'Roboto',
  },
  errorTextStyle: {
    color: 'red',
    textAlign: 'center',
    fontSize: 14,
  },
});    