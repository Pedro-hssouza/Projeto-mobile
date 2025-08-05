import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0762a9', 
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    width: '90%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0762a9',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ec1454',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: '#333333',
    backgroundColor: '#f9f9f9',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#ec1454',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ec1454',
  },
  secondaryButtonText: {
    color: '#ec1454',
  },
  infoText: {
    marginTop: 10,
  color: '#555555',
  fontSize: 12, // Reduzimos o tamanho da fonte
  textAlign: 'center', // Centraliza o texto
  width: '100%', // Limita a largura do texto para caber melhor
  lineHeight: 16, // Ajusta o espaçamento entre as linhas
  },

  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
    textAdm: {
    color: 'red',
  },

});
