import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  textContainer: {
    marginBottom: 20,
    flexDirection: 'row',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555', // Cor única para uniformidade
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '400',
    color: '#555', // Um cinza mais claro para contraste
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#555', // Mesmo tom de cinza escuro para manter consistência
  },
  buttonGroup: {
    width: '80%',
    justifyContent: 'space-between',
    gap: 10, // Espaço entre botões (React Native >= 0.71)
  },
  buttonContainer: {
    flexDirection: 'row', // Organiza os botões na horizontal
    flexWrap: 'wrap', // Permite que os botões "quebrem" e ocupem várias linhas
    justifyContent: 'space-between', // Espaça os botões de forma igual
    marginBottom: 10, // Adiciona espaçamento inferior entre as linhas de botões
  },
  button: {
    width: '30%', // Cada botão ocupará 45% da largura da tela, permitindo espaço entre eles
    height: 50, // Aumenta a altura do botão
    backgroundColor: '#ec1454', // Cor de fundo do botão
    borderRadius: 5, // Bordas arredondadas
    justifyContent: 'center', // Centraliza o texto dentro do botão
    alignItems: 'center', // Centraliza o texto dentro do botão
  },
  buttonText: {
    color: '#ffffff', // Cor do texto do botão
    fontSize: 14, // Tamanho da fonte
    fontWeight: 'bold', // Texto em negrito
  },
});
