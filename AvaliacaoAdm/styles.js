import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff', // Cor de fundo suave
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555555',
    marginBottom: 10,
  },
  picker: {
    width: '100%',
    height: 50,
    marginVertical: 5,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
    padding: 10,
    color: '#555555',
  },
  userContainer: {
    backgroundColor: '#0762a9',
    borderRadius: 8,
    marginBottom: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3, // Para Android
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff', // Cor do nome do usuário (azul)
    marginBottom: 5,
  },
  userFeedback: {
    fontSize: 16,
    color: '#fff', //azul
    marginBottom: 10,
    fontStyle: 'italic', // Estilo itálico para feedback
  },
  userRating: {
    fontSize: 12,
    color: '#fff', // Cor vermelha para a nota
    fontWeight: 'bold',
  },
  noFeedbackText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 20,
  },
});
