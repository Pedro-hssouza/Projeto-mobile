import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, Button, ScrollView, Picker, FlatList } from 'react-native';
import styles from './styles';

export default function AvaliacaoAdm({ navigation }) {
  const { language } = useContext(LanguageContext);
  const { currentUser } = useContext(UserContext);
  const { userData } = useContext(UserContext);

  // Filtra apenas os usuários que têm uma avaliação cadastrada
  //const usersWithFeedback = userData.filter(user => user.feedback)

  // Estado para armazenar a nota selecionada
  const [selectedRating, setSelectedRating] = useState(''); 

  // Filtra os usuários que têm feedback ou nota correspondente ao filtro
  const filteredUsers = selectedRating
  ? userData.filter(user => (user.feedback || user.rating) && Number(user.rating) === Number(selectedRating))
  : userData.filter(user => user.feedback || user.rating);


  return (
    <View style={styles.container}>
      
      <Text style={styles.text}>{i18n('select_rating', language)}</Text>

      <Picker
        selectedValue={selectedRating}
        style={styles.picker}
        onValueChange={(itemValue) => setSelectedRating(itemValue)} // Atualiza o filtro de nota
      >
        <Picker.Item label={i18n('all_ratings', language)} value="" />
        <Picker.Item label="5" value="5" />
        <Picker.Item label="4" value="4" />
        <Picker.Item label="3" value="3" />
        <Picker.Item label="2" value="2" />
        <Picker.Item label="1" value="1" />
      </Picker>

      {filteredUsers.length > 0 ? (
        <FlatList
          data={filteredUsers}
          renderItem={({ item }) => (
            <View style={styles.userContainer}>
              <Text style={styles.userName}>{item.nome}</Text>
              <Text style={styles.userFeedback}>
                {item.feedback}
              </Text>
              {item.rating && (
                <Text style={styles.userRating}>
                  {i18n('rating_label', language)} {item.rating}/5
                </Text>
              )}
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
        />
      ) : (
        <Text style={styles.noFeedbackText}>
          {i18n('no_feedback', language)}
        </Text>
      )}
    </View>
  );
}
