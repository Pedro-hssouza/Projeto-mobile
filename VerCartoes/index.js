import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View,Button, TextInput,TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import styles from './styles';

export default function VerCartoes({ navigation }) {
  const { language } = useContext(LanguageContext);
  const { currentUser } = useContext(UserContext);
  const { userData, setUserData } = useContext(UserContext);

  const [feedback, setFeedback] = useState(''); // Estado local para armazenar o texto digitado
  const [rating, setRating] = useState(''); // Nota do feedback
  const saveFeedback = () => {
    // Atualizar o feedback do usuário atual no contexto
    const updatedUserData = userData.map((user) => {
      if (user.nome === currentUser.nome) {
        return { ...user, feedback, rating }; // Adiciona ou atualiza o feedback e a nota no usuário 
      }
      return user;
    });

    setUserData(updatedUserData); // Atualiza o contexto com os dados do usuário
    alert('Seu feedback foi salvo com sucesso!');
    setFeedback(''); // Limpa o campo de texto após salvar
    setRating(''); // Limpa o campo de nota após salvar
  };


  return (
    <View style={styles.container}>
    {/* Exibe a lista de cartões */}
      {userData
  .filter((user) => user.nome === currentUser.nome) // Filtra pelo usuário atual
  .map((user, userIndex) => (
    <View key={userIndex} style={styles.cardsContainer}>
      {user.cartoes && user.cartoes.length > 0 ? (
        <View style={styles.cardGroup}>
          {user.cartoes.map((cartao, cardIndex) => (
            <View key={cardIndex} style={styles.cardItem}>
              <Text style={styles.cardTitle}>{cartao.tipo}</Text>
              <Text style={styles.cardText}>#{cartao.id}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.noCardText}>{i18n('no_cards', language)}</Text>
      )}
    </View>
  ))}
    
  </View>
  );
}
