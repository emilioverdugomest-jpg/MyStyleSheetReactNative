// Importa elementos visuales, Alert y StyleSheet.
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

// App presenta el menú principal de EDUAPP.
export default function App() {
  return (
    // screen es el fondo general.
    <View style={styles.screen}>
      // header agrupa nombre y lema de la app.
      <View style={styles.header}>
        <Text style={styles.logo}>EDUAPP</Text>
        <Text style={styles.subtitle}>
          Aprende, organiza y avanza
        </Text>
      </View>

      // menu agrupa el título y los tres botones.
      <View style={styles.menu}>
        <Text style={styles.menuTitle}>Menú principal</Text>

        // Cada buttonBox contiene un botón.
        <View style={styles.buttonBox}>
          <Button
            title="Mis cursos"
            color="#FFFFFF"
            onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
          />
        </View>

        <View style={styles.buttonBox}>
          <Button
            title="Tareas"
            color="#FFFFFF"
            onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
          />
        </View>

        <View style={styles.buttonBox}>
          <Button
            title="Perfil"
            color="#FFFFFF"
            onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
          />
        </View>
      </View>
    </View>
  );
}

// Organiza los estilos de cada sección del menú.
const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#EEF4F8',
    padding: 20, justifyContent: 'center',
  },
  header: {
    backgroundColor: '#173B67', padding: 22,
    borderRadius: 16, marginBottom: 20,
  },
  logo: {
    color: '#FFFFFF', fontSize: 28,
    fontWeight: 'bold', textAlign: 'center',
  },
  subtitle: {
    color: '#DCEAF5', textAlign: 'center', marginTop: 6,
  },
  menu: {
    backgroundColor: '#FFFFFF', padding: 20,
    borderRadius: 16, elevation: 3,
  },
  menuTitle: {
    color: '#173B67', fontSize: 20,
    fontWeight: 'bold', marginBottom: 15,
  },
  buttonBox: {
    backgroundColor: '#16849A', borderRadius: 9,
    marginVertical: 6, overflow: 'hidden',
  },
});