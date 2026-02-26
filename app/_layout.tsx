import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { FestivalProvider } from "@/hooks/festival-store";


SplashScreen.preventAutoHideAsync();


const queryClient = new QueryClient();


function RootLayoutNav() {
  return (
    <>
      <StatusBar style="light" backgroundColor="#0B0B0B" />
      <Stack screenOptions={{ headerBackTitle: "Back" }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: "modal" }} />
        <Stack.Screen name="lineup-config" options={{ headerShown: false, presentation: "modal" }} />
      </Stack>
    </>
  );
}


export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);


  return (
    <QueryClientProvider client={queryClient}>
      <FestivalProvider>
        <GestureHandlerRootView style={styles.container}>
          <RootLayoutNav />