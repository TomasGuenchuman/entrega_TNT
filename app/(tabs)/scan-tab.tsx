import { Redirect } from "expo-router";
import { ROUTES } from "@/src/navigation/routes";

export default function ScanTabScreen() {
  return <Redirect href={ROUTES.SCAN} />;
}
