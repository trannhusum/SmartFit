import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { OutfitProvider } from "./src/contexts/OutfitContext";
import HomeScreen from "./src/screens/HomeScreen";
import SuggestScreen from "./src/screens/SuggestScreen";
import ResultScreen from "./src/screens/ResultScreen";
import ReviewScreen from "./src/screens/ReviewScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <OutfitProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: "SmartFit" }} />
          <Stack.Screen name="Suggest" component={SuggestScreen} options={{ title: "Nhập Thông Tin" }} />
          <Stack.Screen name="Result" component={ResultScreen} options={{ title: "Kết quả Outfit" }} />
          <Stack.Screen name="Review" component={ReviewScreen} options={{ title: "Nhận Xét Outfit" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </OutfitProvider>
  );
}
