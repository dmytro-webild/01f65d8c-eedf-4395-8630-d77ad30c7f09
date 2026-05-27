"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Heart, Users, Wine } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="solid"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Collection",
          id: "#products",
        },
        {
          name: "Our Story",
          id: "#about",
        },
        {
          name: "Experience",
          id: "#features",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
        {
          name: "Visit",
          id: "#contact",
        },
      ]}
      brandName="Perfect Pour"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "downward-rays-static",
      }}
      logoText="Perfect Pour Craft Beer & Wine"
      description="Rare finds. Local favorites. Expert recommendations. Thousands of bottles curated for people who truly love craft."
      buttons={[
        {
          text: "Explore the Collection",
          href: "#products",
        },
        {
          text: "Visit the Shop",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/composition-with-tasty-american-beer_23-2148907631.jpg"
      videoSrc="http://img.b2bpic.net/free-photo/close-up-beer-glass-with-froth_107420-65351.jpg"
      imageAlt="Cinematic shot of craft beer bottles and taps with warm lighting"
      videoAriaLabel="Background video of craft beer pours and bottles"
      mediaAnimation="none"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "rare-release",
          name: "Rare Releases",
          price: "Starting at $18",
          imageSrc: "http://img.b2bpic.net/free-photo/group-black-beer-bottles_23-2148098756.jpg",
          imageAlt: "Rare barrel-aged stout bottle",
        },
        {
          id: "ohio-favorites",
          name: "Ohio Favorites",
          price: "Starting at $6",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-st-patrick-s-day-beer_23-2151930793.jpg",
          imageAlt: "Vibrant Ohio craft beer can",
        },
        {
          id: "imported-gems",
          name: "Imported Gems",
          price: "Starting at $10",
          imageSrc: "http://img.b2bpic.net/free-photo/beer-bottles-standing-row_23-2148306085.jpg",
          imageAlt: "Elegant imported stout bottle",
        },
        {
          id: "fine-wines",
          name: "Fine Wine Selection",
          price: "Starting at $25",
          imageSrc: "http://img.b2bpic.net/free-photo/corkscrew-corks-near-bottles-wineglass_23-2147764839.jpg",
          imageAlt: "Sophisticated bottle of red wine",
        },
        {
          id: "mix-match",
          name: "Build Your Own 6-Pack",
          price: "Custom Pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-view-alcoholic-bottles-wooden-surface_23-2147952024.jpg",
          imageAlt: "Assortment of craft beer singles",
        },
        {
          id: "staff-picks",
          name: "Staff Picks",
          price: "Curated Daily",
          imageSrc: "http://img.b2bpic.net/free-photo/christmas-beer-bottles-assortment_23-2149757161.jpg",
          imageAlt: "Unique craft beer bottle with staff pick tag",
        },
      ]}
      title="Every Shelf Holds a New Discovery"
      description="From rare barrel-aged finds to local Ohio favorites, our curated selection is a beer lover's paradise. Explore unique imports, a dedicated singles wall, and an expansive wine selection."
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Built by People Who Truly Love Craft Beer"
      metrics={[
        {
          icon: Users,
          label: "Years of Experience",
          value: "25+",
        },
        {
          icon: Wine,
          label: "Bottles & Cans",
          value: "5000+",
        },
        {
          icon: Heart,
          label: "Happy Customers",
          value: "Thousands",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "draft-while-shop",
          title: "Draft Pours While You Shop",
          author: "Enjoy a fresh pint",
          description: "Savor a rotating selection of craft beers on tap while you explore our extensive collection and discover new favorites.",
          tags: [
            "In-Store",
            "Relax",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/indian-bearded-tattooed-hipster-male-manufacturer-presenting-craft-beer-microbrewery_613910-13773.jpg",
          imageAlt: "Hand holding a craft beer glass under a tap",
        },
        {
          id: "tasting-events",
          title: "Exclusive Tasting Events",
          author: "Discover new flavors",
          description: "Join our weekly tasting events featuring rare releases, local breweries, and guided sessions by industry experts.",
          tags: [
            "Community",
            "Education",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/three-friends-making-toast_23-2147680748.jpg",
          imageAlt: "Group of people at a craft beer tasting event",
        },
        {
          id: "expert-guidance",
          title: "Expert Staff Recommendations",
          author: "Your personal beer guide",
          description: "Our passionate and knowledgeable team is always on hand to offer personalized recommendations tailored to your taste.",
          tags: [
            "Personalized",
            "Knowledge",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-choosing-wine-grocery-store_23-2148216095.jpg",
          imageAlt: "Friendly staff member pointing to a beer on a shelf",
        },
        {
          id: "dog-friendly",
          title: "Friendly Local Charm",
          author: "Bring your furry friend",
          description: "We pride ourselves on being a welcoming, dog-friendly neighborhood spot where everyone feels at home.",
          tags: [
            "Local",
            "Welcoming",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-working-beer-factory_23-2150573924.jpg",
          imageAlt: "A dog comfortably sitting inside the shop",
        },
      ]}
      title="The Perfect Pour Experience"
      description="More than a store, it's a destination. Enjoy a draft while you browse, join our Friday tasting events, and let our passionate team guide you to your next favorite pour."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "@CraftBeerLover",
          testimonial: "The curated selection at Perfect Pour is truly unmatched in Central Ohio. Every visit is a new discovery!",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-male-bartender-front-table-with-drinks-shakers-yellow-wall-night-alcohol-male-club-bar-drink_140725-121593.jpg",
          imageAlt: "Sarah Johnson, satisfied customer",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "@RareFindsHunter",
          testimonial: "This place is a hidden gem for craft beer enthusiasts. They either have it, or they can get it. Fantastic!",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-celebrating-st-patrick-s-day_23-2151930780.jpg",
          imageAlt: "Michael Chen, rare beer hunter",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "@WineAndBeerFan",
          testimonial: "Not only incredible beer, but also a fantastic wine selection! The staff's recommendations are always spot on.",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-hipster-dressed-leather-jacket-eating-vegan-burger_613910-16411.jpg",
          imageAlt: "Emily Rodriguez, wine and beer fan",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "@LocalOhioBeer",
          testimonial: "The best customer service experience in any store. Passionate owners and a real community vibe. My beer lovers' paradise!",
          imageSrc: "http://img.b2bpic.net/free-photo/cute-young-woman-with-coffee-terrace-cafe_624325-938.jpg",
          imageAlt: "David Kim, local Ohio beer enthusiast",
        },
        {
          id: "5",
          name: "Jessica Lee",
          handle: "@TaproomRegular",
          testimonial: "Love that you can enjoy a draft while browsing. It's the perfect way to spend an afternoon. Always friendly faces!",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-young-girl-with-coffee-cup_23-2148773525.jpg",
          imageAlt: "Jessica Lee, regular customer",
        },
        {
          id: "6",
          name: "Ryan Miller",
          handle: "@DiscoverCraft",
          testimonial: "Perfect Pour makes every visit an adventure. Rare releases and amazing tasting events. Highly recommend!",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-holding-beer_23-2147680740.jpg",
          imageAlt: "Ryan Miller, craft beer discoverer",
        },
      ]}
      title="What Our Community Says"
      description="Don't just take our word for it. Our patrons consistently rave about the unmatched selection, knowledgeable staff, and welcoming atmosphere that makes Perfect Pour a true hidden gem."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "BrewDog",
        "Rhinegeist",
        "Fat Head's Brewery",
        "Jackie O's Brewery",
        "Seventh Son",
        "Columbus Brewing Co.",
        "MadTree Brewing",
        "Platform Beer Co.",
      ]}
      title="Proudly Featuring the Best in Craft"
      description="From Ohio's innovative breweries to world-renowned labels, our selection showcases the finest in craft beer and wine. Discover new favorites and timeless classics."
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Visit Our Shop & Join the Club"
      description="Step into Columbus' hidden gem. We're open daily to help you find your next perfect pour. Sign up for our VIP club to get first access to rare drops, tasting events, and exclusive arrivals. Find us at 123 Craft Beer Lane, Columbus, OH, 43201. Open Mon-Sat 11 AM - 9 PM, Sun 12 PM - 6 PM."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Questions or special requests? (Optional)",
        rows: 3,
        required: false,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/long-shot-smiley-students-chatting_23-2149647060.jpg"
      imageAlt="Exterior view of Perfect Pour Craft Beer & Wine storefront at night"
      mediaAnimation="none"
      mediaPosition="left"
      buttonText="Join the Club & Get Directions"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Perfect Pour"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
