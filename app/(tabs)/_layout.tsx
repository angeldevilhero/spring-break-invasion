import { Tabs } from "expo-router";
import React from "react";
import { Home, Music, Map, Calendar, User } from "lucide-react-native";
import { Colors } from "@/constants/colors";
import { FestivalProvider } from "@/hooks/festival-store";


export default function TabLayout() {
  return (
    <FestivalProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors.neonMagenta,
          tabBarInactiveTintColor: Colors.lavenderGrey,
          tabBarStyle: {
            backgroundColor: Colors.deepBlack,
            borderTopColor: Colors.plum,
            borderTopWidth: 1,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="lineup"
          options={{
            title: "Lineup",