import { ScrollView, Image, StyleSheet, View } from 'react-native';

const img1 = require('./assets/5a77237788b731656b000042.jpeg');
const img2 = require('./assets/baixados.webp');
const img3 = require('./assets/c00fdfff9348d5de17d083b3a6b3a18f.webp');
const img4 = require('./assets/hqdefault.jpg');
const img5 = require('./assets/imagem6.png');
const img6 = require('./assets/memes-vasco-tetra-rebaixado-quarta-1-711x474.jpg');

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.imageContainer}>
        <Image source={img1} style={styles.image} />
      </View>

      <View style={styles.imageContainer}>
        <Image source={img2} style={styles.image} />
      </View>

      <View style={styles.imageContainer}>
        <Image source={img3} style={styles.image} />
      </View>

      <View style={styles.imageContainer}>
        <Image source={img4} style={styles.image} />
      </View>

      <View style={styles.imageContainer}>
        <Image source={img5} style={styles.image} />
      </View>

      <View style={styles.imageContainer}>
        <Image source={img6} style={styles.image} />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#ffffff',
  },
  imageContainer: {
    width: '100%',
    height: 250,
    marginBottom: 20,
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain', 
  },
});