import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="singin" options={{
        headerBackButtonDisplayMode: "minimal", //for iOS style
        //headerShown: false,//hide header
        title: "Sing In SAU",

      }} />
      <Stack.Screen name="singup" options={{
        title: "Sing Up SAU",
        headerTitleAlign: "center",
      }} />
      <Stack.Screen name="index"
        options={{
          title: "Welcome to SAU",
          headerTitleAlign: "center",
          headerStyle: {
            backgroundColor: '#ffcc00',
          },
          headerTitleStyle: {
            fontWeight: 'bold',
            color: '#0000ff',
          },
        }} />
    </Stack>
  );
}