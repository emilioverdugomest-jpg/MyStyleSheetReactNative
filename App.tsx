// Importa View, Text y StyleSheet.
import { View, Text, StyleSheet } from 'react-native';

// App construye la pantalla de bienvenida.
export default function App() {
  return (
    // Contenedor principal de la pantalla.
    <View style={styles.container}>
      // Título destacado.
      <Text style={styles.title}>Bienvenidos a mi app</Text>
      // Mensaje secundario.
      <Text style={styles.message}>
        Estoy aprendiendo React Native
      </Text>
    </View>
  );
}

// Define el aspecto visual de cada componente.
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa toda la pantalla.
    backgroundColor: '#EAF4F4', // Color de fondo.
    justifyContent: 'center', // Centrado vertical.
    alignItems: 'center', // Centrado horizontal.
    padding: 20, // Espacio interior.
  },
  title: {
    fontSize: 26, // Tamaño del título.
    fontWeight: 'bold', // Negrita.
    color: '#164B60', // Color de letra.
    marginBottom: 12, // Separa del mensaje.
    textAlign: 'center', // Alinea al centro.
  },
  message: {
    fontSize: 17, // Tamaño del mensaje.
    color: '#355C66', // Color del mensaje.
    textAlign: 'center', // Alineación centrada.
  },
});