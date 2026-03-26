"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import { Crown, Heart, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About Us",
          id: "about",
        },
        {
          name: "Highlights",
          id: "features",
        },
        {
          name: "Packages",
          id: "products",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Kangundo Road Resort"
      button={{
        text: "Book Now",
        href: "#pricing",
      }}
    />
  </div>

  <div id="pricing-1" data-section="pricing-1">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "1",
          badge: "Popular",
          badgeIcon: Heart,
          price: "Ksh 2,500",
          subtitle: "Per Person",
          buttons: [
            {
              text: "Get Day Pass",
              href: "#",
            },
          ],
          features: [
            "Access to main pool & facilities",
            "Complimentary welcome drink",
            "Lunch voucher included",
            "Free Wi-Fi access",
          ],
        },
        {
          id: "2",
          badge: "Best Value",
          badgeIcon: Star,
          price: "Ksh 8,000",
          subtitle: "Per Couple/Night",
          buttons: [
            {
              text: "Book Stay",
              href: "#",
            },
          ],
          features: [
            "Overnight stay in Deluxe Room",
            "All-day pool access",
            "Breakfast & Dinner included",
            "Couple's activity voucher",
            "Late checkout option",
          ],
        },
        {
          id: "3",
          badge: "Exclusive",
          badgeIcon: Crown,
          price: "Ksh 15,000",
          subtitle: "Per Family/Night",
          buttons: [
            {
              text: "Inquire Now",
              href: "#",
            },
          ],
          features: [
            "Spacious Family Suite",
            "Premium pool access",
            "All meals & snacks included",
            "Kids' club activities",
            "Personalized concierge service",
          ],
        },
      ]}
      title="Tailored Packages for Every Escape"
      description="Choose from our exclusive offerings, designed to provide comfort, value, and unforgettable resort experiences. Whether it's a quick day trip or a luxurious overnight stay, we have a plan for you."
    />
  </div>

  <div id="features-2" data-section="features-2">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          label: "Dining",
          title: "Culinary Delights",
          items: [
            "Breakfast, Lunch, Dinner options",
            "Snacks and light bites available",
            "Variety of non-alcoholic beverages",
            "Special dietary requests accommodated",
          ],
          buttons: [
            {
              text: "View Menu",
              href: "#menu",
            },
          ],
        },
        {
          id: "2",
          label: "Activities",
          title: "Resort Fun & Relaxation",
          items: [
            "Adult & kids' swimming pools",
            "Kids' play area & supervision",
            "Garden walks & nature trails",
            "Evening entertainment (select nights)",
          ],
          buttons: [
            {
              text: "See Activities",
              href: "#activities",
            },
          ],
        },
        {
          id: "3",
          label: "Services",
          title: "Guest Comfort & Convenience",
          items: [
            "24/7 Front Desk support",
            "Complimentary high-speed Wi-Fi",
            "Ample secure parking",
            "Daily housekeeping",
          ],
          buttons: [
            {
              text: "Contact Support",
              href: "/contact",
            },
          ],
        },
      ]}
      title="What's Included in Your Experience"
      description="Beyond our core packages, every visit to Kangundo Road Resort comes with a promise of comfort, convenience, and a truly enjoyable environment."
    />
  </div>

  <div id="faqs-1" data-section="faqs-1">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What is included in the Day Pass?",
          content: "Our Day Pass grants you full access to our main swimming pool, recreational areas, and includes a complimentary welcome drink and a lunch voucher. Wi-Fi is also provided.",
        },
        {
          id: "2",
          title: "Are there family discounts available?",
          content: "Yes, we offer special family packages and discounts for children. Please refer to our 'Exclusive' package or contact us directly for customized family offers.",
        },
        {
          id: "3",
          title: "Can I cancel or modify my booking?",
          content: "Cancellation and modification policies vary by package type. Please check the terms and conditions specific to your booking or reach out to our reservations team for assistance.",
        },
        {
          id: "4",
          title: "Do you accommodate corporate events or large groups?",
          content: "Absolutely! We have dedicated event spaces and can tailor packages for corporate retreats, team building, and large group gatherings. Please contact our events team for a personalized quote.",
        },
      ]}
      title="Common Questions About Our Packages"
      description="Find answers to frequently asked questions about booking, amenities, and resort policies."
    />
  </div>

  <div id="contact-cta-1" data-section="contact-cta-1">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Ready to Book?"
      title="Plan Your Ultimate Getaway Today"
      description="Don't miss out on the perfect escape. Reach out to our friendly team to customize your package or make a reservation."
      buttons={[
        {
          text: "Book Now",
          href: "/pricing",
        },
        {
          text: "Inquire Further",
          href: "/contact",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "About Us",
              href: "/about",
            },
            {
              label: "Rooms & Suites",
              href: "#rooms",
            },
            {
              label: "Dining",
              href: "#dining",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "/contact",
            },
            {
              label: "FAQs",
              href: "/contact#faqs",
            },
            {
              label: "Book Now",
              href: "/pricing",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#privacy",
            },
            {
              label: "Terms of Service",
              href: "#terms",
            },
          ],
        },
      ]}
      logoText="Kangundo Road Resort"
      copyrightText="© 2024 Kangundo Road Resort. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
