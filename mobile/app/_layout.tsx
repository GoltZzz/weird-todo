import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform, useColorScheme } from "react-native";
import * as NavigationBar from "expo-navigation-bar";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import OnboardingRoutes from "./onboarding/Onboarding";
import {
  Provider as PaperProvider,
  DefaultTheme,
  MD3DarkTheme,
} from "react-native-paper";
import { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [onBoarding, setOnBoarding] = useState<boolean | null>(null);
  const [loaded, error] = useFonts({
    "Freckle-Face": require("../assets/fonts/FreckleFace-Regular.ttf"),
    Chewy: require("../assets/fonts/Chewy-Regular.ttf"),
    Chicle: require("../assets/fonts/Chicle-Regular.ttf"),
    DynaPuff: require("../assets/fonts/DynaPuff-VariableFont_wdth,wght.ttf"),
    FingerPaint: require("../assets/fonts/FingerPaint-Regular.ttf"),
    Mogra: require("../assets/fonts/Mogra-Regular.ttf"),
    RubikDirt: require("../assets/fonts/RubikDirt-Regular.ttf"),
  });

  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setStyle("dark");
    }
  });

  useEffect(() => {
    AsyncStorage.getItem("hasOnboarded").then((value) => {
      setOnBoarding(value !== null);
    });
  }, []);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  const handleDoneOnboarding = async () => {
    await AsyncStorage.setItem("hasOnboarded", "true");
    setOnBoarding(false);

    if (onBoarding === null) {
      // this will be a SplashScreen
      return null;
    }
  };

  return (
    <PaperProvider theme={colorScheme === "dark" ? MD3DarkTheme : DefaultTheme}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      {onBoarding ? (
        <OnboardingRoutes onFinished={handleDoneOnboarding} />
      ) : (
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      )}
    </PaperProvider>
  );
}
