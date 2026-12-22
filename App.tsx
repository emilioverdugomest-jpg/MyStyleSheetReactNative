// Importa los elementos para crear la tarjeta.
import { View, Text, StyleSheet } from 'react-native';

// App presenta los datos del estudiante.
export default function App() {
  return (
    // screen es el fondo general.
    <View style={styles.screen}>
      // card agrupa la información en una tarjeta.
      <View style={styles.card}>
        <Text style={styles.tag}>MI PERFIL</Text>
        <Text style={styles.name}>Emilio Verdugo</Text>
        <Text style={styles.data}>Curso: Segundo BGUK</Text>
        <Text style={styles.data}>
          Especialidad: Desarrollo de Software
        </Text>
      </View>
    </View>
  );
}

// Estilos para fondo, tarjeta y textos.
const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#EEF2F7',
    justifyContent: 'center', // Centra la tarjeta.
    alignItems: 'center', // Centra horizontalmente.
    padding: 20, // Evita tocar los bordes.
  },
  card: {
    width: '100%', maxWidth: 340,
    backgroundColor: '#FFFFFF', // Fondo blanco.
    padding: 24, // Espacio interior.
    borderRadius: 18, // Esquinas redondeadas.
    borderWidth: 1, // Grosor del borde.
    borderColor: '#D7E0EA', // Color del borde.
    elevation: 4, // Sombra en Android.
  },
  tag: {
    color: '#167D8D', fontSize: 13,
    fontWeight: 'bold', letterSpacing: 2,
    marginBottom: 12, // Separa la etiqueta.
  },
  name: {
    color: '#183B56', fontSize: 24,
    fontWeight: 'bold', marginBottom: 16,
  },
  data: {
    color: '#40566B', fontSize: 16,
    marginBottom: 9, // Separa las líneas.
  },
});