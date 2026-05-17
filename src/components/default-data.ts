import { defaultDataFooter1 } from '@/components/all-footer/footer-1/data';

const defaultFooterContent = {
  ...defaultDataFooter1,
  logoUrl: '',
  designerName: 'LAND-VAN-VLOEREN',
  designerLink: '#',
};

const defaultFooterData = {
  _id: '6a078dcebbdff9d711e5c3c3',
  name: 'M Footer',
  disabledPaths: [],
  isEnabled: true,
  createdAt: '2026-05-15T21:19:10.146Z',
  updatedAt: '2026-05-15T21:19:13.307Z',
  __v: 0,
  data: {
    templateKey: 'footer-uid-1',
    content: JSON.stringify(defaultFooterContent),
  },
};

const defaultMenuData = [
  {
    id: 1778878434555932,
    name: 'Startpagina',
    path: '/',
    imagePath: '',
    isImagePublish: false,
    isIconPublish: false,
    iconName: 'Menu',
    _id: '6a0788f2916a85d14590a48d',
    children: [],
  },
  {
    id: 1778878233727512,
    name: 'Over ons',
    path: '/about',
    imagePath: '',
    isImagePublish: false,
    isIconPublish: false,
    iconName: 'Menu',
    _id: '6a0788f2916a85d14590a48e',
    children: [],
  },
  {
    id: 1778878225143659,
    name: 'Contact',
    path: '/contact',
    imagePath: '',
    isImagePublish: false,
    isIconPublish: false,
    iconName: 'Menu',
    _id: '6a0788f2916a85d14590a48f',
    children: [],
  },
];

export { defaultFooterData, defaultMenuData };
