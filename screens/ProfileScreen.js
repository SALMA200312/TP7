import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";
import AppBar from "../components/AppBar";

export default function ProfileScreen() {
    const { user, logout } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            <AppBar title="Mon Profil" />
            <View style={styles.content}>
                <Text style={styles.welcome}>👋 Bonjour,</Text>
                <Text style={styles.username}>{user?.username || "Utilisateur"}</Text>
                
                <View style={styles.infoCard}>
                    <Text style={styles.infoTitle}>Informations</Text>
                    <Text style={styles.info}>📧 Email : {user?.username}@example.com</Text>
                    <Text style={styles.info}>📅 Membre depuis : Décembre 2024</Text>
                    <Text style={styles.info}>✅ Tâches complétées : 12</Text>
                </View>

                <Button 
                    title="Se déconnecter" 
                    onPress={logout}
                    color="#FF3B30"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    content: {
        flex: 1,
        padding: 30,
        alignItems: 'center',
    },
    welcome: {
        fontSize: 24,
        color: '#666',
        marginBottom: 5,
    },
    username: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 40,
    },
    infoCard: {
        backgroundColor: '#F8F8F8',
        padding: 20,
        borderRadius: 12,
        width: '100%',
        marginBottom: 40,
        borderWidth: 1,
        borderColor: '#EEE',
    },
    infoTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    info: {
        fontSize: 16,
        color: '#555',
        marginBottom: 10,
    },
});