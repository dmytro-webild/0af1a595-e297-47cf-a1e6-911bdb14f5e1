"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { MessageCircle, Sparkles, Sun, Users } from "lucide-react";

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

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="Your Next {viral chill spot} in Nairobi"
      description="Escape to Kangundo Road Resort for an unforgettable blend of affordable luxury and vibrant relaxation. Perfect for weekend getaways, family fun, or capturing those perfect Instagram moments."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-asian-woman-relax-smile-happy-around-swimming-pool-hotel-resort_74190-8866.jpg",
          imageAlt: "Resort swimming pool with guests",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/sandwiches-fruits-dry-fruits-plate-wooden-table_23-2147942207.jpg",
          imageAlt: "Delicious resort breakfast spread",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-swimwear-relaxing-sun-lounger-near-poolside-backyard_107420-9808.jpg",
          imageAlt: "Chill resort lounge area",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-couple-spend-time-home_1157-30977.jpg",
          imageAlt: "Couple relaxing by the pool",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-couple-smiling-speaking-drinking-cocktails-sitting-near-swimming-pool_176420-3963.jpg",
          imageAlt: "Family having fun in the pool",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/contemplated-young-woman-sitting-restaurant-table-with-digital-tablet-cellphone-diary_23-2147936104.jpg",
          imageAlt: "Resort outdoor bar with cocktails",
        },
      ]}
      tag="Rated 4.1 Stars!"
      buttons={[
        {
          text: "Book Your Stay",
          href: "#pricing",
        },
        {
          text: "WhatsApp Us",
          href: "https://wa.me/yourresortnumber",
        },
      ]}
      carouselPosition="right"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Your Affordable Luxury Escape"
      description="Nestled conveniently along Kangundo Road, our resort offers a serene oasis in Nairobi. With a stellar 4.1-star rating from over 300 reviews, guests rave about our exceptional customer service, pristine swimming pool, and delightful culinary experiences. We're dedicated to transforming your stay into a memorable 'affordable luxury chill destination', blending physical comfort with digital convenience."
      buttons={[
        {
          text: "Discover More",
          href: "/about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/empty-chair-around-swimming-pool-hotel-resort-leisure-travel_74190-8557.jpg?_wi=1"
      imageAlt="Modern exterior of Kangundo Road Resort"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "customer-service",
          title: "Exceptional Customer Service",
          tags: [
            "Friendly Staff",
            "Personalized Care",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-lying-bed_1150-8836.jpg?_wi=1",
          imageAlt: "Friendly resort staff assisting guests",
        },
        {
          id: "clean-pool",
          title: "Sparkling Clean Pool",
          tags: [
            "Pristine Water",
            "Relaxing Swims",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-composition-spa-bath-concept_23-2148094093.jpg?_wi=1",
          imageAlt: "Crystal clear swimming pool at the resort",
        },
        {
          id: "food-experience",
          title: "Strong Breakfast & Food Experience",
          tags: [
            "Delicious Meals",
            "Varied Menu",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/putting-piece-meat-steak-into-another-persons-plate-with-salad_114579-3687.jpg?_wi=1",
          imageAlt: "Gourmet resort meal presentation",
        },
        {
          id: "chill-environment",
          title: "Unmatched Chill Environment",
          tags: [
            "Relaxing Ambiance",
            "Serene Spaces",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-by-poolside-wiht-mountain-view_53876-14438.jpg?_wi=1",
          imageAlt: "Peaceful outdoor lounge area at the resort",
        },
      ]}
      title="Experience Our Signature Highlights"
      description="From our renowned hospitality to the refreshing aquatic experience, discover what makes Kangundo Road Resort Nairobi's go-to chill spot."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "standard-room",
          name: "Comfort Room Stay",
          price: "KSh 8,500/night",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-modern-comfortable-hotel-room_1232-1823.jpg",
          imageAlt: "Comfortable resort room",
        },
        {
          id: "day-pass",
          name: "Pool Day Pass",
          price: "KSh 1,500/day",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-relaxes-swimming-pool_74190-14443.jpg",
          imageAlt: "People enjoying resort pool day",
        },
        {
          id: "event-package",
          name: "Small Event Package",
          price: "KSh 25,000+",
          imageSrc: "http://img.b2bpic.net/free-photo/view-white-guest-chairs-decorated-ceremonial-archway-open-air-sunny-day_8353-11514.jpg",
          imageAlt: "Small event setup at resort",
        },
      ]}
      title="Our Offerings: Rooms, Day Passes & More"
      description="Choose your perfect experience, from relaxing overnight stays to fun-filled day excursions by the pool. Our flexible options cater to every need."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "day-chill",
          badge: "Popular",
          badgeIcon: Sun,
          price: "KSh 1,500",
          subtitle: "Per Person, Per Day",
          features: [
            "Access to Swimming Pool",
            "Lounge & Garden Access",
            "Digital Menu & Service",
            "Wi-Fi Access",
          ],
        },
        {
          id: "weekend-retreat",
          badge: "Best Value",
          badgeIcon: Sparkles,
          price: "KSh 8,500",
          subtitle: "Per Room, Per Night",
          features: [
            "Overnight Stay in Comfort Room",
            "Complimentary Breakfast",
            "Full Resort Access",
            "Personalized Concierge",
            "WhatsApp Support",
          ],
        },
        {
          id: "group-experience",
          badge: "Group Fun",
          badgeIcon: Users,
          price: "Custom Quote",
          subtitle: "Per Group Package",
          features: [
            "Dedicated Event Space",
            "Custom Food & Drink Menu",
            "Priority Service",
            "Flexible Booking Options",
            "Special VIP Access",
          ],
        },
      ]}
      title="Flexible Packages to Fit Your Vibe"
      description="Whether you're looking for a quick escape or a full resort experience, we have a plan designed for you. Book instantly online or via WhatsApp!"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah W.",
          role: "Weekend Explorer",
          testimonial: "Absolutely loved the chill vibe and the clean pool! The food was amazing, especially breakfast. Definitely coming back!",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-caucasian-man-wearing-summer-hat-flowers-shirt-smiling-happy-outdoors_839833-8950.jpg?_wi=1",
          imageAlt: "Happy female guest",
        },
        {
          id: "2",
          name: "James K.",
          role: "Family Man",
          testimonial: "Perfect spot for a family outing. The kids enjoyed the pool, and the staff were incredibly helpful. Highly recommend!",
          imageSrc: "http://img.b2bpic.net/free-photo/receptionist-elegant-suit-work-with-customer_23-2149714434.jpg?_wi=1",
          imageAlt: "Happy male guest",
        },
        {
          id: "3",
          name: "Amina R.",
          role: "Social Media Creator",
          testimonial: "This place is an Instagrammer's dream! Every corner is picturesque, and the service is top-notch. My followers loved the reels!",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-blond-girl-with-long-hair-is-standing-near-pool-she-holds-her-hands-view-from-back_197531-1208.jpg?_wi=1",
          imageAlt: "Young woman enjoying resort",
        },
        {
          id: "4",
          name: "David & Mary",
          role: "Couple Getaway",
          testimonial: "Our anniversary stay was magical. The serene environment and delicious meals made it truly special. So relaxing!",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-women-resting-beach-while-exercising_23-2148694878.jpg?_wi=1",
          imageAlt: "Happy couple",
        },
        {
          id: "5",
          name: "Brian O.",
          role: "Solo Traveler",
          testimonial: "Came here for some solo relaxation and found exactly that. Great food, peaceful atmosphere, and responsive service via WhatsApp. A true gem!",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-home-enjoying-life_23-2149167740.jpg?_wi=1",
          imageAlt: "Solo traveler",
        },
        {
          id: "6",
          name: "Mercy N.",
          role: "Friend Group Organizer",
          testimonial: "Organized a day pass for my friends and everyone had a blast. The booking was seamless, and the pool party vibes were immaculate!",
          imageSrc: "http://img.b2bpic.net/free-photo/two-female-friends-celebrating-lifting-face-mask-restrictions-outdoors-together_23-2149384580.jpg?_wi=1",
          imageAlt: "Group of friends at resort",
        },
      ]}
      title="Hear From Our Happy Guests"
      description="Our visitors love the Kangundo Road Resort experience. See why we're Nairobi's favorite chill spot!"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How can I book a room or day pass?",
          content: "You can book directly through our website via the 'Book Now' button, or simply send us a message on WhatsApp for instant assistance and confirmation.",
        },
        {
          id: "2",
          title: "What payment methods are accepted?",
          content: "We accept M-Pesa payments for your convenience, as well as major credit and debit cards through our secure online booking system.",
        },
        {
          id: "3",
          title: "Is real-time availability shown for bookings?",
          content: "Yes, our online booking system provides real-time availability for all rooms and day passes, ensuring you can plan your visit with confidence.",
        },
        {
          id: "4",
          title: "Can I request services via QR code?",
          content: "Absolutely! Enjoy seamless service. Scan the QR code in your room or by the pool to access our digital menu and request food, drinks, or fresh towels instantly.",
        },
        {
          id: "5",
          title: "How do you handle post-visit follow-ups?",
          content: "After your visit, you'll receive a personalized 'Thank You' message and a request to share your valuable feedback. Repeat customers may also receive special offers!",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to the most common questions about bookings, facilities, and our digital services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What are your operating hours?",
          content: "Our resort and pool are open from 8:00 AM to 10:00 PM daily. Room check-in is from 2:00 PM, and check-out is by 11:00 AM.",
        },
        {
          id: "2",
          title: "Do you host events or parties?",
          content: "Yes, we offer special packages for birthdays, small gatherings, and private",
        },
      ]}
      ctaTitle="Ready for Your Chill Escape?"
      ctaDescription="Get in touch with us today for bookings, inquiries, or to learn more about our special offers. Our team is ready to assist you instantly."
      ctaButton={{
        text: "Chat on WhatsApp",
        href: "https://wa.me/yourresortnumber",
      }}
      ctaIcon={MessageCircle}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
