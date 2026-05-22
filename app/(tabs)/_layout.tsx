import { Tabs, useRouter } from "expo-router";
import { Heart, Home, ScanLine, Search } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: true,
        tabBarActiveTintColor: "#047A1F",
        tabBarInactiveTintColor: "#A5A5A5",

        tabBarLabelStyle: {
          fontSize: 9,
          fontWeight: "700",
          letterSpacing: 0.8,
          textTransform: "uppercase",
          marginTop: 3,
        },

        tabBarItemStyle: {
          paddingTop: 8,
        },

        tabBarStyle: {
          position: "absolute",
          height: 72 + insets.bottom,
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 10),

          backgroundColor: "#FFFFFF",

          borderTopWidth: 1,
          borderTopColor: "#E8E8E8",

          borderTopLeftRadius: 22,
          borderTopRightRadius: 22,

          shadowColor: "#000000",
          shadowOffset: {
            width: 0,
            height: -3,
          },
          shadowOpacity: 0.07,
          shadowRadius: 10,
          elevation: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: focused ? 42 : 32,
                height: focused ? 32 : 32,
                borderRadius: focused ? 22 : 16,
                backgroundColor: focused ? "#047A1F" : "transparent",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: focused ? 2 : 0,
              }}
            >
              <Home
                color={focused ? "#FFFFFF" : color}
                size={focused ? 23 : 21}
                strokeWidth={2.5}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="scan-tab"
        options={{
          title: "Search",
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                width: 58,
                height: 58,
                borderRadius: 29,
                backgroundColor: "#047A1F",
                alignItems: "center",
                justifyContent: "center",

                marginTop: -36,

                shadowColor: "#000000",
                shadowOffset: {
                  width: 0,
                  height: 5,
                },
                shadowOpacity: 0.28,
                shadowRadius: 8,
                elevation: 10,

                borderWidth: focused ? 3 : 0,
                borderColor: "#D9F5DC",
              }}
            >
              <ScanLine color="#FFFFFF" size={24} strokeWidth={2.8} />
            </View>
          ),

          tabBarLabelStyle: {
            fontSize: 9,
            fontWeight: "700",
            letterSpacing: 0.8,
            textTransform: "uppercase",
            marginTop: 6,
          },

          tabBarButton: ({ children, style, accessibilityState }) => (
            <Pressable
              accessibilityRole="button"
              accessibilityState={accessibilityState}
              style={style}
              onPress={() => router.push("/scan")}
            >
              {children}
            </Pressable>
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                width: focused ? 42 : 32,
                height: focused ? 32 : 32,
                borderRadius: focused ? 22 : 16,
                backgroundColor: focused ? "#047A1F" : "transparent",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: focused ? 2 : 0,
              }}
            >
              <Heart
                color={focused ? "#FFFFFF" : color}
                size={focused ? 23 : 21}
                strokeWidth={2.5}
                fill={focused ? "#FFFFFF" : "transparent"}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
