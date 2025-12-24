import React, { useState, useEffect, useContext } from "react";
import { 
    View, 
    Text, 
    FlatList, 
    TouchableOpacity, 
    StyleSheet 
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppBar from "../components/AppBar";

export default function TodoListScreen() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation();

    useEffect(() => {
        console.log("Chargement des tâches...");
        
        setTimeout(() => {
            setTodos([
                { id: 1, title: "Faire les courses" },
                { id: 2, title: "Sortir le chien" },
                { id: 3, title: "Coder une app React Native" },
                { id: 4, title: "Réviser pour les exams" },
                { id: 5, title: "Faire du sport" },
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Chargement...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <AppBar title="Mes tâches" />
            <FlatList
                data={todos}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.todoItem}
                        onPress={() => 
                            navigation.navigate("Details", { 
                                id: item.id, 
                                title: item.title 
                            })
                        }
                    >
                        <Text style={styles.todoTitle}>• {item.title}</Text>
                        <Text style={styles.todoId}>ID: {item.id}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: {
        fontSize: 20,
        color: '#666',
    },
    list: {
        padding: 20,
    },
    todoItem: {
        backgroundColor: '#F0F8FF',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#007AFF',
    },
    todoTitle: {
        fontSize: 18,
        color: '#333',
        marginBottom: 5,
    },
    todoId: {
        fontSize: 14,
        color: '#666',
    },
});