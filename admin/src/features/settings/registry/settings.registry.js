import {
  generalSchema,
  brandingSchema,
  contactSchema,
  officeSchema,
  socialSchema,
  headerSchema,
  footerSchema,
  seoSchema,
  legalSchema,
  configurationSchema,
} from "../schemas/settings.schema";

import { GeneralFields } from
  "../components/fields/GeneralFields";

import { BrandingFields } from
  "../components/fields/BrandingFields";

import { ContactFields } from
  "../components/fields/ContactFields";

import { OfficeFields } from
  "../components/fields/OfficeFields";

import { SocialFields } from
  "../components/fields/SocialFields";

import { HeaderFields } from
  "../components/fields/HeaderFields";

import { FooterFields } from
  "../components/fields/FooterFields";

import { SEOFields } from
  "../components/fields/SEOFields";

import { LegalFields } from
  "../components/fields/LegalFields";

import { ConfigurationFields } from
  "../components/fields/ConfigurationFields";

export const SETTINGS_REGISTRY = {
  general: {
    schema: generalSchema,
    Component: GeneralFields,
  },

  branding: {
    schema: brandingSchema,
    Component: BrandingFields,
  },

  contact: {
    schema: contactSchema,
    Component: ContactFields,
  },

  office: {
    schema: officeSchema,
    Component: OfficeFields,
  },

  social: {
    schema: socialSchema,
    Component: SocialFields,
  },

  header: {
    schema: headerSchema,
    Component: HeaderFields,
  },

  footer: {
    schema: footerSchema,
    Component: FooterFields,
  },

  seo: {
    schema: seoSchema,
    Component: SEOFields,
  },

  legal: {
    schema: legalSchema,
    Component: LegalFields,
  },

  configuration: {
    schema: configurationSchema,
    Component: ConfigurationFields,
  },
};
