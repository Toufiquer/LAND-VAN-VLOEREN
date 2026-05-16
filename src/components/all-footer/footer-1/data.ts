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
  logoWidth: 140,
  tagline: 'We are a premium flooring company with over 18 years of experience delivering beautiful, durable, and sustainable flooring solutions.',
  quickLinks: [
    { id: 1, title: 'Home', link: '#' },
    { id: 2, title: 'About Us', link: '#' },
    { id: 3, title: 'Our Services', link: '#' },
    { id: 4, title: 'Portfolio', link: '#' },
    { id: 5, title: 'Blog', link: '#' },
    { id: 6, title: 'Shop', link: '#' },
  ],
  serviceLinks: [
    { id: 1, title: 'Hardwood Flooring', link: '#' },
    { id: 2, title: 'Parquet Flooring', link: '#' },
    { id: 3, title: 'Laminate Flooring', link: '#' },
    { id: 4, title: 'Tile Installation', link: '#' },
    { id: 5, title: 'Floor Refinishing', link: '#' },
  ],
  footerNavLinks: [
    { id: 1, title: 'Privacy Policy', link: '#' },
    { id: 2, title: 'Terms of Service', link: '#' },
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
  copyrightText: 'LAND-VAN-VLOEREN. All rights reserved.',
  designerName: 'ThemeRex',
  designerLink: 'https://themerex.net/',
};
