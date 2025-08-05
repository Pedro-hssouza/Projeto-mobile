import React, {useState, useContext, useEffect } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, Button, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';

export default function Login({ setUserType, navigation }) {

  const [userEmail, setUserEmail] = useState('');
  const { setCurrentUser } = useContext(UserContext);
  const { userData } = useContext(UserContext);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(null); // estado para armazenar erro de login

  // useEffect para exibir o alerta quando houver um erro
  useEffect(() => {
    if (loginError) {
      alert(loginError); // Exibe o alerta com a mensagem de erro
      setLoginError(null); // Limpa o erro após exibir o alerta
      setPassword('');
    }
  }, [loginError]); // O efeito é executado sempre que 'loginError mudar'


  const handleLogin = () => {

    const user = userData.find((user) => user.email === userEmail);
    
    if (user) {
    if (user.senha === password) {
      // Se a senha estiver correta, faz o login
      setCurrentUser(user); // Salva o usuário atual
      setUserType(user.nome); // Determina o tipo de usuário (admin ou user)
    } else {
      setLoginError('Senha incorreta!'); // Atualiza o estado de erro
    }
  } else {
    setLoginError('Usuário não encontrado!'); // Atualiza o estado de erro
  }

  };

  

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Bem-vindo</Text>
        <Text style={styles.subtitle}>Faça login para continuar</Text>
        
        {/* Input para o nome de usuário */}
        <TextInput 
          style={styles.input} 
          placeholder="Digite seu email" 
          placeholderTextColor="#aaaaaa" 
          value={userEmail} 
          onChangeText={setUserEmail} 
        />
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#aaaaaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={() => navigation.navigate('Cadastro')}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>Cadastrar-se</Text>
        </TouchableOpacity>
        
        <Text style={styles.infoText}>Administrador? Usar login de administrador.</Text>
      </View>
    </View>
  );
}
