import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View,Button, TextInput,TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import styles from './styles';

export default function AvaliacaoUsuario({ navigation }) {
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
    <Text style={styles.text}>{i18n('leave_feedback', language)}</Text>
    <TextInput
      style={styles.textInput}
      value={feedback}
      onChangeText={setFeedback}
      placeholder={i18n('placeholder_feedback', language)}
      multiline
    />
    

    <Text style={styles.text}>{i18n('rate_feedback', language)}</Text>
    <Picker
      selectedValue={rating}
      onValueChange={(itemValue) => setRating(itemValue)}
      style={styles.picker}
    >
      <Picker.Item label={i18n('select_rating_placeholder', language)} value="" />
      <Picker.Item label="1" value="1" />
      <Picker.Item label="2" value="2" />
      <Picker.Item label="3" value="3" />
      <Picker.Item label="4" value="4" />
      <Picker.Item label="5" value="5" />
    </Picker>

    <TouchableOpacity style={styles.button} onPress={saveFeedback}>
      <Text style={styles.buttonText}>{i18n('save_feedback', language)}</Text>
    </TouchableOpacity>
    
  </View>
  );
}
