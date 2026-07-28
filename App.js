// Importamos los componentes de React Native que vamos a usar para la aplicación:
// - Image: para mostrar imágenes (en este caso la foto de perfil)
// - StyleSheet: para crear los estilos (es como el CSS de React Native)
// - Text: para mostrar texto
// - View: es como un <div>, un contenedor para agrupar y organizar elementos
import { Image, StyleSheet, Text, View } from 'react-native';

// Objeto con los datos del perfil. Tenerlos aquí (en lugar del JSX) facilita cambiarlos sin tocar el diseño.
const PROFILE = {
  name: 'Laura Vanesa Reyes',
  role: 'Estudiante de Ingeniería Informática', // cargo o rol de la persona
  avatar: 'https://i.pinimg.com/736x/06/0a/0f/060a0f1f0486c7a36f1b5b452fbacab8.jpg', // URL de una imagen del perfil
  skills: ['Bailar', 'Pintar', 'Cantar'], // lista de habilidades
};

// Este es el componente principal de la pantalla.
// En React/React Native, una pantalla es una función
// que retorna el JSX (que es la estructura visual) que se va a mostrar.
export default function HomeScreen() {
  return (
    // View "container": ocupa toda la pantalla y centra la "tarjeta"
    <View style={styles.container}>
      {/* View "card": es la "tarjeta" que contiene todo el perfil */}
      <View style={styles.card}>

        {/* Image: muestra la foto de perfil. si utilizamos "source={{ uri: ... }}" indica
            que la imagen viene de una URL de internet, no de un archivo local */}
        <Image source={{ uri: PROFILE.avatar }} style={styles.avatar} />

        {/* Text: muestra el nombre. {PROFILE.name} inserta el valor
            de la variable dentro del texto */}
        <Text style={styles.name}>{PROFILE.name}</Text>

        {/* Text: muestra el rol/cargo debajo del nombre */}
        <Text style={styles.role}>{PROFILE.role}</Text>

        {/* View "divider": acá lo que se hace es crear una línea delgada que separa el nombre/rol
            de la lista de habilidades */}
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Habilidades</Text>

        {/* View "skillsList": contenedor de todas las habilidades */}
        <View style={styles.skillsList}>
          {/*
             con .map() se recorre el array de PROFILE.skills y, por cada habilidad,
            genera una "burbuja" (que es el View + Text) con su nombre.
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

// StyleSheet.create() define los estilos, podr+iamos decir que es similar a CSS pero en JavaScript.
// Cada propiedad de aquí (container, card, avatar, etc.) se referencia
// arriba con style={styles.nombreDelEstilo}.
const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa todo el espacio disponible de la pantalla
    justifyContent: 'center', // centra verticalmente
    alignItems: 'center', // centra horizontalmente
    backgroundColor: '#ff07a0', // color de fondo de la pantalla
    padding: 24, // espacio interno para que la tarjeta no toque los bordes
  },
  card: {
    width: '100%',
    maxWidth: 340, // ancho máximo, para que no se vea gigante en pantallas grandes
    backgroundColor: '#0062ff', // color de fondo de la tarjeta
    borderRadius: 24, // bordes redondeados
    paddingVertical: 32,
    paddingHorizontal: 24, 
    alignItems: 'center', // centra el contenido horizontalmente dentro de la tarjeta
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55, // la mitad del ancho/alto esto genera un círculo perfecto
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
    color: '#f3f5f8',
    marginTop: 4,
    textAlign: 'center',
  },
  divider: {
    width: '100%',
    height: 1, // una línea muy delgada
    backgroundColor: '#000000',
    marginVertical: 20, // separación arriba y abajo de la línea
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f3f5f7',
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
    backgroundColor: '#e4ff48',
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
