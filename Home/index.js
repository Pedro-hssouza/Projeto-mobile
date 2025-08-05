import React, { useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, Button, ScrollView, TouchableOpacity} from 'react-native';
import styles from './styles';

export default function Home({ navigation }) {
  const { language } = useContext(LanguageContext);
  const { currentUser } = useContext(UserContext);
  const { userData } = useContext(UserContext);

  // Encontrar o saldo do usuário atual no userData
  const user = userData.find((user) => user.nome === currentUser.nome);
  const saldoAtual = user?.saldo || 0; // Pega o saldo ou 0 caso não exista

  // Filtra os dados de userData para pegar apenas os cartões do usuário atual
  const userCards = userData
    .filter(user => user.nome === currentUser.nome) // Filtra pelo nome do usuário atual
    .map(user => user.cartoes) // Extrai os cartões
    .flat(); // Para garantir que você tenha uma lista plana de cartões



  return (
    <ScrollView style={styles.container}>
      
      {/* Saudação ao usuário */}
      <Text style={styles.welcomeText}>
        {i18n('welcome_user', language)}, {currentUser.nomeCompleto.split(' ')[0]}
      </Text>
      
      {/* Exibe o saldo do usuário */}
      <View style={styles.cardSaldo}>
        <Text style={styles.balanceText}>
          {i18n('current_balance', language)} 
        </Text >
        <Text style={styles.balanceText}>R$ {saldoAtual.toFixed(2)}</Text>
    </View>

      {/* Botões de navegação */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AddSaldo')}>
          <Text style={styles.buttonText}>{i18n('add_balance', language)}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AddCartao')}>
          <Text style={styles.buttonText}>{i18n('add_card', language)}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('VerCartoes')}>
          <Text style={styles.buttonText}>{i18n('view_cards_title', language)}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AvaliacaoUsuario')}>
          <Text style={styles.buttonText}>{i18n('rate_app', language)}</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Languages')}>
          <Text style={styles.buttonText}>{i18n('languages', language)}</Text>
      </TouchableOpacity>
      
    
    </ScrollView>

  );
}
