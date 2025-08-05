import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ec1454',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#555555',
    marginBottom: 5,
  },
  picker: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    height: 35,
    padding: 5,
    color: '#555555',
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    marginBottom: 15,
    color: '#555555',
  },
  input2: {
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