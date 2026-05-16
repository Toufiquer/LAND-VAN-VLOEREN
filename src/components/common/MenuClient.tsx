/*
|-----------------------------------------
| setting up MenuClient for the App
| @author: Toufiquer Rahman<toufiquer.0@gmail.com>
| @copyright: Toufiquer, April, 2026
|-----------------------------------------
*/

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';

type BrandFontSize = 'text-lg' | 'text-xl' | 'text-2xl' | 'text-3xl';
type BrandFontFamily = 'font-sans' | 'font-serif' | 'font-mono';

interface MenuItem {
  id: number;
  name: string;
  path: string;
  iconName?: string;
  imagePath?: string;
  isImagePublish?: boolean;
  isIconPublish?: boolean;
  _id?: string;
  children?: MenuItem[];
}

interface BrandConfiguration {
  brandName: string;
  logoUrl: string | null;
  textColor: string;
  fontSize: BrandFontSize;
  fontFamily: BrandFontFamily;
  menuTextColor: string;
  menuFontSize: BrandFontSize;
  menuFontFamily: BrandFontFamily;
  menuBackgroundColor: string;
  backgroundTransparent: number;
  menuSticky: boolean;
}

interface MenuClientProps {
  initialBrandConfig: BrandConfiguration;
  initialMenuItems: MenuItem[];
}

const DEMO_LOGO = 'https://cobble.themerex.net/wp-content/uploads/2023/08/logo-brown.png';
const DEMO_LOGO_INVERSE = 'https://cobble.themerex.net/wp-content/uploads/2023/08/logo-brown-inverse.png';

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
);

const DesktopSubMenu = ({ items, pathname, nested = false }: { items: MenuItem[]; pathname: string; nested?: boolean }) => (
  <ul className={nested ? 'sub-dropdown' : 'dropdown'}>
    {items.map(item => {
      const hasChildren = !!item.children?.length;

      return (
        <li key={item._id || item.id} style={hasChildren ? { position: 'relative' } : undefined}>
          <Link href={item.path} className={pathname === item.path ? 'active-sub' : undefined}>
            {item.name}
          </Link>
          {hasChildren ? <DesktopSubMenu items={item.children || []} pathname={pathname} nested /> : null}
        </li>
      );
    })}
  </ul>
);

const MobileMenuItem = ({
  item,
  pathname,
  openKey,
  setOpenKey,
  onNavigate,
}: {
  item: MenuItem;
  pathname: string;
  openKey: string | null;
  setOpenKey: (key: string | null) => void;
  onNavigate: () => void;
}) => {
  const key = String(item._id || item.id);
  const hasChildren = !!item.children?.length;
  const isOpen = openKey === key;

  return (
    <div className="mobile-nav-item">
      <div className="mobile-nav-row">
        <Link href={item.path} className={pathname === item.path ? 'active-page' : undefined} onClick={onNavigate}>
          {item.name}
        </Link>
        {hasChildren ? (
          <button
            type="button"
            className={`mobile-toggle ${isOpen ? 'open' : ''}`}
            aria-label={`Open/sluit ${item.name} submenu`}
            onClick={() => setOpenKey(isOpen ? null : key)}
          >
            &#8964;
          </button>
        ) : null}
      </div>
      {hasChildren ? (
        <div className={`mobile-sub ${isOpen ? 'open' : ''}`}>
          {item.children?.map(child => (
            <Link key={child._id || child.id} href={child.path} className={pathname === child.path ? 'active-sub' : undefined} onClick={onNavigate}>
              {child.name}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
};

const MenuClient: React.FC<MenuClientProps> = ({ initialBrandConfig, initialMenuItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [brandConfig, setBrandConfig] = useState<BrandConfiguration>(initialBrandConfig);
  const pathname = usePathname();

  const logoUrl = useMemo(() => brandConfig.logoUrl || DEMO_LOGO, [brandConfig.logoUrl]);
  const inverseLogoUrl = useMemo(() => brandConfig.logoUrl || DEMO_LOGO_INVERSE, [brandConfig.logoUrl]);

  useEffect(() => {
    const fetchBrandSettings = async () => {
      try {
        const response = await fetch('/api/brand-settings', { cache: 'no-store' });
        if (response.ok) {
          const data = await response.json();
          if (data) setBrandConfig(prev => ({ ...prev, ...data }));
        }
      } catch (error) {
        console.error('Update fetch error', error);
      }
    };

    const handleUpdate = () => fetchBrandSettings();
    window.addEventListener('brand-settings-updated', handleUpdate);
    fetchBrandSettings();

    return () => window.removeEventListener('brand-settings-updated', handleUpdate);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const header = document.getElementById('header');
    const updateShadow = () => {
      if (!header) return;
      header.style.boxShadow = window.scrollY > 60 ? '0 4px 24px rgba(0,0,0,0.12)' : '0 2px 12px rgba(0,0,0,0.06)';
    };

    updateShadow();
    window.addEventListener('scroll', updateShadow);
    return () => window.removeEventListener('scroll', updateShadow);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
    setOpenKey(null);
  };

  return (
    <>
      <style>{`
        :root {
          --brown: #8b6914;
          --brown-dark: #6b4f0e;
          --brown-light: #c4933f;
          --cream: #f8f3ec;
          --dark: #1a1a1a;
          --border: #e8e0d5;
          --white: #ffffff;
          --transition: 0.3s ease;
          --radius: 4px;
        }
        .skip-link {
          position: absolute;
          top: -100px;
          left: 0;
          background: var(--brown);
          color: #fff;
          padding: 8px 16px;
          z-index: 9999;
          transition: top 0.3s;
        }
        .skip-link:focus {
          top: 0;
        }
        #header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: var(--white);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
          transition: background var(--transition);
        }
        .header-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
          gap: 24px;
        }
        .logo {
          flex-shrink: 0;
        }
        .logo img {
          height:120px;
          width: auto;
          display: block;
          transition: transform var(--transition);
        }
        .logo:hover img {
          transform: scale(1.04);
        }
        .desktop-nav {
          flex: 1;
          display: flex;
          justify-content: center;
        }
        .nav-list {
          display: flex;
          align-items: center;
          gap: 0;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-list > li {
          position: relative;
        }
        .nav-list > li > a {
          display: block;
          padding: 28px 16px;
          font-size: 14px;
          font-weight: 500;
          color: var(--dark);
          letter-spacing: 0.02em;
          transition: color var(--transition);
          white-space: nowrap;
          text-decoration: none;
        }
        .nav-list > li > a:hover,
        .nav-list > li.active > a {
          color: var(--brown);
        }
        .dropdown {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 220px;
          background: var(--white);
          border: 1px solid var(--border);
          border-top: 3px solid var(--brown);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          z-index: 200;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-list > li:hover .dropdown {
          display: block;
        }
        .dropdown li a {
          display: block;
          padding: 11px 20px;
          font-size: 13.5px;
          color: var(--dark);
          border-bottom: 1px solid #f0ebe3;
          transition:
            background var(--transition),
            color var(--transition),
            padding-left var(--transition);
          text-decoration: none;
          white-space: nowrap;
        }
        .dropdown li:last-child a {
          border-bottom: none;
        }
        .dropdown li a:hover,
        .dropdown li a.active-sub {
          background: var(--cream);
          color: var(--brown);
          padding-left: 28px;
        }
        .dropdown .sub-dropdown {
          display: none;
          position: absolute;
          left: 100%;
          top: 0;
          min-width: 200px;
          background: var(--white);
          border: 1px solid var(--border);
          border-top: 3px solid var(--brown);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .dropdown li:hover .sub-dropdown {
          display: block;
        }
        .dropdown li:has(.sub-dropdown) > a::after {
          content: ' ›';
          float: right;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .cart-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--dark);
          cursor: pointer;
          transition: color var(--transition);
        }
        .cart-btn:hover {
          color: var(--brown);
        }
        .cart-btn svg {
          width: 20px;
          height: 20px;
        }
        .cart-count {
          background: var(--brown);
          color: #fff;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          font-size: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .btn-talk {
          background: var(--brown);
          color: #fff;
          padding: 11px 24px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          border-radius: var(--radius);
          transition:
            background var(--transition),
            transform var(--transition);
          text-decoration: none;
          white-space: nowrap;
        }
        .btn-talk:hover {
          background: var(--brown-dark);
          transform: translateY(-1px);
        }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 4px;
          background: none;
          border: none;
        }
        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--dark);
          transition: all var(--transition);
          border-radius: 2px;
        }
        .mobile-menu {
          position: fixed;
          top: 0;
          left: -100%;
          width: 300px;
          height: 100vh;
          background: var(--dark);
          z-index: 2000;
          padding: 0;
          transition: left 0.35s ease;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }
        .mobile-menu.open {
          left: 0;
        }
        .mobile-menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.55);
          z-index: 1999;
          display: none;
          cursor: pointer;
        }
        .mobile-menu-overlay.open {
          display: block;
        }
        .mobile-menu-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          flex-shrink: 0;
        }
        .mobile-menu-header img {
          height: 40px;
          width: auto;
          display: block;
        }
        .mobile-close {
          background: none;
          border: none;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: background var(--transition);
        }
        .mobile-close:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .mobile-nav {
          flex: 1;
          overflow-y: auto;
          display: block;
        }
        .mobile-nav-item {
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .mobile-nav-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0;
        }
        .mobile-nav-row > a {
          display: block;
          flex: 1;
          padding: 15px 24px;
          color: rgba(255, 255, 255, 0.85);
          font-size: 15px;
          font-weight: 500;
          transition: color var(--transition);
          text-decoration: none;
        }
        .mobile-nav-row > a:hover,
        .mobile-nav-row > a.active-page {
          color: var(--brown-light);
        }
        .mobile-toggle {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.5);
          font-size: 18px;
          padding: 15px 20px 15px 8px;
          cursor: pointer;
          transition:
            color var(--transition),
            transform var(--transition);
          line-height: 1;
        }
        .mobile-toggle.open {
          transform: rotate(180deg);
          color: var(--brown-light);
        }
        .mobile-sub {
          display: none;
          background: rgba(0, 0, 0, 0.25);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .mobile-sub.open {
          display: block;
        }
        .mobile-sub a {
          display: block;
          padding: 11px 24px 11px 38px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.55);
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          transition:
            color var(--transition),
            padding-left var(--transition);
          text-decoration: none;
        }
        .mobile-sub a:last-child {
          border-bottom: none;
        }
        .mobile-sub a:hover,
        .mobile-sub a.active-sub {
          color: var(--brown-light);
          padding-left: 46px;
        }
        .mobile-menu-footer {
          flex-shrink: 0;
          padding: 20px 24px 32px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: rgba(0, 0, 0, 0.2);
        }
        .mobile-cart-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 18px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: var(--radius);
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          font-weight: 500;
          transition: background var(--transition);
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .mobile-cart-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .mobile-cart-btn svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }
        .mobile-cart-count {
          margin-left: auto;
          background: var(--brown);
          color: #fff;
          border-radius: 50px;
          padding: 2px 8px;
          font-size: 11px;
          font-weight: 700;
        }
        .mobile-talk-btn {
          display: block;
          text-align: center;
          background: var(--brown);
          color: #fff;
          padding: 15px 24px;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          border-radius: var(--radius);
          text-decoration: none;
        }
        .mobile-talk-btn:hover {
          background: var(--brown-dark);
        }
        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }
          .hamburger {
            display: flex;
          }
          .header-inner {
            padding: 0 20px;
          }
          .cart-btn {
            display: none !important;
          }
          .btn-talk {
            display: none !important;
          }
        }
      `}</style>

      <a className="skip-link" href="#content">
        Ga naar inhoud
      </a>
      <a className="skip-link" href="#footer">
        Ga naar footer
      </a>

      <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`} id="menuOverlay" onClick={closeMenu}></div>

      <div className={`mobile-menu ${isOpen ? 'open' : ''}`} id="mobileMenu" role="dialog" aria-modal="true" aria-label="Navigatiemenu">
        <div className="mobile-menu-header">
          <Image height={400} width={400} src={inverseLogoUrl} alt={brandConfig.brandName || 'LAND-VAN-VLOEREN'} />
          <button className="mobile-close" id="mobileCloseBtn" aria-label="Menu sluiten" onClick={closeMenu}>
            x
          </button>
        </div>

        <nav className="mobile-nav" aria-label="Mobiele navigatie">
          {initialMenuItems.map(item => (
            <MobileMenuItem key={item._id || item.id} item={item} pathname={pathname} openKey={openKey} setOpenKey={setOpenKey} onNavigate={closeMenu} />
          ))}
        </nav>

        <div className="mobile-menu-footer">
          <div className="mobile-cart-btn" role="button" tabIndex={0} aria-label="Bekijk winkelwagen, 0 artikelen">
            <CartIcon />
            <span>0 artikelen - €0,00</span>
            <span className="mobile-cart-count">0</span>
          </div>
          <Link href="/contact" className="mobile-talk-btn" onClick={closeMenu}>
            Neem contact op
          </Link>
        </div>
      </div>

      <header id="header" className="overflow-hidden">
        <div className="header-inner">
          <Link href="/" className="logo">
            <Image height={600} width={600} src={logoUrl} alt={brandConfig.brandName || 'LAND-VAN-VLOEREN'} />
          </Link>

          <nav className="desktop-nav">
            <ul className="nav-list">
              {initialMenuItems.map(item => {
                const hasChildren = !!item.children?.length;
                return (
                  <li key={item._id || item.id} className={pathname === item.path ? 'active' : undefined}>
                    <Link href={item.path}>{item.name}</Link>
                    {hasChildren ? <DesktopSubMenu items={item.children || []} pathname={pathname} /> : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <div className="cart-btn">
              <CartIcon />
              <span>0 artikelen</span>
              <div className="cart-count">0</div>
            </div>
            <Link href="/contact" className="btn-talk">
              Neem contact op
            </Link>
            <button
              type="button"
              className="hamburger"
              id="hamburgerBtn"
              aria-label="Menu openen"
              aria-expanded={isOpen}
              aria-controls="mobileMenu"
              onClick={() => setIsOpen(true)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default MenuClient;
