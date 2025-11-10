"use client"

import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import TagAbout from '@/components/sections/about/TagAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Coffee, MessageCircle, HelpCircle } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="medium"
      sizing="medium"
      background="gradientBars"
      cardStyle="glass-flat"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="radial-glow"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Menu", id: "product" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Brew & Bean"
          button={{
            text: "Order Now",
            href: "https://order.example.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Brew & Bean"
          description="Where every cup tells a story of passion, quality, and community"
          buttons={[
            {
              text: "Order Online",
              href: "https://order.example.com"
            },
            {
              text: "Visit Us",
              href: "contact"
            }
          ]}
          imageSrc="https://pixabay.com/get/g023a9e5dfa10c2d2ff2715770ddcd804ef5677e295948061629b9956c966c4155963f03c8fb112e84b2b0fb909d792a302e3fa9c937c5e209ab58585bb5cc3fe_1280.jpg"
          imageAlt="Warm coffee shop interior with ambient lighting"
        />
      </div>

      <div id="about" data-section="about">
        <TagAbout
          tag="Our Story"
          description="At Brew & Bean, we believe coffee is more than just a beverage – it's a ritual that brings people together. Since 2018, we've been sourcing the finest beans from sustainable farms worldwide, roasting them to perfection, and serving them in a space where community thrives and friendships are brewed daily."
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardOne
          title="Signature Drinks"
          description="Discover our carefully crafted coffee selections, each made with premium beans and expert technique"
          tag="Featured Menu"
          tagIcon={Coffee}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "espresso",
              name: "Classic Espresso",
              price: "$3.50",
              imageSrc: "https://pixabay.com/get/gcc747689050fb10f0514426e68c66b47d98328bc873ae8eeff8e1b28b7a8f9f1e51734af11307e6c9e01f4b4a0f7cf7e4d4cdc0e60fd7b74581ed9aea3da17ae_1280.jpg",
              imageAlt: "Rich espresso shot with golden crema"
            },
            {
              id: "cappuccino",
              name: "Cappuccino",
              price: "$4.75",
              imageSrc: "https://pixabay.com/get/gd68fe6b2686b26f178b00ee7c6ba75a7a08c826401dfdf3ab385fa80b7d3cc655b1bf13c6a3ea563be2f79539f9c1a62c932c36a76978de1d3236c5c5d144d30_1280.jpg",
              imageAlt: "Cappuccino with beautiful foam art"
            },
            {
              id: "latte",
              name: "Signature Latte",
              price: "$5.25",
              imageSrc: "https://pixabay.com/get/g6a34945fcddd4d9df88e272c58875ac8014e5cee5a0cc3b1ac5376ecc6ec24e40f8741b2e36c93d1997efd1cf98e6db10252634564c7fd7c5db3b359ac45291f_1280.jpg",
              imageAlt: "Creamy latte with intricate milk art"
            },
            {
              id: "americano",
              name: "House Americano",
              price: "$4.00",
              imageSrc: "https://pixabay.com/get/g0d766a35280ed9d547eb36515535f1c96f7bf164fed93d73b792cefc2a044896d252bb559784bf4c79d55c1ea170856c20bdc225a42922fce77b50df39730afe_1280.jpg",
              imageAlt: "Bold americano coffee in ceramic cup"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real experiences from our coffee community"
          tag="Reviews"
          tagIcon={MessageCircle}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Marketing Director",
              company: "Creative Agency",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gac320f53d0a65aff56cdc83190fd95174df3c1e290398c95e2474e6b9674ba437073e23f3cfa7fdd5288ddfff8b38772cf7ee3aa15c231dade95764942ef44ba_1280.jpg",
              imageAlt: "Happy customer Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Software Engineer",
              company: "Tech Startup",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gbdeb23988b2453904607c46c586bee77d329e0a16fdc21fec9855cfb370f75c9ce085e36c2458112f9dc004e7e11e87505f38077493b91b2b5afb0ba5d2139af_1280.jpg",
              imageAlt: "Customer Michael Chen enjoying coffee"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Freelance Writer",
              company: "Independent",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gc4d755f58791ba2c7762a6f6996ac674f973961ee15aecb11eb8b41e949ee71b5b579286e23f6595eb065a1af3bf137977e3865bd9a87d58e710eacc7505d6ab_1280.jpg",
              imageAlt: "Writer Emily Rodriguez with coffee"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Business Owner",
              company: "Local Business",
              rating: 5,
              imageSrc: "https://pixabay.com/get/ge43e194dc9ef5c19e445c21cda08356a2a7507471cc0c525c2f6cd399d8cd67641bbf8e0a93d522a3e1c74d6eb46f398460053ef7e793d9bbe55e34f5d012953_1280.jpg",
              imageAlt: "Business owner David Kim smiling"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about our coffee shop and services"
          tag="FAQ"
          tagIcon={HelpCircle}
          textboxLayout="default"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What are your opening hours?",
              content: "We're open Monday to Friday from 6:00 AM to 8:00 PM, and weekends from 7:00 AM to 9:00 PM. Holiday hours may vary."
            },
            {
              id: "2",
              title: "Do you offer dairy-free alternatives?",
              content: "Absolutely! We have oat milk, almond milk, soy milk, and coconut milk available for all our drinks at no extra charge."
            },
            {
              id: "3",
              title: "Can I work or study at your cafe?",
              content: "Yes! We welcome students and remote workers. We have free WiFi, plenty of outlets, and comfortable seating areas perfect for productivity."
            },
            {
              id: "4",
              title: "Do you sell coffee beans for home brewing?",
              content: "We do! All our signature blends are available for purchase as whole beans or ground coffee. Ask our baristas for brewing recommendations."
            },
            {
              id: "5",
              title: "Do you cater events or offer group orders?",
              content: "Yes, we provide catering services for meetings, events, and parties. Contact us at least 24 hours in advance to place your order."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Visit Our Cafe"
          description="Come experience the perfect cup of coffee in our warm and welcoming space. We'd love to serve you!"
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Any special requests or questions?",
            rows: 4,
            required: false
          }}
          buttonText="Send Message"
          imageSrc="https://pixabay.com/get/g3778e28ff458ed6a8e912f13e38a0b96a6f245bf1b5757a78ac1d07ccf78a75e3c54ee04237dbcd9cb892b4839711cd1586c38e9f296f2d6f95b8a5be0dc63cb_1280.jpg"
          imageAlt="Cozy coffee shop interior"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Brew & Bean"
          columns={[
            {
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Our Story",
                  href: "about"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "Menu",
                  href: "product"
                },
                {
                  label: "Catering",
                  href: "contact"
                },
                {
                  label: "Gift Cards",
                  href: "https://giftcards.example.com"
                }
              ]
            },
            {
              items: [
                {
                  label: "Order Online",
                  href: "https://order.example.com"
                },
                {
                  label: "Delivery",
                  href: "https://delivery.example.com"
                },
                {
                  label: "Rewards Program",
                  href: "https://rewards.example.com"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}