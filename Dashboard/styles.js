import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
  padding: 20,
  alignItems: 'center',
  backgroundColor: '#fff', // Pode manter a cor de fundo aqui
},
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#555555',
  },
  card: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    marginVertical: 6,
    width: '80%',
    borderRadius: 8,
    shadowColor: '#0762a9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#555555',
  },
  cardCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0762a9',
  },

  button: {
    backgroundColor: '#ec1454', // Rosa
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#ffffff', // Texto branco
    fontSize: 18,
    fontWeight: 'bold',
  },
});
