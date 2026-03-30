import "@/global.css";
import { Redirect, Slot } from "expo-router";
import { useState } from "react";

export default function RootLayout() {
  const [isSignedIn] = useState(true);

  return (
    <>
      {isSignedIn && <Redirect href="/(tabs)" />}
      <Slot />
    </>
  );
}
