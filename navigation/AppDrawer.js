import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import AppStack from "./AppStack";
import ProfileScreen from "../screens/ProfileScreen";

const Drawer = createDrawerNavigator();

export default function AppDrawer() {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerActiveTintColor: '#007AFF',
                drawerInactiveTintColor: '#666',
                drawerStyle: {
                    backgroundColor: '#F8F8F8',
                },
            }}
        >
            <Drawer.Screen 
                name="Tâches" 
                component={AppStack}
                options={{
                    drawerLabel: "Mes Tâches",
                    drawerIcon: ({ color, size }) => (
                        <Text style={{ color, fontSize: size }}>✓</Text>
                    ),
                }}
            />
            <Drawer.Screen 
                name="Profil" 
                component={ProfileScreen}
                options={{
                    drawerLabel: "Mon Profil",
                    drawerIcon: ({ color, size }) => (
                        <Text style={{ color, fontSize: size }}>👤</Text>
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}