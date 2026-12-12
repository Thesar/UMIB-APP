
import { Link, Stack } from "expo-router";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { studio } from '@/constants/studio-theme';

import { watchSessionRefresh } from "../lib/supabase";
import { AuthProvider, useAuth } from "../providers/AuthProvider";
import { LanguageProvider, useLanguage } from '@/providers/LanguageProvider';
import LanguageSwitch from '@/components/LanguageSwitch';

function AccountLink() {
  const { user } = useAuth();
  const { t } = useLanguage();
  return (
    <Link href="/account" asChild>
      <Pressable accessibilityRole="link" style={{ padding: 10 }}>
        <Text style={{ color: "#c4b5fd", fontWeight: "600" }}>
          {t(user && !user.is_anonymous ? "Account" : "Sign in")}
        </Text>
      </Pressable>
    </Link>
  );
}

export default function RootLayout() {
  useEffect(watchSessionRefresh, []);
  return <LanguageProvider><AuthProvider><Navigation /></AuthProvider></LanguageProvider>;
}
function Navigation() {
  const { t } = useLanguage();
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerRight: () => <View style={{ flexDirection: 'row', alignItems: 'center' }}><LanguageSwitch /><AccountLink /></View>,
          headerStyle: { backgroundColor: studio.background },
          headerTintColor: "#ffffff",
          contentStyle: { backgroundColor: studio.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Screamulus", headerShown: false }} />
        <Stack.Screen name="studio" options={{ title: "Scream Studio", headerRight: () => <LanguageSwitch /> }} />
        <Stack.Screen name="unit-circle" options={{ title: t('The trigonometric circle'), headerRight: () => <LanguageSwitch /> }} />
        <Stack.Screen name="artikull/[id]" options={{ title: t("Math Lesson"), headerBackTitle: 'Screamulus' }} />
        <Stack.Screen name="account" options={{ title: t("Your account"), headerRight: () => <LanguageSwitch /> }} />
      </Stack>
    </>
  );
}
