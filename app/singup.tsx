import { Image } from 'expo-image';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Signup() {
    const [email, setEmail] = useState('');
    const [fullname, setFullname] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = () => {
        if (!email || !fullname || !username || !password) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }

        console.log({
            email,
            fullname,
            username,
            password,
        });

        Alert.alert('Success', 'Signed up successfully!');
    };

    const handleClear = () => {
        setEmail('');
        setFullname('');
        setUsername('');
        setPassword('');
    };

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={styles.container}>
                <View style={{ height: 50 }} />

                <Image
                    source={require('../assets/images/signin.png')}
                    style={styles.image}
                />

                <TextInput
                    placeholder="Enter your Email"
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <TextInput
                    placeholder="Enter your Fullname"
                    style={styles.input}
                    value={fullname}
                    onChangeText={setFullname}
                />

                <TextInput
                    placeholder="Enter your Username"
                    style={styles.input}
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />

                <TextInput
                    placeholder="Enter your Password"
                    secureTextEntry
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                />

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.button} onPress={handleSignup}>
                        <Text style={styles.buttonText}>Sign Up</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={handleClear}>
                        <Text style={styles.buttonText}>Clear</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    image: {
        width: 150,
        height: 150,
        alignSelf: 'center',
        marginTop: 20,
        marginBottom: 20,
    },
    input: {
        height: 50,
        width: 250,
        borderWidth: 1,
        borderColor: '#0000ff',
        borderRadius: 10,
        paddingHorizontal: 10,
        marginTop: 15,
    },
    button: {
        marginTop: 25,
        backgroundColor: '#ffcc00',
        paddingHorizontal: 100,
        paddingVertical: 15,
        borderRadius: 10,
    },
    buttonText: {
        color: '#0000ff',
        fontWeight: 'bold',
    },

    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
});
