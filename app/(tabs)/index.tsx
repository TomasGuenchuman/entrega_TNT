import { categorias } from "@/src/data/categorias";
import { etiquetas } from "@/src/data/etiquetas";
import { marcas } from "@/src/data/marcas";
import { AppRoute, buildRoute, ROUTES } from "@/src/navigation/routes";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Home, Menu, Search, UserCircle } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import "react-native-reanimated";

export default function IndexScreen() {
  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Header />

        <View style={styles.heroBlock}>
          <Text style={styles.kicker}>CURATED FLAVORS</Text>

          <Text style={styles.heroTitle}>
            The art of <Text style={styles.heroAccent}>conscious</Text>
            {"\n"}discovery.
          </Text>
        </View>

        <CategorySection
          title="Categories"
          actionText="View Library"
          items={categorias}
          route={ROUTES.CATEGORIA}
        />

        <ChipSection
          title="Refine by Taste"
          items={etiquetas}
          route={ROUTES.ETIQUETA}
        />

        <BrandSection
          title="Global Brands"
          subtitle="Explored through the lens of quality."
          items={marcas}
          route={ROUTES.MARCA}
        />

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* <FloatingSearchButton /> */}
    </View>
  );
}

type ListItem = {
  id: string;
  nombre: string;
};

type SectionProps = {
  title: string;
  subtitle?: string;
  actionText?: string;
  items: ListItem[];
  route: AppRoute;
};

const Header = () => {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Menu size={20} color="#0f5132" strokeWidth={2.3} />
        <Text style={styles.logoText}>Digital Epicurean</Text>
      </View>

      <Pressable style={styles.profileButton}>
        <UserCircle size={20} color="#087f23" strokeWidth={2.2} />
      </Pressable>
    </View>
  );
};

const CategorySection = ({ title, actionText, items, route }: SectionProps) => {
  const router = useRouter();

  const navToListItem = (item: ListItem) => {
    router.push(buildRoute(route, { nombre: item.id }));
  };

  return (
    <View style={styles.sectionBlock}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {actionText && <Text style={styles.sectionAction}>{actionText}</Text>}
      </View>

      <View style={styles.categoryGrid}>
        {items.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() => navToListItem(item)}
            style={styles.categoryCardWrapper}
          >
            <LinearGradient
              colors={categoryGradients[index % categoryGradients.length]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.categoryCard}
            >
              <View style={styles.categoryIconGhost} />

              <Text numberOfLines={2} style={styles.categoryText}>
                {item.nombre}
              </Text>
            </LinearGradient>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const ChipSection = ({ title, items, route }: SectionProps) => {
  const router = useRouter();

  const navToListItem = (item: ListItem) => {
    router.push(buildRoute(route, { nombre: item.id }));
  };

  return (
    <View style={styles.sectionBlock}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.chipContainer}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => navToListItem(item)}
            style={styles.chip}
          >
            <Text style={styles.chipText}>{item.nombre}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const BrandSection = ({ title, subtitle, items, route }: SectionProps) => {
  const router = useRouter();

  const navToListItem = (item: ListItem) => {
    router.push(buildRoute(route, { nombre: item.id }));
  };

  return (
    <View style={styles.sectionBlock}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}

      <View style={styles.brandGrid}>
        {items.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() => navToListItem(item)}
            style={styles.brandCard}
          >
            <View
              style={[
                styles.brandBadge,
                {
                  backgroundColor:
                    brandBadgeColors[index % brandBadgeColors.length],
                },
              ]}
            >
              <Text style={styles.brandBadgeText}>
                {item.nombre.slice(0, 6).toUpperCase()}
              </Text>
            </View>

            <Text numberOfLines={1} style={styles.brandText}>
              {item.nombre}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const FloatingSearchButton = () => {
  return (
    <Pressable style={styles.floatingButton}>
      <Search size={22} color="#ffffff" strokeWidth={2.6} />
    </Pressable>
  );
};

const categoryGradients = [
  ["#56a8f5", "#0a8cc8"],
  ["#fff0bd", "#ffe35f"],
  ["#f85b86", "#e93474"],
  ["#ffc75a", "#ff6b1a"],
  ["#b47af5", "#704be8"],
  ["#57504b", "#201d1b"],
  ["#ce8100", "#a96900"],
  ["#35c99c", "#199878"],
  ["#ef493f", "#d9341d"],
  ["#41c46e", "#20944c"],
];

const brandBadgeColors = [
  "#dbe8ff",
  "#ffe4e4",
  "#dfe8ff",
  "#dff4ff",
  "#ffe8e8",
  "#f1f1f1",
];

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f7f6",
  },

  container: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },

  header: {
    width: "100%",
    height: 44,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  logoText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#14281d",
    letterSpacing: -0.2,
  },

  profileButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  heroBlock: {
    marginBottom: 32,
  },

  kicker: {
    fontSize: 10,
    fontWeight: "800",
    color: "#0d7f31",
    letterSpacing: 1.6,
    marginBottom: 10,
  },

  heroTitle: {
    fontSize: 30,
    lineHeight: 35,
    fontWeight: "800",
    color: "#111111",
    letterSpacing: -1.2,
  },

  heroAccent: {
    color: "#006d22",
    fontStyle: "italic",
  },

  sectionBlock: {
    width: "100%",
    marginBottom: 34,
  },

  sectionHeader: {
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "500",
    color: "#111111",
    letterSpacing: -0.4,
    marginBottom: 4,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: "#8b8b8b",
    marginBottom: 18,
  },

  sectionAction: {
    fontSize: 11,
    fontWeight: "500",
    color: "#087f23",
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  categoryCardWrapper: {
    width: "48%",
    aspectRatio: 0.9,
    borderRadius: 10,
  },

  categoryCard: {
    flex: 1,
    borderRadius: 10,
    padding: 12,
    justifyContent: "space-between",
    overflow: "hidden",
  },

  categoryIconGhost: {
    alignSelf: "flex-end",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.25)",
  },

  categoryText: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: "800",
    color: "#ffffff",
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 12,
  },

  chip: {
    backgroundColor: "#cdeec9",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  chipText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#4f8651",
  },

  brandGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },

  brandCard: {
    width: "48%",
    height: 106,
    borderRadius: 12,
    backgroundColor: "#f1f2f1",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  brandBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  brandBadgeText: {
    fontSize: 8,
    fontWeight: "700",
    color: "#355b8c",
  },

  brandText: {
    maxWidth: "80%",
    fontSize: 13,
    fontWeight: "600",
    color: "#111111",
    textTransform: "lowercase",
  },

  floatingButton: {
    position: "absolute",
    right: 20,
    bottom: 84,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#087f23",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.22,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
});
