import Materia from "@/components/Materia";
import { IMateria } from "@/types/IMateria";
import { ListItem, Dialog } from "@rneui/themed";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const initialMaterias: IMateria[] = [
  {
    nombre: "Matemáticas",
    horario: "Lunes 10:00 - 12:00",
    profesor: {
      nombre: "Juan",
      apellido: "Pérez",
    },
    descripcion: "Estudio de funciones y álgebra.",
    onDesinscribirse: () => {},
  },
  {
    nombre: "Historia",
    horario: "Martes 14:00 - 16:00",
    profesor: {
      nombre: "María",
      apellido: "Gómez",
    },
    descripcion: "Análisis de eventos históricos.",
    onDesinscribirse: () => {},
  },
];

const Materias = () => {
  const [materias, setMaterias] = React.useState<IMateria[]>(initialMaterias);

  const handlerDesinscribirse = (nombreMateria: string) => {
    setMaterias(materias.filter((materia) => materia.nombre !== nombreMateria));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Materias</Text>
      <View>
        <ScrollView>
          {materias.map((materia, index) => (
            <ListItem key={index} bottomDivider>
              <Materia
                nombre={materia.nombre}
                descripcion={materia.descripcion}
                profesor={materia.profesor}
                horario={materia.horario}
                onDesinscribirse={handlerDesinscribirse}
              />
            </ListItem>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#fff",
    flex: 1,
    padding: 5,
  },
  title: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
});

export default Materias;
