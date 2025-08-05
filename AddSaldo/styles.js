import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Fundo branco
    paddingHorizontal: 20,
    justifyContent: 'center', // Centraliza verticalmente
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0762a9', // Azul escuro
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#f2f2f2', // Fundo cinza claro
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#333', // Texto preto
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  addButton: {
    backgroundColor: '#ec1454', // Rosa
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff', // Texto branco
    fontSize: 18,
    fontWeight: 'bold',
  },
});
