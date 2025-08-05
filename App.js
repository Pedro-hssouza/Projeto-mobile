import React, { useState, useContext } from 'react';
import {View} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerItem, DrawerContentScrollView } from '@react-navigation/drawer';

import { LanguageContext } from './Languages';
import { i18n } from './Languages';

import { UserProvider } from './UserContext'; // Importa o UserProvider
import { LanguageProvider } from './Languages';


import AddSaldo from './AddSaldo';
import AddCartao from './AddCartao';
import AvaliacaoAdm from './AvaliacaoAdm';
import AvaliacaoUsuario from './AvaliacaoUsuario';
import Cadastro from './Cadastro';
import Dashboard from './Dashboard';
import Home from './Home';
import Languages from './Languages';
import Login from './Login';
//import Pagar from './Pagar';
//import Transferir from './Transferir';
import VerCartoes from './VerCartoes';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();


function CustomDrawerContent(props) {

  const { userType, setUserType, navigation } = props;
  const { language } = useContext(LanguageContext); // Obter idioma atual

  return (
    <DrawerContentScrollView {...props}>
      {userType === 'admin' ? (
        <>
      <DrawerItem
        label="Dashboard"
        onPress={() => navigation.navigate('Dashboard')} // Navega para a tela 'Dashboard'
      />
      <DrawerItem
        label={i18n('reviews', language)}
        onPress={() => navigation.navigate('AvaliacaoAdm')}
      />
    </>
      ) : (
        <>
      <DrawerItem
        label="Home"
        onPress={() => navigation.navigate('Home')} // Navega para a tela 'Home'
      />
      <DrawerItem
        label={i18n('add_balance', language)}
        onPress={() => navigation.navigate('AddSaldo')}
      />
      <DrawerItem
        label={i18n('add_card', language)}
        onPress={() => navigation.navigate('AddCartao')}
      />
      <DrawerItem
        label={i18n('view_cards_title', language)}
        onPress={() => navigation.navigate('VerCartoes')}
      />
      <DrawerItem
        label={i18n('rate_app', language)}
        onPress={() => navigation.navigate('AvaliacaoUsuario')}
      />
    </>
      )}
      <DrawerItem
        label={i18n('languages', language)}
        onPress={() => navigation.navigate('Languages')}
      />
      <DrawerItem
        label={i18n('logout', language)}
        onPress={() => {
          setUserType('');
        }}
      />
    </DrawerContentScrollView>
  );
}




function MainDrawer({ userType, setUserType }) {

  const { language } = useContext(LanguageContext); // Obter idioma atual

  return (
    <Drawer.Navigator 
      screenOptions={{
        headerStyle: {
          backgroundColor: '#ffffff', // Cor de fundo do header
          elevation: 0, // Remover sombra no Android
          shadowOpacity: 0, // Remover sombra no iOS
          borderBottomWidth: 0,  // Remover a linha de separação
        },
        headerTintColor: '#555555', // Cor do texto (setinha e título)
        headerTitleStyle: {
          fontSize: 20,  // Aumenta o tamanho do texto
          fontWeight: 'bold',  // Torna o texto em negrito (opcional)
        },  // Cor da setinha e título
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} userType={userType} setUserType={setUserType} />}
    >
      {userType === 'admin' ? (
        <>
          <Drawer.Screen name="Dashboard" component={Dashboard} />
          <Drawer.Screen name="AvaliacaoAdm" component={AvaliacaoAdm}
            options={{ headerTitle: i18n('reviews', language) }} />
        </>
      ) : (
        <>
          <Drawer.Screen name="Home" component={Home} />
          <Drawer.Screen name="AddSaldo" component={AddSaldo} 
            options={{ headerTitle: i18n('add_balance', language) }} />
          <Drawer.Screen name="AddCartao" component={AddCartao} 
            options={{ headerTitle: i18n('add_card', language) }} />
          <Drawer.Screen name="VerCartoes" component={VerCartoes}
            options={{ headerTitle: i18n('view_cards_title', language) }} />
          <Drawer.Screen name="AvaliacaoUsuario" component={AvaliacaoUsuario}
            options={{ headerTitle: i18n('rate_app', language) }} />
        </>
      )}

      {/* Tela Languages disponível para todos os usuários */}
      <Drawer.Screen name="Languages" component={Languages}
        options={{ headerTitle: i18n('languages', language) }} />
    </Drawer.Navigator>
  );
}


export default function App() {
  const [userType, setUserType] = useState(''); // null, 'admin', or 'qualquer outro
  return(
    <LanguageProvider>
      <UserProvider>
        <NavigationContainer>
          {userType ? (
            <MainDrawer userType={userType} setUserType={setUserType} />
          ) : (
            <Stack.Navigator initialRouteName="Login">
              <Stack.Screen 
                name="Login"
                options={{ headerShown: false }} >
                {(props) => <Login {...props} setUserType={setUserType} />}
              </Stack.Screen>
              <Stack.Screen 
                name="Cadastro"
                component={Cadastro} 
                options={{
                title: 'Cadastro de Usuário', // Nome da tela
                headerStyle: { 
                backgroundColor: '#ffffff',  // Fundo transparente
                elevation: 0,  // Remover a sombra para Android
                shadowOpacity: 0,  // Remover a sombra para iOS
                borderBottomWidth: 0,  // Remover a linha de separação
          },
          headerTitleAlign: 'center',  // Centralizar o título
          headerTintColor: '#ec1454',
           headerTitleStyle: {
            fontSize: 20,  // Aumenta o tamanho do texto
            fontWeight: 'bold',  // Torna o texto em negrito (opcional)
          },  // Cor da setinha e título
        }}
                />
            </Stack.Navigator>
          )}
        </NavigationContainer>
      </UserProvider>
      </LanguageProvider>
      
  )
  
}
