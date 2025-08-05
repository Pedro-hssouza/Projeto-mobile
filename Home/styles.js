import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',  // Fundo claro
    padding: 15,
    justifyContent: 'flex-start',
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#555555',  // Azul mais escuro
    marginBottom: 15,
  },
  cardSaldo: {
    backgroundColor: '#ec1454',  // Cor de fundo do card
    padding: 15,                 // Espaçamento interno
    borderRadius: 10,            // Bordas arredondadas
    marginVertical: 10,          // Espaço vertical entre outros elementos
    justifyContent: 'center',    // Centraliza o conteúdo verticalmente
    marginBottom: 20,
  },
  balanceText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',  // Vermelho
    marginVertical: 5,
  },
  userContainer: {
    marginTop: 20,
    backgroundColor: '#ffffff',  // Fundo branco para o contêiner de cartões
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,  // Para Android
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  card: {
    backgroundColor: '#0762a9',
    padding: 10,
    borderRadius: 8,
    margin: 5,
    width: 120,
    alignItems: 'center',
  },
  cardCount: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 20,
  },
  languageButton: {
    width: '45%', // Cada botão ocupará 45% da largura da tela, permitindo espaço entre eles
    height: 50, // Aumenta a altura do botão
    backgroundColor: '#ec1454', // Cor de fundo do botão
    borderRadius: 5, // Bordas arredondadas
    justifyContent: 'center', // Centraliza o texto dentro do botão
    alignItems: 'center', // Centraliza o texto dentro do botão
  },
  languageButtonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  cardsContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f4f4f4', // Fundo leve para separar do resto
    borderRadius: 12,
    elevation: 5, // Sombras mais fortes para dar profundidade
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Permite que os cartões se ajustem em linha
    justifyContent: 'space-between', // Distribui os cartões uniformemente
  },
  cardItem: {
    width: '48%', // Cartões ocupam metade da tela
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3, // Sombras sutis para dar efeito de bloco
    shadowColor: '#000', // Sombras no iOS
    shadowOpacity: 0.1, // Sombras mais suaves
    shadowRadius: 4, // Para suavizar a sombra
    borderWidth: 1,
    borderColor: '#e0e0e0', // Borda leve para separação
  },
  title:{
    fontSize: 22, // Aumenta o tamanho da fonte
    fontWeight: 'bold', // Deixa o título em negrito
    color: '#555555', // Uma cor mais vibrante e chamativa
  },
  cardTitle: {
    fontSize: 12, // Aumenta o tamanho da fonte
    fontWeight: 'bold', // Deixa o título em negrito
    color: '#0762a9', // Uma cor mais vibrante e chamativa
    marginBottom: 15, // Dá mais espaçamento entre o título e o conteúdo abaixo
  },
  cardText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  noCardText: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic', // Estilo para o texto de "nenhum cartão"
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row', // Organiza os botões na horizontal
    flexWrap: 'wrap', // Permite que os botões "quebrem" e ocupem várias linhas
    justifyContent: 'space-between', // Espaça os botões de forma igual
    marginBottom: 20, // Adiciona espaçamento inferior entre as linhas de botões
  },
  button: {
    width: '45%', // Cada botão ocupará 45% da largura da tela, permitindo espaço entre eles
    height: 50, // Aumenta a altura do botão
    backgroundColor: '#0762a9', // Cor de fundo do botão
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
