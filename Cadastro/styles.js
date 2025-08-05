import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0762a9',
    marginBottom: 20,
    textAlign: 'center',
  },
  input2: {
    height: 50,
    borderColor: '#0762a9',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingLeft: 10,
    backgroundColor: '#fff',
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
    backgroundColor: '#ec1454',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
