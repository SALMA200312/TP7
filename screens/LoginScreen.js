import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {
    const [name, setName] = useState("");
    const { login } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Connexion</Text>
            <TextInput
                style={styles.input}
                placeholder="Votre nom"
                value={name}
                onChangeText={setName}
            />
            <Button 
                title="Se connecter" 
                onPress={() => login(name)} 
                disabled={!name.trim()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: '#F5F5F5',
    },
    title: { 
        fontSize: 28, 
        marginBottom: 30, 
        textAlign: "center",
        fontWeight: 'bold',
        color: '#007AFF',
    },
    input: {
        borderWidth: 1,
        borderColor: "#CCC",
        marginBottom: 25,
        padding: 15,
        borderRadius: 8,
        backgroundColor: '#FFF',
        fontSize: 16,
    },
});