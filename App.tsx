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
    </View>
  );
}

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
  },
});