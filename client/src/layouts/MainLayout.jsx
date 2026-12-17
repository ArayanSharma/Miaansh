import { useState } from "react";
import { DirectoryContext, useServices } from "@/features/services/hooks/useServices";
import { useSettings } from "@/features/settings/hooks/useSettings";
import { getNavigation } from "@/features/cms/api/pageApi";
import { PagePathsContext } from "@/features/cms/hooks/useAboutPath";
import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { ROUTES } from "@/shared/constants/routes.constants";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function MainLayout({ children }) {
  const [enabled, activate] = useState(false);
  const resource = useServices({ all: true, enabled });
  const settings = useSettings();

  const navigation = usePublicResource(getNavigation);
  const paths = { about: ROUTES.ABOUT, services: ROUTES.SERVICES, gallery: ROUTES.GALLERY };
  for (const entry of navigation.data ?? []) {
    if (Object.hasOwn(paths, entry.pageKey) && entry.path) paths[entry.pageKey] = entry.path;
  }

  const galleryVisible = !navigation.data || navigation.data.some((entry) => entry.pageKey === "gallery");

  return (
    <PagePathsContext.Provider value={{ paths, galleryVisible, loading: navigation.loading }}>
      <DirectoryContext.Provider value={{ activate, resource }}>
        <Header logoSrc={settings?.branding?.logo?.url} settings={settings?.header} />
        {children}
      </DirectoryContext.Provider>
      <Footer
        logoSrc={settings?.branding?.footerLogo?.url}
        socialLinks={settings?.social}
        settings={settings?.footer}
        contact={{
          mapUrl: settings?.office?.mapUrl,
          phone: settings?.contact?.phones?.[0]?.number,
          email: settings?.contact?.emails?.[0]?.email,
        }}
      />
    </PagePathsContext.Provider>
  );
}
