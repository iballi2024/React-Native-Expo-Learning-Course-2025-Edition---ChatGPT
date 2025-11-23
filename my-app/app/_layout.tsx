import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="(tabs)" options={{
      headerShown: true,
      headerTitle: "Sticker Smash",
      headerLeft: () => <></>
    }} />
    <Stack.Screen name="about" options={{
      headerShown: true,
      headerTitle: "About",
    }} />
    <Stack.Screen name="not-found" options={{
      // headerShown: true,
      headerTitle: "Opps! Not found",
    }} />
  </Stack>;
}
