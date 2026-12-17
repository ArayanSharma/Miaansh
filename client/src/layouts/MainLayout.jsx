import { getServiceOptions } from "@/features/services/api/serviceApi";
import { DirectoryContext } from "@/features/services/hooks/useServices";
import { useSettings } from "@/features/settings/hooks/useSettings";
import { getNavigation } from "@/features/cms/api/pageApi";
import { PagePathsContext } from "@/features/cms/hooks/usePublicPagePath";
import { usePublicResource } from "@/shared/hooks/usePublicResource";
import { ROUTES } from "@/shared/constants/routes.constants";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function MainLayout({ children }) {
  const resource = usePublicResource(getServiceOptions);
  const settings = useSettings();

  const navigation = usePublicResource(getNavigation);
  const paths = { about: ROUTES.ABOUT, services: ROUTES.SERVICES, gallery: ROUTES.GALLERY };
  for (const entry of navigation.data ?? []) {
    if (Object.hasOwn(paths, entry.pageKey) && entry.path) paths[entry.pageKey] = entry.path;
  }

  const links = navigation.data?.filter((page) => page.showInNavigation !== false);

  return (
    <PagePathsContext.Provider value={{ paths, links, loading: navigation.loading, error: navigation.error, retry: navigation.retry }}>
      <DirectoryContext.Provider value={resource}>
        <Header logoSrc={settings?.branding?.logo?.url} settings={settings?.header} />
        {children}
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
      </DirectoryContext.Provider>
    </PagePathsContext.Provider>
  );
}
