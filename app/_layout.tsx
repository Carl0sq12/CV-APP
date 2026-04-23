import { CVProvider } from "@/context/CVContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <CVProvider>
      <Stack
        screenOptions={{
          headerStyle: { 
            backgroundColor: "#3498db" ,
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen 
          name="index"
          options={{ 
            title: "Crear CV",
            headerShown:true,
          }}
      />
        <Stack.Screen
          name="Información Personal"
          options={{
            title: "Información Personal",
          }}
        />
        <Stack.Screen
          name="experience"
          options={{
            title: "Educación",
          }}
        />
        <Stack.Screen
          name="preview"
          options={{
            title: "Vista Previa",
            presentation: "modal",
          }}
        />
        <Stack.Screen
          name="photo"
          options={{
            title: "Foto",
          }}
        />
      </Stack>
    </CVProvider>
  );
}