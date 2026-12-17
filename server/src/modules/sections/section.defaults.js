import { SECTION_TYPES as T } from "./section.constants.js";
import { PAGE_KEYS as P } from "../pages/page.constants.js";

export const DEFAULT_SECTIONS = {
  [P.HOME]: [
    {
      sectionKey: "hero", name: "Hero Section", type: T.HERO,
      content: {
        heading: "Make Your Special Moments Extraordinary",
        description: "From grand wedding arrivals to spectacular helicopter flower dropping, make your celebrations truly unforgettable.",
        buttons: [
          {label: "Explore Our Services",href: "/services"},
        ],
      },
    },
    {
      sectionKey: "about", name: "About Us", type: T.ABOUT,
      content: {
        heading: "Connecting Destinations. Creating Extraordinary Experiences.",
        description: "Miaansh Aviation Services LLP provides helicopter and aircraft charter solutions for individuals, businesses, organisations and special occasions.\n\nFrom private and corporate travel to wedding helicopter services, election charters and specialised aerial operations, we focus on delivering personalised aviation solutions aligned with our customers’ unique requirements.\n\nOur approach combines professional coordination, customer convenience and a commitment to service excellence.",
        buttons: [
          {label: "More About Us",href: "/about-us",variant: "outline"},
        ],
        highlights: [
          {title: "Safety-Focused Approach",icon: "ShieldCheck"},
          {title: "Diverse Aviation Solutions",icon: "Plane"},
          {title: "Customised Charters",icon: "SlidersHorizontal"},
          {title: "Dedicated Assistance",icon: "Headset"},
        ],
      },
    },
    {
      sectionKey: "services", name: "Our Services", type: T.SERVICES,
      content: {
        heading: "One Aviation Partner. Endless Possibilities.",
        description: "Whether you are planning a private journey, organising a grand celebration, managing corporate travel or looking for specialised aerial solutions, we offer aviation services designed around your requirements.",
        limit: 6,
        buttons: [
          {label: "Our Services",href: "/services",variant: "outline"},
        ],
      },
    },
    {
      sectionKey: "strengths", name: "Our Strengths", type: T.FEATURES,
      content: {
        heading: "Excellence in Every Journey.",
        description: "We understand that aviation is about more than reaching a destination. It is about convenience, confidence, comfort and an experience designed around your needs.",
        items: [
          {title: "Safety-Focused Planning",description: "Attention to operational requirements, safety considerations and applicable aviation regulations.",icon: "ShieldCheck"},
          {title: "Wide Range of Aviation Services",description: "Helicopter and aircraft charter solutions for diverse travel and operational needs.",icon: "Plane"},
          {title: "Flexible Scheduling",description: "Charter arrangements planned around your preferred travel dates and requirements.",icon: "CalendarCheck"},
          {title: "Personalised Experiences",description: "Tailored aviation solutions for private, corporate and special occasions.",icon: "Gem"},
          {title: "Professional Coordination",description: "Dedicated assistance throughout the enquiry and charter planning process.",icon: "Headset"},
          {title: "Transparent Communication",description: "Clear information about service options, quotations and operational requirements.",icon: "MessageCircle"},
        ],
      },
    },
    {
      sectionKey: "founder", name: "Founder Section", type: T.FOUNDER,
      content: {
        heading: "Driven by Vision. Inspired by Aviation.",
        biography: "Miaansh Aviation Services LLP is built on a vision of delivering personalised, professional and customer-focused aviation solutions.\n\nOur leadership believes in creating meaningful aviation experiences while building lasting relationships through professionalism, transparency and service excellence.",
      },
    },
    {
      sectionKey: "blogs", name: "Latest Blogs", type: T.BLOGS,
      content: {
        heading: "Discover More About the World of Aviation.",
        description: "Stay informed with helpful aviation guides, charter booking information and travel inspiration.",
        limit: 3,
        buttons: [
          {label: "View All Blogs",href: "/blogs",variant: "outline"},
        ],
      },
    },
    {
      sectionKey: "gallery", name: "Gallery Section", type: T.GALLERY,
      content: {
        heading: "Extraordinary Journeys. Unforgettable Moments.",
        description: "Explore the world of aviation through remarkable aircraft, special celebrations, scenic journeys and unique aerial experiences.",
        limit: 5,
        showFilters: true,
      },
    },
    {
      sectionKey: "testimonials", name: "Testimonials", type: T.TESTIMONIALS,
      content: {
        heading: "Building Relationships Beyond Every Flight.",
        description: "Discover the experiences of customers and business partners who have chosen Miaansh Aviation Services LLP for their aviation requirements.",
      },
    },
    {
      sectionKey: "enquiry", name: "Enquiry Section", type: T.ENQUIRY,
      content: {
        heading: "Wherever You Need to Go, We Help You Get There.",
        subheading: "Request a Charter",
        description: "Planning a corporate trip, private charter, wedding celebration or specialised aviation operation? Share your requirements with our team and discover suitable aviation solutions.",
        submitButtonText: "Request a Free Quote",
      },
    },
    {
      sectionKey: "faq", name: "Frequently Asked Questions", type: T.FAQ,
      content: {
        heading: "Everything You Need to Know Before You Fly.",
        subheading: "Frequently Asked Questions",
        description: "Find answers to common questions about charter bookings, travel planning and aviation services.",
        limit: 8,
      },
    },
  ],
  [P.ABOUT]: [
    {
      sectionKey: "introduction", name: "Company Overview", type: T.ABOUT,
      content: {
        heading: "More Than Aviation. A Partner in Every Journey.",
        description: "Miaansh Aviation Services LLP is an aviation services company focused on connecting individuals, businesses and organisations with suitable aviation solutions.\n\nFrom helicopter charters and private aircraft to wedding experiences, corporate travel and specialised aviation requirements, we bring a personalised approach to every enquiry.\n\nOur focus is on understanding individual requirements, simplifying aviation arrangements and delivering a professionally coordinated experience.",
        highlights: [
          { title: "Diverse Aviation Solutions", description: "Services designed around different travel and operational needs.", icon: "Plane" },
          { title: "Personalised Approach", description: "Individual attention from initial enquiry to journey coordination.", icon: "UserRound" },
        ],
      },
    },
    {
      sectionKey: "vision-mission", name: "Vision and Mission", type: T.VISION_MISSION,
      content: {
        heading: "A Clear Vision. A Meaningful Mission.",
        description: "Our purpose is to make aviation experiences more accessible, personalised and dependable while building lasting relationships with our customers.",
        vision: {
          title: "Our Vision",
          description: "To become a trusted name in aviation services, recognised for professional excellence, personalised experiences and meaningful connections across destinations.",
        },
        mission: {
          title: "Our Mission",
          description: "To simplify aviation arrangements through customer-focused service, transparent communication, responsible coordination and solutions tailored to individual requirements.",
        },
      },
    },
    {
      sectionKey: "founder", name: "Founder Profile", type: T.FOUNDER,
      content: {
        heading: "Leadership with Purpose.\nA Passion for Aviation.",
        biography: "Miaansh Aviation is guided by a vision of creating meaningful aviation experiences through professionalism, personalised attention and a strong understanding of customer requirements.\n\nThe founder’s approach places customer relationships, service quality and responsible aviation coordination at the centre of the company’s development.",
      },
    },
    {
      sectionKey: "strengths", name: "Expertise", type: T.FEATURES,
      content: {
        heading: "Expertise That Elevates Every Experience.",
        description: "Every aviation requirement is different. Our approach combines personalised planning, professional coordination and attention to detail to support a wide range of aviation needs.",
        items: [
          { title: "Diverse Aviation Expertise", description: "Helicopter charters, private aircraft and specialised aviation solutions.", icon: "Plane" },
          { title: "Safety-Focused Approach", description: "An emphasis on responsible planning and suitable aviation arrangements.", icon: "ShieldCheck" },
          { title: "Tailored Aviation Solutions", description: "Services aligned with individual travel, business and event requirements.", icon: "SlidersHorizontal" },
          { title: "Seamless Coordination", description: "Professional assistance throughout the enquiry and booking process.", icon: "CalendarCheck" },
          { title: "Transparent Communication", description: "Clear communication about requirements, options and arrangements.", icon: "MessagesSquare" },
          { title: "Customer-Centric Service", description: "Personalised attention and a commitment to meaningful customer relationships.", icon: "UsersRound" },
        ],
      },
    },
    {
      sectionKey: "cta", name: "Call to Action", type: T.CTA,
      content: {
        heading: "Every Destination Begins with a Conversation.",
        description: "Whether you are planning a private journey, corporate trip, wedding celebration or specialised aviation operation, our team is here to help you explore suitable solutions.",
        buttons: [
          { label: "Request a Charter", href: "/request-charter", variant: "primary" },
          { label: "Contact Our Team", href: "/contact-us", variant: "outline" },
        ],
      },
    },
  ],
  [P.SERVICES]: [
    { sectionKey: "introduction", name: "Services Introduction", type: T.ABOUT, content: { heading: "Our Aviation Services" } },
    {
      sectionKey: "services-list", name: "Services Listing", type: T.SERVICES,
      content: {
        heading: "Aviation Solutions for Every Journey.",
        description: "Discover services tailored to your individual travel, celebration and operational requirements.",
        limit: 30,
      },
    },
    { sectionKey: "advantages", name: "Aviation Advantages", type: T.FEATURES, content: { heading: "Aviation Advantages" } },
    {
      sectionKey: "cta", name: "Call to Action", type: T.CTA,
      content: {
        heading: "Your Destination. Your Schedule. Your Aviation Solution.",
        description: "Share your requirements with our team and explore aviation services tailored to your next journey.",
        buttons: [{ label: "Request a Charter", href: "/request-charter", variant: "primary" }],
      },
    },
  ],
  [P.GALLERY]: [
    { sectionKey: "gallery-list", name: "Gallery Listing", type: T.GALLERY, content: {
      heading: "A Different Perspective. An Extraordinary Experience.",
      description: "From private helicopter journeys to grand celebrations and specialised aviation arrangements, explore the possibilities that aviation brings to life.",
      showFilters: true, limit: 8,
    } },
    { sectionKey: "cta", name: "Call to Action", type: T.CTA, content: {
      heading: "From Inspiring Moments to Your Own Extraordinary Journey.",
      description: "Inspired by what you see? Share your travel requirements with our aviation team and discover personalised solutions for your next journey.",
      buttons: [
        { label: "Request a Helicopter Charter", href: "/request-charter", variant: "primary" },
        { label: "Contact Our Team", href: "/contact-us", variant: "outline" },
      ],
    } },
  ],
  [P.BLOGS]: [
    {
      sectionKey: "featured-blogs", name: "Featured Articles", type: T.BLOGS,
      content: {
        heading: "Perspectives That Take You Further.",
        description: "Discover our featured article exploring the possibilities, advantages and experiences of private aviation.",
        featuredOnly: true, limit: 4,
      },
    },
    {
      sectionKey: "blogs-list", name: "Blogs Listing", type: T.BLOGS,
      content: {
        searchHeading: "Explore Aviation, Your Way.",
        searchDescription: "Discover articles and insights based on your interests.",
        heading: "Stories, Insights and Inspiration for Every Journey.",
        description: "Stay informed with practical aviation guidance, industry perspectives and inspiring travel experiences.",
        limit: 6,
      },
    },
    {
      sectionKey: "recommended-blogs", name: "Recommended Articles", type: T.BLOGS,
      content: {
        heading: "Insights Worth Exploring.",
        description: "Discover useful articles covering frequently asked questions and important aviation considerations.",
        articleIds: [], limit: 4,
      },
    },
    {
      sectionKey: "newsletter", name: "Newsletter", type: T.NEWSLETTER,
      content: {
        heading: "Aviation Insights. Delivered to Your Inbox.",
        description: "Receive occasional aviation updates, travel inspiration, informative articles and insights from Miaansh Aviation.",
        placeholder: "Enter your email address",
        submitButtonText: "Subscribe",
        privacyText: "We store your email for aviation updates. You can request removal through Contact Us.",
      },
    },
    {
      sectionKey: "cta", name: "Call to Action", type: T.CTA,
      content: {
        heading: "Inspired by the Possibilities? Let's Plan Your Next Journey.",
        description: "Whether you are exploring private travel, planning a special occasion or considering specialised aviation services, our team can help you discover suitable aviation solutions.",
        buttons: [
          { label: "Request a Helicopter Charter", href: "/request-charter", variant: "primary" },
          { label: "Contact Our Team", href: "/contact-us", variant: "outline" },
        ],
      },
    },
  ],
  [P.CONTACT]: [
    {
      sectionKey: "introduction", name: "Contact Information", type: T.ABOUT,
      content: {
        heading: "Let's Find the Right Way to Connect.",
        description: "Whether you have a question about our aviation services, require a personalised quotation or wish to discuss a business opportunity, we look forward to hearing from you.",
      },
    },
    {
      sectionKey: "enquiry", name: "Contact Enquiry Form", type: T.ENQUIRY,
      content: {
        heading: "Your Plans. Our Personalised Approach.",
        description: "Every aviation experience begins with understanding your requirements. Share your details with us, and our team will help you explore suitable arrangements based on your preferences and travel plans.",
        panelHeading: "Let's Plan Something Extraordinary.",
        panelDescription: "From private charters to special celebrations and business travel, we are here to understand your aviation requirements.",
        subheading: "Send Us an Enquiry",
        formDescription: "Please fill in the details below, and our team will get in touch with you.",
        submitButtonText: "Submit Enquiry",
        privacyText: "Your information will be used to respond to your enquiry.",
      },
    },
    {
      sectionKey: "office-location", name: "Office Location", type: T.ABOUT,
      content: {
        heading: "Connect with Us, Wherever Your Journey Begins.",
        description: "Visit our office or connect with our team to discuss your aviation requirements, explore available services and plan your next journey.",
      },
    },
    {
      sectionKey: "social-connect", name: "Social Media", type: T.ABOUT,
      content: {
        heading: "Beyond the Journey. Stay Inspired.",
        description: "Follow Miaansh Aviation for aviation insights, memorable experiences, service updates and inspiring perspectives from the world of private aviation.",
      },
    },
    {
      sectionKey: "cta", name: "Call to Action", type: T.CTA,
      content: {
        heading: "Let's Take Your Plans Beyond the Ordinary.",
        description: "Whether it is an important business journey, a memorable celebration or a personalised travel experience, connect with our team to explore the possibilities of private aviation.",
        buttons: [
          { label: "Request a Helicopter Charter", href: "/request-charter", variant: "primary" },
          { label: "Contact Our Team", href: "/contact-us#contact-enquiry", variant: "outline" },
        ],
      },
    },
  ],
  [P.REQUEST_CHARTER]: [{ sectionKey: "charter-form", name: "Charter Enquiry Form", type: T.ENQUIRY, content: { heading: "Request a Charter", submitButtonText: "Submit Enquiry" } }],
};
