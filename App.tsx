import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RoleSelectionScreen from "./src/screens/RoleSelectionScreen";
import LoginScreen from "./src/screens/LoginScreen";

export type RootStackParamList = {
  RoleSelection: undefined;
  LoginScreen: { role: "Admin" | "Voter" }; // pass role to know who is logging in
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="RoleSelection">
        <Stack.Screen
          name="RoleSelection"
          component={RoleSelectionScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={({ route }) => ({
            title: `${route.params?.role ?? ""} Face Login`,
            headerStyle: { backgroundColor: "#1976D2" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" },
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
