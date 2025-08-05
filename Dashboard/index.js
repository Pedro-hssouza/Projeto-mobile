import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, Button, ScrollView, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function Dashboard({ navigation }) {
  const { language } = useContext(LanguageContext);
  const { currentUser } = useContext(UserContext);
  const { userData } = useContext(UserContext);

  // Filtra os cidadãos, excluindo o usuário admin
  const estudantes = userData.filter(
    (user) => user.nome !== currentUser.nome && user.cartoes?.some((cartao) => cartao.tipo === 'ESTUDANTE')
  );
  const comuns = userData.filter(
    (user) => user.nome !== currentUser.nome && user.cartoes && user.cartoes.some((cartao) => cartao.tipo === 'BILHETE ÚNICO')
  );
  const semCartao = userData.filter(
    (user) => user.nome !== currentUser.nome && (!user.cartoes || user.cartoes.length === 0)
  );

  


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <Text style={styles.title}>{i18n('users', language)}</Text>
      </View>
      {/* Card Cidadãos Estudantes */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{i18n('citizens_students', language)}</Text>
        <Text style={styles.cardCount}>{estudantes.length}</Text>
      </View>

      {/* Card Cidadãos Comuns */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{i18n('citizens_common', language)}</Text>
        <Text style={styles.cardCount}>{comuns.length}</Text>
      </View>

      {/* Card Cidadãos sem Cartões */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{i18n('citizens_no_cards', language)}</Text>
        <Text style={styles.cardCount}>{semCartao.length}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AvaliacaoAdm')}>
        <Text style={styles.buttonText}>{i18n('view_reviews', language)}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
