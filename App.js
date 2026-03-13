import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ImageBackground
} from 'react-native';

export default function App() {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = () => {

    if(email === '' || senha === ''){
      Alert.alert('Erro', 'Preencha email e senha!');
      return;
    }

    if(email === 'torcedor@email.com' && senha === '1234'){
      Alert.alert('Login realizado', 'Bem-vindo ao Futebol Total! ⚽');
    }else{
      Alert.alert('Erro', 'Email ou senha incorretos');
    }

  };

  return (
    <ImageBackground
      source={{ uri: 'https://br.pinterest.com/pin/660058889182205166/' }}
      style={styles.background}
      resizeMode="cover"
    >

      <View style={styles.container}>

        <Text style={styles.titulo}>⚽ Futebol Total</Text>

        <Text style={styles.subtitulo}>
          Acompanhe seu time do coração
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          placeholderTextColor="#666"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#666"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <TouchableOpacity style={styles.botao} onPress={handleLogin}>
          <Text style={styles.textoBotao}>Entrar no Jogo</Text>
        </TouchableOpacity>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  background:{
    flex:1,
    justifyContent:'center'
  },

  container:{
    backgroundColor:'rgba(0,0,0,0.8)',
    margin:20,
    padding:25,
    borderRadius:12,
    alignItems:'center'
  },

  titulo:{
    fontSize:28,
    color:'#fff',
    fontWeight:'bold',
    marginBottom:10
  },

  subtitulo:{
    fontSize:14,
    color:'#ccc',
    marginBottom:20
  },

  input:{
    width:'100%',
    height:45,
    backgroundColor:'#fff',
    borderRadius:8,
    marginBottom:15,
    paddingHorizontal:10
  },

  botao:{
    width:'100%',
    height:45,
    backgroundColor:'#00c853',
    borderRadius:8,
    justifyContent:'center',
    alignItems:'center'
  },

  textoBotao:{
    color:'#fff',
    fontSize:16,
    fontWeight:'bold'
  }

});