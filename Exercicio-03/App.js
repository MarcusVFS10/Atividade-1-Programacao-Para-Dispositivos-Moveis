import React, { useState } from 'react';
import { View, Text, TextInput, Button,ScrollView, StyleSheet} from 'react-native';

export default function App() {

  const [itens, setItens] = useState([]);
  const [texto, setTexto] = useState('');
  
  function adicionarItem() {
   
    if (texto.trim() === '') return;

    setItens([...itens, texto]);
    setTexto(''); 
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite um item"
        value={texto}
        onChangeText={setTexto}
      />

      <Button
        title="Adicionar"
        onPress={adicionarItem}
      />

      <ScrollView style={styles.lista}>
        {itens.map((item, index) => (
          <Text key={index} style={styles.item}>
            {item}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    marginBottom: 10
  },
  lista: {
    marginTop: 20
  },
  item: {
    fontSize: 18,
    marginBottom: 10
  }
});