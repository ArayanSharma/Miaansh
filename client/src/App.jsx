import AppRoutes from "@/routes/AppRoutes";
import MainLayout from "@/layouts/MainLayout";
import SettingsProvider from "@/features/settings/context/SettingsContext";

export default function App() {
  return (
    <SettingsProvider>
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    </SettingsProvider>
  );
}
