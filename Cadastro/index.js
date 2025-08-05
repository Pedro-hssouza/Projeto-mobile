import React, { useState, useContext } from 'react';
import { UserContext } from '../UserContext';
import { LanguageContext } from '../Languages';
import { i18n } from '../Languages';
import { Text, View, Button, TextInput, TouchableOpacity } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import styles from './styles';



export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  

  const { userData, setUserData } = useContext(UserContext);

  const handleSaveUser = () => {

    // Validação para campos obrigatórios
    if (!nome || !senha || !cpf || !email || !nomeCompleto) {
      alert('Erro. Por favor, preencha todos os campos!');
      return;
    }

    // Verifica se o nome de usuário é 'admin'
    if (nome.toLowerCase() === 'admin') {
      alert('O nome "admin" já existe e não pode ser cadastrado!');
      return;
    }

    // Verifica se o usuário já está cadastrado
    const userExists = userData.some(user => user.nome.toLowerCase() === nome.toLowerCase());
    if (userExists) {
      alert('Usuário já cadastrado!');
      return;
    }
    
    
    const newUser = { nome, nomeCompleto, cpf, email, senha };
    setUserData([...userData, newUser]); // Adiciona o novo usuário ao state global
    setNomeCompleto('');
    setNome(''); // Limpa o campo de nome após salvar
    setCpf('');
    setEmail(''); // Limpa o campo de email após salvar
    setSenha('');
    alert('Usuário cadastrado com sucesso!');
    return;
  };
  
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nome completo"
        placeholderTextColor="#aaaaaa"
        value={nomeCompleto}
        onChangeText={setNomeCompleto}
      />

      <TextInput
        style={styles.input}
        placeholder="Nome de usuário"
        placeholderTextColor="#aaaaaa"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="CPF"
        placeholderTextColor="#aaaaaa"
        value={cpf}
        onChangeText={(text) => setCpf(text.replace(/[^0-9]/g, ''))} // Permite apenas números
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#aaaaaa"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#aaaaaa"
        value={senha}
        secureTextEntry
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.button} onPress={handleSaveUser}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}
