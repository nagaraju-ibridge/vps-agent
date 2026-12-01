import homepageData from '../data/homepage.json';
import type { HomepageData } from '../types/store';
import { HeroSlideshow } from '../components/sections/HeroSlideshow';
import { FeaturedCollections } from '../components/sections/FeaturedCollections';
import { ScrollingContent } from '../components/sections/ScrollingContent';
import { CollectionList } from '../components/sections/CollectionList';
import { IdentityShowcase } from '../components/sections/IdentityShowcase';
import { SareeSpotlightCarousel } from '../components/sections/SareeSpotlightCarousel';
import {
  FooterBannerSection,
  ImageWithTextOverlaySection,
  LogoListSection,
  MediaGridSection,
  ShopTheLookSection,
  TextWithIconsSection,
} from '../components/sections/EditorialSections';

const data = homepageData as HomepageData;

export function HomePage() {
  return (
    <div>
      <HeroSlideshow slides={data.slides} />

      <SareeSpotlightCarousel />

      {data.featuredCollections[0] && (
        <FeaturedCollections section={data.featuredCollections[0]} />
      )}

      <ScrollingContent items={data.scrollingItems} />

      <IdentityShowcase />

      <div id="elegantly-yours">
        {data.collectionListSections[0] && (
          <CollectionList section={data.collectionListSections[0]} />
        )}
      </div>

      {data.featuredCollections[1] && (
        <FeaturedCollections section={data.featuredCollections[1]} />
      )}

      <MediaGridSection />
      <ImageWithTextOverlaySection />
      <LogoListSection />

      {data.featuredCollections[2] && (
        <FeaturedCollections section={data.featuredCollections[2]} />
      )}

      <ShopTheLookSection />

      {data.collectionListSections.slice(1).map((sec) => (
        <CollectionList key={sec.id} section={sec} />
      ))}

      <TextWithIconsSection />
      <FooterBannerSection />
    </div>
  );
}
