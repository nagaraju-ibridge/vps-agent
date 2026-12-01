export interface Product {
  handle: string;
  title: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  badge: string | null;
  collectionHandles: string[];
}

export interface Collection {
  handle: string;
  title: string;
  image: string | null;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  children: NavLink[];
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export interface NavigationData {
  announcements: string[];
  logo: string | null;
  navItems: NavItem[];
  footerColumns: FooterColumn[];
  footerAbout: {
    heading: string;
    text: string;
  };
}

export interface SlideItem {
  desktopImage: string | null;
  mobileImage: string | null;
  subheading: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface FeaturedCollectionSection {
  id: string;
  heading: string;
  subheading: string;
  viewAllHref: string;
  productHandles: string[];
}

export interface CollectionCardItem {
  title: string;
  href: string;
  image: string | null;
}

export interface CollectionListSection {
  id: string;
  heading: string;
  cards: CollectionCardItem[];
}

export interface HomepageData {
  slides: SlideItem[];
  featuredCollections: FeaturedCollectionSection[];
  scrollingItems: string[];
  collectionListSections: CollectionListSection[];
  mediaGridItems: { image: string; title: string; href: string }[];
  imageWithTextOverlay: {
    desktopImage: string | null;
    mobileImage: string | null;
    subheading: string;
    heading: string;
    text: string;
    ctaLabel: string;
    ctaHref: string;
  } | null;
  logoList: { image: string; alt: string }[];
  imagesWithTextScroll: {
    images: string[];
    items: { heading: string; text: string }[];
  } | null;
  shopTheLook: {
    heading: string;
    lookImage: string | null;
    productHandles: string[];
  } | null;
  textWithIcons: { heading: string; text: string }[];
  footerBanner: {
    image: string | null;
    heading: string;
    text: string;
    ctaLabel: string;
    ctaHref: string;
  } | null;
}

export interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}
