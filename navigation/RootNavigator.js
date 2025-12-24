import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import AppDrawer from './AppDrawer';
import LoginScreen from '../screens/LoginScreen';

export default function RootNavigator() {
  const { user } = useContext(AuthContext);

  return user ? <AppDrawer /> : <LoginScreen />;
}