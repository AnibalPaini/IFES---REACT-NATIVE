import { IMateria } from "@/types/IMateria";
import { Card } from "@rneui/base";
import { ListItem } from "@rneui/themed";
import React from "react";
import { Text, Button } from "react-native";

const Materia = (props: IMateria) => {
  const { nombre, descripcion, profesor, horario, onDesinscribirse } = props;
  return (
    <ListItem.Content>
      <Card>
        <Card.Title>{nombre}</Card.Title>
        <Card.Divider />

        <Text>
          Profesor: {profesor.nombre} {profesor.apellido}
        </Text>
        <Text>{horario}</Text>
        <Text>{descripcion}</Text>
        <Button onPress={() => onDesinscribirse(nombre)} title="Desinscribirse" />
      </Card>
    </ListItem.Content>
  );
};

export default Materia;
