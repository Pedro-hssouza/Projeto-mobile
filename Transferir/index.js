import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, Button } from 'react-native';
import styles from './styles';

export default function Transferir({ navigation }) {

  const { language } = useContext(LanguageContext);
  const { currentUser } = useContext(UserContext);
  const { userData } = useContext(UserContext);
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{i18n('transfer', language)}</Text>
      <Button
        title="Abrir Menu"
        onPress={() => navigation.toggleDrawer()} // Abre o Drawer
      />
    </View>
  );
}
