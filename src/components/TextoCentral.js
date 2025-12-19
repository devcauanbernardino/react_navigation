import React from "react";
import { Text, View } from "react-native";

export default (props) => (
  <View
    style={{
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: props.corFundo || "#000",
    }}
  >
    <Text
      style={{
        fontSize: 50,
        color: props.corTexto || "#FFF",
      }}
    >
      {props.children}
    </Text>
  </View>
);
