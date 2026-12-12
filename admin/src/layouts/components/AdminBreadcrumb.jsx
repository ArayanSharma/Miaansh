import { Fragment } from "react";

import {
  Link,
  useLocation,
  matchPath,
} from "react-router-dom";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { NAVIGATION_ITEMS } from "@/shared/constants/navigation.constants";

import { ROUTES } from "@/shared/constants/routes.constants";

const BREADCRUMB_ROUTES = [
  {
    path: ROUTES.PAGE_EDIT,
    label: "Edit Page",
    parent: ROUTES.PAGES,
  },
  {
    path: ROUTES.PAGE_SECTIONS,
    label: "Manage Sections",
    parent: ROUTES.PAGES,
  },
  {
    path: ROUTES.SERVICE_CREATE,
    label: "Create Service",
    parent: ROUTES.SERVICES,
  },
  {
    path: ROUTES.SERVICE_EDIT,
    label: "Edit Service",
    parent: ROUTES.SERVICES,
  },
  {
    path: ROUTES.GALLERY_CATEGORIES,
    label: "Categories",
    parent: ROUTES.GALLERY,
  },
  {
    path: ROUTES.BLOG_CREATE,
    label: "Create Blog",
    parent: ROUTES.BLOGS,
  },
  {
    path: ROUTES.BLOG_EDIT,
    label: "Edit Blog",
    parent: ROUTES.BLOGS,
  },
  {
    path: ROUTES.BLOG_CATEGORIES,
    label: "Categories",
    parent: ROUTES.BLOGS,
  },
  {
    path: ROUTES.ENQUIRY_DETAILS,
    label: "Enquiry Details",
    parent: ROUTES.ENQUIRIES,
  },
  {
    path: ROUTES.CONTACT_DETAILS,
    label: "Contact Details",
    parent: ROUTES.CONTACTS,
  },
  {
    path: ROUTES.PROFILE,
    label: "My Profile",
  },
  {
    path: ROUTES.CHANGE_PASSWORD,
    label: "Change Password",
    parent: ROUTES.PROFILE,
  },
];

function getRouteLabel(path) {
  if (path === ROUTES.PROFILE) {
    return "My Profile";
  }

  return (
    NAVIGATION_ITEMS.find((item) => item.path === path)
      ?.label || "Page"
  );
}

function getBreadcrumbs(pathname) {
  const breadcrumbs = [
    {
      label: "Dashboard",
      path: ROUTES.DASHBOARD,
    },
  ];

  if (pathname === ROUTES.DASHBOARD) {
    return breadcrumbs;
  }

  const matchedRoute = BREADCRUMB_ROUTES.find((route) =>
    matchPath({ path: route.path, end: true }, pathname)
  );

  if (matchedRoute) {
    if (matchedRoute.parent) {
      breadcrumbs.push({
        label: getRouteLabel(matchedRoute.parent),
        path: matchedRoute.parent,
      });
    }

    breadcrumbs.push({
      label: matchedRoute.label,
      path: pathname,
    });

    return breadcrumbs;
  }

  const navigationItem = NAVIGATION_ITEMS.find(
    (item) => item.path === pathname
  );

  breadcrumbs.push({
    label: navigationItem?.label || "Page",
    path: pathname,
  });

  return breadcrumbs;
}

export function AdminBreadcrumb() {
  const { pathname } = useLocation();

  const breadcrumbs = getBreadcrumbs(pathname);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;

          return (
            <Fragment key={item.path}>
              {index > 0 && <BreadcrumbSeparator />}

              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={item.path}>{item.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
