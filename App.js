// Importamos los componentes de React Native que vamos a usar:
// - Image: para mostrar imágenes (la foto de perfil)
// - StyleSheet: para crear los estilos (como el CSS de React Native)
// - Text: para mostrar texto
// - View: es como un <div>, un contenedor para agrupar y organizar elementos
import { Image, StyleSheet, Text, View } from 'react-native';

// Objeto con los datos del perfil. Tenerlos aquí (en vez de escritos
// directamente en el JSX) facilita cambiarlos sin tocar el diseño.
const PROFILE = {
  name: 'Laura Vanesa Reyes',
  role: 'Estudiante de Ingeniería de Sistemas',
  avatar: 'https://i.pravatar.cc/300?img=47', // URL de una imagen de ejemplo
  skills: ['React Native', 'JavaScript', 'Bases de Datos'], // lista de habilidades
};

// Este es el componente principal de la pantalla.
// En React/React Native, una pantalla es simplemente una función
// que retorna el JSX (la estructura visual) que se va a mostrar.
export default function HomeScreen() {
  return (
    // View "container": ocupa toda la pantalla y centra la tarjeta
    <View style={styles.container}>
      {/* View "card": es la tarjeta blanca/oscura que contiene todo el perfil */}
      <View style={styles.card}>

        {/* Image: muestra la foto de perfil. "source={{ uri: ... }}" indica
            que la imagen viene de una URL de internet, no de un archivo local */}
        <Image source={{ uri: PROFILE.avatar }} style={styles.avatar} />

        {/* Text: muestra el nombre. {PROFILE.name} inserta el valor
            de la variable dentro del texto */}
        <Text style={styles.name}>{PROFILE.name}</Text>

        {/* Text: muestra el rol/cargo debajo del nombre */}
        <Text style={styles.role}>{PROFILE.role}</Text>

        {/* View "divider": una línea delgada que separa el nombre/rol
            de la lista de habilidades */}
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Habilidades</Text>

        {/* View "skillsList": contenedor de todas las habilidades */}
        <View style={styles.skillsList}>
          {/*
            .map() recorre el array PROFILE.skills y, por cada habilidad,
            genera una "burbuja" (View + Text) con su nombre.
            Es la forma de mostrar listas en React sin escribir cada
            elemento a mano.
            "key={skill}" es obligatorio en las listas: React lo usa
            internamente para identificar cada elemento.
          */}
          {PROFILE.skills.map((skill) => (
            <View key={skill} style={styles.skillBadge}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

// StyleSheet.create() define los estilos, similar a CSS pero en JavaScript.
// Cada propiedad de aquí abajo (container, card, avatar, etc.) se referencia
// arriba con style={styles.nombreDelEstilo}.
const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa todo el espacio disponible de la pantalla
    justifyContent: 'center', // centra verticalmente
    alignItems: 'center', // centra horizontalmente
    backgroundColor: '#0f172a', // color de fondo (azul muy oscuro)
    padding: 24, // espacio interno para que la tarjeta no toque los bordes
  },
  card: {
    width: '100%',
    maxWidth: 340, // ancho máximo, para que no se vea gigante en tablets
    backgroundColor: '#1e293b', // color de fondo de la tarjeta
    borderRadius: 24, // bordes redondeados
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center', // centra el contenido horizontalmente dentro de la tarjeta
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55, // la mitad del ancho/alto = círculo perfecto
    borderWidth: 3,
    borderColor: '#2dd4bf', // color del borde alrededor de la foto
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginTop: 16, // separación respecto al avatar
  },
  role: {
    fontSize: 15,
    color: '#94a3b8',
    marginTop: 4,
    textAlign: 'center',
  },
  divider: {
    width: '100%',
    height: 1, // una línea muy delgada
    backgroundColor: '#334155',
    marginVertical: 20, // separación arriba y abajo de la línea
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase', // pone el texto en mayúsculas
    letterSpacing: 1, // espacio entre letras
    marginBottom: 12,
    alignSelf: 'flex-start', // alinea este texto a la izquierda (no al centro)
  },
  skillsList: {
    width: '100%',
    gap: 10, // espacio entre cada habilidad de la lista
  },
  skillBadge: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#2dd4bf',
  },
  skillText: {
    color: '#2dd4bf',
    fontSize: 15,
    fontWeight: '500',
  },
});
