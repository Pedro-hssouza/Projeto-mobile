import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',  // Fundo claro
    padding: 15,
    justifyContent: 'flex-start',
  },
  title:{
    fontSize: 22, // Aumenta o tamanho da fonte
    fontWeight: 'bold', // Deixa o título em negrito
    color: '#555555', // Uma cor mais vibrante e chamativa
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
})