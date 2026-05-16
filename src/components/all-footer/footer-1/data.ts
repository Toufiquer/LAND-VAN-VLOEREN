/*
|-----------------------------------------
| setting up Data for the App
| @author: Toufiquer Rahman<toufiquer.0@gmail.com>
| @copyright: Toufiquer, April, 2026
|-----------------------------------------
*/

export interface QuickLink {
  id: number;
  title: string;
  link: string;
}

export interface FooterNavLink {
  id: number;
  title: string;
  link: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  link: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
}

export interface IFooter1Data {
  brandName: string;
  logoUrl: string;
  logoWidth: number;
  tagline: string;
  quickLinks: QuickLink[];
  serviceLinks: QuickLink[];
  footerNavLinks: FooterNavLink[];
  contactInfo: ContactInfo;
  socialLinks: SocialLink[];
  copyrightText: string;
  designerName: string;
  designerLink: string;
}

export const defaultDataFooter1: IFooter1Data = {
  brandName: 'LAND-VAN-VLOEREN',
  logoUrl: 'https://cobble.themerex.net/wp-content/uploads/2023/08/logo-brown-inverse.png',
  logoWidth: 160,
  tagline: 'Wij zijn een premium vloerenbedrijf met meer dan 18 jaar ervaring in mooie, duurzame en milieubewuste vloeroplossingen.',
  quickLinks: [
    { id: 1, title: 'Startpagina', link: '#' },
    { id: 2, title: 'Over ons', link: '#' },
    { id: 3, title: 'Onze diensten', link: '#' },
    { id: 4, title: 'Portfolio', link: '#' },
    { id: 5, title: 'Blog', link: '#' },
    { id: 6, title: 'Winkel', link: '#' },
  ],
  serviceLinks: [
    { id: 1, title: 'Hardhouten vloeren', link: '#' },
    { id: 2, title: 'Parketvloeren', link: '#' },
    { id: 3, title: 'Laminaatvloeren', link: '#' },
    { id: 4, title: 'Tegels plaatsen', link: '#' },
    { id: 5, title: 'Vloer renovatie', link: '#' },
  ],
  footerNavLinks: [
    { id: 1, title: 'Privacybeleid', link: '#' },
    { id: 2, title: 'Servicevoorwaarden', link: '#' },
    { id: 3, title: 'Sitemap', link: '#' },
  ],
  contactInfo: {
    address: '123 Wood Street, Floor City, CA 90210',
    phone: '+1 (800) 555-0199',
    email: 'info@website.com',
  },
  socialLinks: [
    { id: 1, platform: 'Facebook', link: '#' },
    { id: 2, platform: 'Twitter', link: '#' },
    { id: 3, platform: 'Dribbble', link: '#' },
    { id: 4, platform: 'Instagram', link: '#' },
  ],
  copyrightText: 'LAND-VAN-VLOEREN. Alle rechten voorbehouden.',
  designerName: 'ThemeRex',
  designerLink: 'https://themerex.net/',
};
