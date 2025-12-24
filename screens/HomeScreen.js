import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>🏠 Écran d'accueil</Text>
            <Button
                title="Aller aux détails"
                onPress={() => navigation.navigate('Details', { id: 42 })}
                color="#007AFF"
            />
            <Text style={styles.subtitle}>Bienvenue dans l'application !</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginTop: 20,
    },
});