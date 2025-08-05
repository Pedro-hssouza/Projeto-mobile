import React, { useState, createContext, useContext } from 'react';
import { Text, View, FlatList, Button, TouchableOpacity } from 'react-native';
import styles from './styles';


// Criando o Contexto de Idioma
const LanguageContext = createContext();

// Dicionário de Traduções organizadas em um único objeto
const translations = {
  en: {
    pt_br: 'Portuguese',
    es: 'Spanish',
    en: 'English',
    open_menu: 'Open Menu',
    home: 'Home',
    languages: 'Languages',
    current_language: 'Current language:',
    idiom: 'English',
    card_type: "Card Type:",
    select_card_type: "Select...",
    card_bilhete_unico: "SINGLE TICKET",
    card_estudante: "STUDENT",
    card_id: "Card ID",
    card_id_placeholder: "Enter card ID...",
    add_card: "Add Card",
    enter_amount: "Enter the desired amount:",
    add_balance: "Add Balance",
    no_feedback: "No feedback registered yet.",
    leave_feedback: "Leave your feedback:",
    placeholder_feedback: "Enter your feedback here...",
    save_feedback: "Save Feedback",
    welcome_user: "Welcome",
    current_balance: "Current balance:",
    pay: "Pay",
    transfer: "Transfer",
    rate_app: "Rate App",
    user_cards_list: "Your Cards:",
    no_cards: "You have no cards saved.",
    //card_details: "Card {index}: {type} - ID: {id}",
    card_number: "Number Card",
    id: "Number",
    reviews: "Reviews",
    logout: "Logout",
    citizens_students: 'Students',
    citizens_common: 'Common',
    citizens_no_cards: 'No Cards',
    users: "Users",
    rate_feedback:"Leave your rating:",
    select_rating_placeholder: "Select a rating...",
    view_cards_title: "My Cards",
    select_rating: "Select a rating:",
    all_ratings: "All",
    rating_label:"Rating:",
    choose_language: "Choose a language:",
    view_reviews: "View Reviews",
    
  },
  pt_br: {
    pt_br: 'Português',
    es: 'Espanhol',
    en: 'Inglês',
    open_menu: 'Abrir Menu',
    home: 'Início',
    languages: 'Línguas',
    current_language: 'Idioma atual:',
    idiom: 'Português',
    card_type: "Tipo de cartão:",
    select_card_type: "Selecione...",
    card_bilhete_unico: "BILHETE ÚNICO",
    card_estudante: "ESTUDANTE",
    card_id: "ID do Cartão",
    card_id_placeholder: "Digite o ID do cartão...",
    add_card: "Adicionar Cartão",
    enter_amount: "Insira o valor desejado:",
    add_balance: "Adicionar Saldo",
    no_feedback: "Nenhuma avaliação cadastrada ainda.",
    leave_feedback: "Deixe sua avaliação:",
    placeholder_feedback: "Digite sua avaliação aqui...",
    save_feedback: "Salvar Avaliação",
    welcome_user: "Bem-vindo",
    current_balance: "Saldo atual:",
    pay: "Pagar",
    transfer: "Transferir",
    rate_app: "Avaliar App",
    user_cards_list: "Seus cartões:",
    no_cards: "Você não tem cartões salvos.",
    //card_details: "Cartão {index}: {type} - ID: {id}",
    card_number: "Número do Cartão",
    id: "Número",
    reviews: "Avaliações",
    logout: "Sair",
    citizens_students: 'Estudantes',
    citizens_common: 'Comuns',
    citizens_no_cards: 'Sem Cartões',
    users: "Usuários",
    rate_feedback:"Deixe sua nota:",
    select_rating_placeholder: "Selecione uma nota...",
    view_cards_title: "Meus Cartões",
    select_rating: "Selecione uma nota:",
    all_ratings: "Todas",
    rating_label:"Nota:",
    choose_language: "Escolha um idioma:",
    view_reviews: "Ver Avaliações",
    
  },
  es: {
    pt_br: 'Portugués',
    es: 'Español',
    en: 'Inglés',
    open_menu: 'Abrir Menú',
    home: 'Inicio',
    languages: 'Idiomas',
    current_language: 'Idioma actual:',
    idiom: 'Español',
    card_type: "Tipo de tarjeta:",
    select_card_type: "Seleccione...",
    card_bilhete_unico: "BILLETE ÚNICO",
    card_estudante: "ESTUDIANTE",
    card_id: "ID de la Tarjeta",
    card_id_placeholder: "Ingrese el ID de la tarjeta...",
    add_card: "Añadir Tarjeta",
    enter_amount: "Ingrese el monto deseado:",
    add_balance: "Añadir Saldo",
    no_feedback: "No hay evaluaciones registradas aún.",
    leave_feedback: "Deja tu evaluación:",
    placeholder_feedback: "Escribe tu evaluación aquí...",
    save_feedback: "Guardar Evaluación",
    welcome_user: "¡Bienvenido",
    current_balance: "Saldo actual:",
    pay: "Pagar",
    transfer: "Transferir",
    rate_app: "Calificar App",
    user_cards_list: "Tus Tarjetas:",
    no_cards: "No tienes tarjetas guardadas.",
    //card_details: "Tarjeta {index}: {type} - ID: {id}",
    card_number: "Número de Tarjeta",
    id: "Número",
    reviews: "Evaluaciones",
    logout: "Cerrar Sesión",
    citizens_students: 'Estudiantes',
    citizens_common: 'Comunes',
    citizens_no_cards: 'Sin Tarjetas',
    users: "Usuarios",
    rate_feedback:"Deja tu calificación:",
    select_rating_placeholder: "Selecciona una calificación...",
    view_cards_title: "mis Tarjetas",
    select_rating: "Selecciona una calificación:",
    all_ratings: "Todas",
    rating_label:"Calificación:",
    choose_language: " Elige un idioma:",
    view_reviews: "Ver Evaluaciones",

  },
};

// Função de tradução
export const i18n = (key, lang) => {
  return translations[lang]?.[key] || key; // Usa o dicionário centralizado
};


export default function Languages({ navigation }) {
  const { language, setLanguage } = useContext(LanguageContext);


  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{i18n('current_language', language)} </Text>
        <Text style={styles.subtitle}>{i18n('idiom', language)}</Text>
      </View>

      <Text style={styles.sectionTitle}>{i18n('choose_language', language)}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setLanguage('pt_br')}
        >
          <Text style={styles.buttonText}>{i18n('pt_br', language)}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setLanguage('en')}
        >
          <Text style={styles.buttonText}>{i18n('en', language)}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setLanguage('es')}
        >
          <Text style={styles.buttonText}>{i18n('es', language)}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}



// Envolvendo o App com o Provedor de Idioma
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('pt_br'); // Idioma padrão

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export { LanguageContext };
