"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';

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

  <div id="contact-form-1" data-section="contact-form-1">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch with Us"
      description="We'd love to hear from you! Whether you have a question about bookings, special requests, or just want to say hello, fill out the form below."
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
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number (Optional)",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 5,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-holding-smartphone_23-2149308461.jpg"
      imageAlt="person holding phone messaging about resort booking"
      buttonText="Send Message"
    />
  </div>

  <div id="faq-contact-1" data-section="faq-contact-1">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What are your operating hours?",
          content: "Our resort operates 24/7 for guests, while our reception and customer service team are available from 8 AM to 10 PM daily.",
        },
        {
          id: "2",
          title: "How can I make a reservation?",
          content: "You can make a reservation directly through our website, by calling our reservations team, or by emailing us. Visit our 'Pricing' page for more details.",
        },
        {
          id: "3",
          title: "Do you offer airport transfer services?",
          content: "Yes, we provide airport transfer services at an additional charge. Please inform us of your flight details at least 48 hours in advance to arrange this.",
        },
        {
          id: "4",
          title: "Is the resort pet-friendly?",
          content: "Currently, Kangundo Road Resort is not pet-friendly to ensure the comfort and safety of all our guests.",
        },
      ]}
      sideTitle="Quick Answers"
      sideDescription="Browse our frequently asked questions for immediate assistance. If you can't find what you're looking for, our team is ready to help."
      buttons={[
        {
          text: "Call Us: +254 7XX XXX XXX",
          href: "tel:+2547XXXXXXXX",
          props: {
            variant: "outline",
          },
        },
      ]}
    />
  </div>

  <div id="contact-cta-2" data-section="contact-cta-2">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Don't Hesitate"
      title="Connect with Our Support Team"
      description="For any urgent matters or personalized support, our dedicated team is just a call or email away. We're here to ensure your Kangundo Road Resort experience is seamless."
      buttons={[
        {
          text: "Email Us",
          href: "mailto:info@kangundoroadresort.com",
        },
        {
          text: "Visit Us",
          href: "#location",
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
