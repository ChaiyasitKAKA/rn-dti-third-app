import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';



export default function Signin() {
    return (
        <ScrollView
            style={{ flex: 1 }}
        >
            <View style={styles.container}>
                <Image
                    source={require('../assets/images/signin.png')}
                    style={styles.image}
                />

                <Text style={styles.title}>Signin</Text>

                <TextInput
                    placeholder="username"
                    style={styles.input}
                />

                <TextInput
                    placeholder="password"
                    secureTextEntry
                    style={styles.input}
                />

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Sign in</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Link href="/singup" style={{ color: '#0000ff', marginTop: 20 }}>
                        Do not have account, Signup
                    </Link>
                </TouchableOpacity>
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
        marginTop: 100,
        marginBottom: 50,
    },
    title: {
        fontSize: 25,
        marginBottom: 20,
    },
    input: {
        height: 50,
        borderWidth: 1,
        width: 200,
        marginTop: 20,
        borderRadius: 10,
        padding: 10,
    },
    button: {
        backgroundColor: '#ffcc00',
        paddingHorizontal: 120,
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 10,
    },
    buttonText: {
        color: '#0000ff',
        fontWeight: 'bold',
    },
})
