import React, { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState([]);
  const defaultUserData = [
  {
    nome: 'admin',
    email: 'admin@exemplo.com',
    senha: 'admin',
  },
  {
    nome: 'rebeca@bg',
    nomeCompleto: 'Rebeca Bravim',
    cpf: '12345678901',
    email: 'rebeca.br@exemplo.com',
    senha: '123',
    cartoes: [{ id: '5478438128', tipo: 'ESTUDANTE' }],
    saldo: 50.0, // Saldo inicial
  },
  {
    nome: 'Maria_S',
    nomeCompleto: 'Maria de Souza',
    cpf: '98765432100',
    email: 'maria.souza@exemplo.com',
    senha: '123',
    cartoes: [{ id: '3378433128', tipo: 'BILHETE ÚNICO' }],
    saldo: 75.5, // Saldo inicial
  },
  {
    nome: 'Carlos_SV',
    nomeCompleto: 'Carlos dos Santos',
    cpf: '56789012345',
    email: 'carlos.santos@exemplo.com',
    senha: '123',
    cartoes: [{ id: '4478433128', tipo: 'ESTUDANTE' }],
    saldo: 100.0, // Saldo inicial
  },
  {
    nome: 'AnaLima',
    nomeCompleto: 'Ana Lima',
    cpf: '34567890123',
    email: 'ana.lima@exemplo.com',
    senha: '123',
    saldo: 30.0, // Saldo inicial
  },
];
  const [userData, setUserData] = useState(defaultUserData);
  

  console.log('userData no contexto:', userData); // Deve mostrar os usuários globais
  console.log('currentUser no contexto:', currentUser); // Deve mostrar o usuário atual

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, userData, setUserData }}>
      {children}
    </UserContext.Provider>
  );
};
