import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, TextInput, Button, Alert, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import styles from './styles';

export default function AddCartao({ navigation }) {
  const { language } = useContext(LanguageContext);
  const { currentUser } = useContext(UserContext);
  const { userData, setUserData } = useContext(UserContext);

  const [cardType, setCardType] = useState(''); // Tipo de cartão
  const [cardId, setCardId] = useState(''); // ID do cartão
  
  const addCard = () => {

    // Verifica se o ID do cartão já existe globalmente
  const cardIdExists = userData.some((user) =>
    user.cartoes?.some((cartao) => cartao.id === cardId)
  );

  if (cardIdExists) {
    alert('Erro: Este ID de cartão já está cadastrado para outro usuário.');
    return; // Interrompe o fluxo
  }

    let cardAdded = false; // Controla se o cartão foi adicionado

    if (cardType === '' ) {
      alert('Erro, você precisa selecionar um tipo de cartão.');
      return;
    }

    if (!cardId.trim()) {
      alert('Erro, o ID do cartão não pode estar vazio.');
      return;
    }

    const updatedUserData = userData.map((user) => {
      if (user.nome === currentUser.nome) {
        const updatedCards = user.cartoes || []; // Mantém os cartões existentes

        // Verificar se o tipo de cartão já existe
      const cardExists = updatedCards.some((cartao) => cartao.tipo === cardType);

      if (cardExists) {
        alert('Erro, você já possui um cartão desse tipo.');
        return user; // Retorna o usuário sem modificar
      }

      cardAdded = true; // Marca que o cartão foi adicionado

      // Adiciona o novo cartão
        return {
          ...user,
          cartoes: [...updatedCards, { id: cardId, tipo: cardType }], // Adiciona o novo cartão
        };
      } // FIM DO IF (user.nome === currentUser.nome)
      return user;
    });

    setUserData(updatedUserData);


    if (cardAdded) {
    setCardId(''); // Limpa o campo de ID após a adição
    setCardType(''); // Reseta o Picker
    alert('Sucesso, cartão adicionado com sucesso!');
  }
  };


  return (
    <View style={styles.container}>
      
      <Text style={styles.label}>{i18n('card_type', language)}</Text>
      <Picker
        selectedValue={cardType}
        onValueChange={(itemValue) => setCardType(itemValue)}
        style={styles.picker}
      >
        <Picker.Item
          label={i18n('select_card_type', language)}
          value=""
        />
        <Picker.Item
          label={i18n('card_bilhete_unico', language)}
          value="BILHETE ÚNICO"
        />
        <Picker.Item
          label={i18n('card_estudante', language)}
          value="ESTUDANTE"
        />
      </Picker>

      <Text style={styles.label}>{i18n('card_id', language)}</Text>
      <TextInput
        value={cardId}
        onChangeText={(text) => setCardId(text)}
        style={styles.input}
        placeholder={i18n('card_id_placeholder', language)}
      />

      <TouchableOpacity style={styles.addButton} onPress={addCard}>
        <Text style={styles.addButtonText}>{i18n('add_card', language)}</Text>
      </TouchableOpacity>
    </View>
  );
}
