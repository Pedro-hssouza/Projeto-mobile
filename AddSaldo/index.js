import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, TextInput, Button, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function AddSaldo({navigation}) {
  const { language } = useContext(LanguageContext);
  const { currentUser } = useContext(UserContext);
  const { userData, setUserData } = useContext(UserContext);
  const [amount, setAmount] = useState(0); // Valor de saldo a ser adicionado
  
  const addSaldo = () => {
    
    if (currentUser) {
      // Encontrar o índice do usuário atual
      const updatedUserData = userData.map((user) => {
        if (user.nome === currentUser.nome) {
          // Adicionar o campo 'saldo' ao usuário
          return { ...user, saldo: (user.saldo || 0) + amount }; // Se saldo existir, soma, caso contrário, começa com 0
        }
        return user;
      });

      // Atualizar o estado com os dados modificados
      setUserData(updatedUserData);

      // Mostrar mensagem ou feedback para o usuário
      alert(`Saldo de ${amount} adicionado com sucesso!`);
    }
  };
  
  return (
    <View style={styles.container}>
      {/* Título */}
      <Text style={styles.title}>{i18n('enter_amount', language)}</Text>

      {/* Input para o valor */}
      <TextInput
        style={styles.input}
        value={String(amount)}
        onChangeText={(text) => setAmount(text === "" ? 0 : parseFloat(text))}
        keyboardType="numeric"
        placeholder={i18n('amount_placeholder', language)}
        placeholderTextColor="#aaa"
      />

      {/* Botão para adicionar saldo */}
      <TouchableOpacity style={styles.addButton} onPress={addSaldo}>
        <Text style={styles.addButtonText}>{i18n('add_balance', language)}</Text>
      </TouchableOpacity>
      

    </View>
  );
}
