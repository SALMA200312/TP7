import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TodoDetailsScreen({ route }) {
    const { id, title } = route.params || {};

    if (!id || !title) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Aucune tâche sélectionnée</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.idText}>ID : {id}</Text>
            <Text style={styles.status}>Statut : En cours</Text>
            <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                    Cette tâche a été créée récemment.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: '#FFF',
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 10,
        textAlign: 'center',
    },
    idText: {
        fontSize: 20,
        color: '#666',
        marginBottom: 20,
    },
    status: {
        fontSize: 18,
        color: '#FF6B6B',
        marginBottom: 30,
    },
    infoBox: {
        backgroundColor: '#F5F5F5',
        padding: 20,
        borderRadius: 10,
        width: '100%',
    },
    infoText: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
    },
    errorText: {
        fontSize: 20,
        color: 'red',
    },
});