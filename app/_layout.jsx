import { Stack } from "expo-router";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function RootLayout() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="dark" backgroundColor="#000000" />
        <Stack>
          <Stack.Screen name="(tabs)" />
        </Stack>
    </View>
  );
}
