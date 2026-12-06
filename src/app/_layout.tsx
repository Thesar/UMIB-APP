
import { Link, Stack } from "expo-router";
import { useEffect } from "react";
import { Pressable, Text } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { studio } from '@/constants/studio-theme';

import { watchSessionRefresh } from "../lib/supabase";
import { AuthProvider, useAuth } from "../providers/AuthProvider";

function AccountLink() {
  const { user } = useAuth();
  return (
    <Link href="/account" asChild>
      <Pressable accessibilityRole="link" style={{ padding: 10 }}>
        <Text style={{ color: "#c4b5fd", fontWeight: "600" }}>
          {user && !user.is_anonymous ? "Account" : "Sign in"}
        </Text>
      </Pressable>
    </Link>
  );
}

export default function RootLayout() {
  useEffect(watchSessionRefresh, []);

  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerRight: () => <AccountLink />,
          headerStyle: { backgroundColor: studio.background },
          headerTintColor: "#ffffff",
          contentStyle: { backgroundColor: studio.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Screamulus", headerShown: false }} />
        <Stack.Screen name="studio" options={{ title: "Scream Studio", headerRight: () => null }} />
        <Stack.Screen name="artikull/[id]" options={{ title: "Math Lesson" }} />
        <Stack.Screen name="account" options={{ title: "Your account", headerRight: () => null }} />
      </Stack>
    </AuthProvider>
  );
}
