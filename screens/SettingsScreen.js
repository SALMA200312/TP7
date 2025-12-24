import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { useState } from 'react';

export default function SettingsScreen() {
    const [isEnabled, setIsEnabled] = useState(false);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>⚙️ Paramètres</Text>
            
            <View style={styles.option}>
                <Text style={styles.optionText}>Notifications</Text>
                <Switch
                    value={isEnabled}
                    onValueChange={setIsEnabled}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={isEnabled ? '#007AFF' : '#f4f3f4'}
                />
            </View>

            <Text style={styles.sectionTitle}>Préférences</Text>
            <Text style={styles.info}>• Mode sombre</Text>
            <Text style={styles.info}>• Langue : Français</Text>
            <Text style={styles.info}>• Version : 1.0.0</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        padding: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 30,
    },
    option: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginBottom: 20,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    optionText: {
        fontSize: 18,
        color: '#444',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#007AFF',
        marginTop: 30,
        marginBottom: 15,
    },
    info: {
        fontSize: 16,
        color: '#666',
        marginBottom: 10,
        marginLeft: 10,
    },
});