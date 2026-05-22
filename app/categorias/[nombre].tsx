import { useProductos } from "@/src/hooks/useProductos";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  ArrowLeft,
  ChevronRight,
  PackageSearch,
  Search,
  Utensils,
} from "lucide-react-native";
import { useState } from "react";

type CategoriaParams = {
  nombre: string;
};

type Product = {
  id?: string | number;
  title?: string;
  name?: string;
  nombre?: string;
  brand?: string;
  marca?: string;
  price?: number;
  precio?: number;
  thumbnail?: string;
  image?: string;
  imagen?: string;
  category?: string;
  nutriscore_grade?: string;
  ecoscore_grade?: string;
};

export default function CategoriaScreen() {
  const router = useRouter();
  const { nombre } = useLocalSearchParams<CategoriaParams>();
  const { data, isLoading, error } = useProductos(nombre);
  const [searchText, setSearchText] = useState("");

  const products: Product[] = data?.products ?? [];

  const filteredProducts = products.filter((product) => {
    const productName = product.title ?? product.name ?? product.nombre ?? "";

    return productName.toLowerCase().includes(searchText.toLowerCase().trim());
  });

  return (
    <SafeAreaView style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <ArrowLeft size={22} color="#034d25" strokeWidth={2.5} />
        </Pressable>

        <Text style={styles.logo}>Digital Epicurean</Text>

        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>👨🏻‍🍳</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.titleBlock}>
          <Text style={styles.categoryTitle}>{formatTitle(nombre)}</Text>

          <Text style={styles.itemsCount}>
            {isLoading
              ? "SEARCHING..."
              : `${formatCount(filteredProducts.length)} ITEMS FOUND`}
          </Text>
        </View>

        <View style={styles.searchBox}>
          <Search size={22} color="#9ca0ad" strokeWidth={2.4} />

          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search juices, craft sodas, teas..."
            placeholderTextColor="#a4a7b3"
            style={styles.searchInput}
          />
        </View>

        {isLoading && (
          <View style={styles.stateBox}>
            <ActivityIndicator size="large" color="#034d25" />
            <Text style={styles.stateText}>Loading products...</Text>
          </View>
        )}

        {error && (
          <View style={styles.stateBox}>
            <Text style={styles.stateTitle}>Something went wrong</Text>
            <Text style={styles.stateText}>
              Could not load products for this category.
            </Text>
          </View>
        )}

        {!isLoading && !error && filteredProducts.length === 0 && (
          <View style={styles.stateBox}>
            <PackageSearch size={40} color="#a4a7b3" />
            <Text style={styles.stateTitle}>No products found</Text>
            <Text style={styles.stateText}>
              This category does not have available products yet.
            </Text>
          </View>
        )}

        {!isLoading && !error && filteredProducts.length > 0 && (
          <View style={styles.productList}>
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={String(product.id ?? index)}
                product={product}
              />
            ))}
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function ProductCard({ product }: { product: Product }) {
  const productName =
    product.title ?? product.name ?? product.nombre ?? "Unnamed product";

  const productBrand =
    product.brand ?? product.marca ?? product.category ?? "Generic brand";

  const productImage = product.thumbnail ?? product.image ?? product.imagen;

  const nutriScore = normalizeScore(product.nutriscore_grade, "A");
  const ecoScore = normalizeScore(product.ecoscore_grade, "A+");

  return (
    <Pressable style={styles.productCard}>
      <View style={styles.productImageBox}>
        {productImage ? (
          <Image
            source={{ uri: productImage }}
            style={styles.productImage}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Utensils size={28} color="#d0d2d8" />
          </View>
        )}
      </View>

      <View style={styles.productContent}>
        <Text numberOfLines={2} style={styles.productName}>
          {productName}
        </Text>

        <Text numberOfLines={1} style={styles.productBrand}>
          {productBrand}
        </Text>

        <View style={styles.scoreRow}>
          <View style={[styles.scoreBadge, getNutriScoreStyle(nutriScore)]}>
            <Text style={styles.scoreLabel}>NUTRI-</Text>
            <Text style={styles.scoreLabel}>SCORE {nutriScore}</Text>
          </View>

          <View style={styles.ecoBadge}>
            <Text style={styles.ecoLabel}>ECO-SCORE</Text>
            <Text style={styles.ecoValue}>{ecoScore}</Text>
          </View>
        </View>
      </View>

      <ChevronRight size={23} color="#c9cbd2" strokeWidth={2.2} />
    </Pressable>
  );
}

function formatTitle(value?: string) {
  if (!value) return "Category";

  return value
    .replaceAll("-", " ")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatCount(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function normalizeScore(value?: string, fallback = "A") {
  return value ? value.toUpperCase() : fallback;
}

function getNutriScoreStyle(score: string) {
  if (score === "A" || score === "B") {
    return {
      backgroundColor: "#10a84f",
    };
  }

  if (score === "C") {
    return {
      backgroundColor: "#f1b900",
    };
  }

  if (score === "D" || score === "E") {
    return {
      backgroundColor: "#ef4b34",
    };
  }

  return {
    backgroundColor: "#10a84f",
  };
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },

  header: {
    height: 58,
    paddingHorizontal: 18,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    fontSize: 21,
    fontWeight: "800",
    color: "#034d25",
    letterSpacing: -0.8,
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#0f8f88",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#d7eeee",
  },

  avatarEmoji: {
    fontSize: 18,
  },

  container: {
    paddingHorizontal: 18,
    paddingTop: 22,
  },

  titleBlock: {
    marginBottom: 20,
  },

  categoryTitle: {
    fontSize: 32,
    lineHeight: 37,
    fontWeight: "900",
    color: "#111318",
    letterSpacing: -1.2,
    marginBottom: 6,
  },

  itemsCount: {
    fontSize: 14,
    fontWeight: "500",
    color: "#70737f",
    letterSpacing: 3,
  },

  searchBox: {
    height: 56,
    borderRadius: 14,
    backgroundColor: "#f0f1f4",
    paddingHorizontal: 18,
    marginBottom: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: "#111318",
    paddingVertical: 0,
  },

  productList: {
    gap: 12,
  },

  productCard: {
    minHeight: 130,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    paddingHorizontal: 14,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  productImageBox: {
    width: 82,
    height: 82,
    borderRadius: 10,
    backgroundColor: "#f0f1f4",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  productImage: {
    width: "100%",
    height: "100%",
  },

  imagePlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#f0f1f4",
    alignItems: "center",
    justifyContent: "center",
  },

  productContent: {
    flex: 1,
  },

  productName: {
    fontSize: 17,
    lineHeight: 21,
    fontWeight: "800",
    color: "#101114",
    letterSpacing: -0.4,
    marginBottom: 3,
  },

  productBrand: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6f717a",
    textTransform: "uppercase",
    marginBottom: 10,
  },

  scoreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },

  scoreBadge: {
    minWidth: 82,
    height: 34,
    borderRadius: 4,
    paddingHorizontal: 8,
    justifyContent: "center",
  },

  scoreLabel: {
    fontSize: 11,
    lineHeight: 13,
    fontWeight: "900",
    color: "#ffffff",
  },

  ecoBadge: {
    minWidth: 78,
    height: 34,
    borderRadius: 4,
    backgroundColor: "#c8efc4",
    paddingHorizontal: 8,
    justifyContent: "center",
  },

  ecoLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#4f7550",
  },

  ecoValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4f7550",
  },

  stateBox: {
    minHeight: 220,
    borderRadius: 18,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 10,
  },

  stateTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111318",
  },

  stateText: {
    fontSize: 14,
    color: "#767984",
    textAlign: "center",
  },
});
