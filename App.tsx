<<<<<<< HEAD
// Button muestra un botón y Alert abre un mensaje.
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

// App presenta un botón que responde al pulsarlo.
export default function App() {
  return (
    // Contenedor de la pantalla.
    <View style={styles.container}>
      <Text style={styles.title}>Pon a prueba el botón</Text>
      <Text style={styles.description}>
        Presiona para recibir un mensaje.
      </Text>

      // View contenedor permite dar fondo al área del botón.
      <View style={styles.buttonBox}>
        <Button
          title="SALUDAR"
          color="#FFFFFF"
          // onPress ejecuta la acción al pulsar.
          onPress={() =>
            Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')
          }
        />
      </View>
=======
<<<<<<< HEAD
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
=======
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
>>>>>>> c7a267b2061a41e97a7e0434f0f9b2555d290c68
>>>>>>> 0c3a9cff53d88fe646ed09ba4e39954ab61fa25e
    </View>
  );
}

<<<<<<< HEAD
// Define estilos de pantalla, textos y contenedor.
const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#F3F0FF',
    justifyContent: 'center', alignItems: 'center',
    padding: 22, // Espacio interior.
  },
  title: {
    fontSize: 24, fontWeight: 'bold',
    color: '#493A78', textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16, color: '#5D5970',
    textAlign: 'center', marginBottom: 22,
  },
  buttonBox: {
    width: 220, // Ancho del contenedor.
    backgroundColor: '#6C55B5', // Fondo del área.
    borderRadius: 10, // Redondea esquinas.
    padding: 3, overflow: 'hidden',
=======
<<<<<<< HEAD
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
=======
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
>>>>>>> c7a267b2061a41e97a7e0434f0f9b2555d290c68
>>>>>>> 0c3a9cff53d88fe646ed09ba4e39954ab61fa25e
  },
});