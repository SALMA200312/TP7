import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>📄 Écran de détails</Text>
            {route.params && (
                <Text style={styles.idText}>ID reçu : {route.params.id}</Text>
            )}
            <Text style={styles.description}>
                Ceci est l'écran des détails avec un ID dynamique.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E8F4FD',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 20,
    },
    idText: {
        fontSize: 20,
        color: '#FF6B6B',
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
    },
});