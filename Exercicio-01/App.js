import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');

  const mostrarAlerta = () => {
  Alert.alert('Prazer', ` ${nome}`);
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <Text>Olá, me chamo Marcus e você?</Text>
      <Text>Digite seu nome:</Text>

      <TextInput
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginVertical: 10,
          borderRadius: 5
        }}
        placeholder="Seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Button
        title="Mostrar Nome"
        onPress={mostrarAlerta}
      />
    </View>
  );
}