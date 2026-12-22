import type { FaqItem } from "@/lib/seo";

export type LandingPage = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  visual: "shopify" | "whatsapp" | "ugc" | "skincare";
  problemTitle: string;
  problemIntro: string;
  problems: { title: string; copy: string }[];
  steps: { title: string; copy: string }[];
  features: { title: string; copy: string }[];
  requirementsTitle: string;
  requirementsIntro: string;
  requirements: { title: string; copy: string }[];
  audienceTitle: string;
  audienceIntro: string;
  audiences: { title: string; copy: string }[];
  faqs: FaqItem[];
  related: { label: string; href: string; copy: string }[];
  ctaTitle: string;
  ctaCopy: string;
};

export const landingPages: Record<string, LandingPage> = {
  "/shopify-review-collection": {
    path: "/shopify-review-collection",
    metaTitle: "Shopify Review Collection App for D2C Brands | UGCFlow",
    metaDescription:
      "See how UGCFlow is being built to collect Shopify reviews, customer photos and videos through WhatsApp after delivery. Join the early-access waitlist.",
    eyebrow: "Shopify review collection",
    title:
      "Turn delivered Shopify orders into reviews your customers actually want to give.",
    accent: "reviews",
    intro:
      "Most review requests arrive while the parcel is still on its way. UGCFlow is being built for the moment after delivery — when the product is open, the experience is fresh, and a WhatsApp message feels natural. Connect your store, sync orders, and invite customers to share a review, a photo, or a quick video.",
    visual: "shopify",
    problemTitle: "The review ask is easy to send, but hard to time well.",
    problemIntro:
      "A review request is only as useful as the moment it lands. UGCFlow starts from the delivery event instead of blasting every customer on the same schedule.",
    problems: [
      {
        title: "The ask arrives too early",
        copy: "A request that lands before the product is opened asks customers to guess. Timing around delivery gives them something real to respond to.",
      },
      {
        title: "Email is easy to leave unread",
        copy: "A busy inbox buries reminders. WhatsApp is already part of everyday conversation, which is why UGCFlow is being designed around it first.",
      },
      {
        title: "Reviews, photos and videos live in separate tabs",
        copy: "Without one place for submissions, valuable customer content gets screenshotted, downloaded and lost between tools.",
      },
    ],
    steps: [
      {
        title: "Connect your Shopify store",
        copy: "Authorize UGCFlow so it can read the order, product and delivery information needed to know when a customer received their order.",
      },
      {
        title: "Sync delivered orders",
        copy: "UGCFlow watches for delivery updates and prepares the right review request for each fulfilled order, rather than every order at once.",
      },
      {
        title: "Send a WhatsApp review request",
        copy: "An approved WhatsApp message invites the customer to share their experience after delivery, using an opt-in number and a template your business controls.",
      },
      {
        title: "Collect and manage feedback",
        copy: "Review text, photos and videos are being designed to land in one dashboard, where your team can read, organize and follow up on submissions.",
      },
    ],
    features: [
      {
        title: "Timing tied to delivery",
        copy: "Post-delivery triggers are the foundation of the workflow, so customers are invited after the product is in their hands.",
      },
      {
        title: "WhatsApp-first requests",
        copy: "Conversation-led review requests replace another promotional email in a crowded inbox.",
      },
      {
        title: "Photos and video in the same ask",
        copy: "Customers can be invited to show the product in use, not only leave a star rating and a paragraph.",
      },
      {
        title: "One review dashboard",
        copy: "Keep review text, ratings, customer photos and short videos together instead of piecing them together from several tools.",
      },
    ],
    requirementsTitle: "What you will need before sending requests",
    requirementsIntro:
      "UGCFlow is a workflow layer, not a way around WhatsApp's rules. These prerequisites keep review requests compliant and useful.",
    requirements: [
      {
        title: "An active Shopify store",
        copy: "Orders and delivery updates need to flow from Shopify for UGCFlow to know when a review request is relevant.",
      },
      {
        title: "A WhatsApp Business account",
        copy: "Business messaging runs through a WhatsApp Business account and the associated approved templates, not a personal phone number.",
      },
      {
        title: "Approved message templates",
        copy: "Your review request copy must pass WhatsApp's template review. UGCFlow is being designed around that approval workflow.",
      },
      {
        title: "Customer opt-in",
        copy: "Only message customers who have agreed to receive WhatsApp communication from your brand, and honor opt-outs.",
      },
    ],
    audienceTitle: "Built for Shopify brands that live on repeat purchase",
    audienceIntro:
      "UGCFlow is starting with Indian D2C brands. The early workflows are shaped around categories where the product experience matters after delivery.",
    audiences: [
      {
        title: "Beauty and skincare",
        copy: "Customers can describe texture, feel and routine, and show the product in real light rather than a studio shot.",
      },
      {
        title: "Growing D2C teams",
        copy: "Brands that want a practical review workflow before they have a large retention or community team.",
      },
      {
        title: "WhatsApp-first businesses",
        copy: "Teams already using WhatsApp Business for customer conversations and comfortable managing template approvals and opt-ins.",
      },
    ],
    faqs: [
      {
        question: "What does UGCFlow do?",
        answer:
          "UGCFlow is being built as a Shopify review collection platform that sends post-delivery review requests through WhatsApp and brings reviews, customer photos and videos into one dashboard. It is currently pre-launch and accepting early-access signups.",
      },
      {
        question: "Does UGCFlow send review requests by email?",
        answer:
          "The product is being designed around WhatsApp as the primary request channel. Shopify supplies order and product context. Email is not the focus of the early workflow.",
      },
      {
        question: "Do I need a WhatsApp Business account?",
        answer:
          "Yes. You will need a WhatsApp Business account, approved message templates and customer opt-in before sending review requests through the platform.",
      },
      {
        question: "Can customers submit photos and videos?",
        answer:
          "Yes, the product is being built so customers can respond with review text, photos or videos. Media collection is part of the same post-delivery workflow.",
      },
      {
        question: "Is UGCFlow available now?",
        answer:
          "Not yet. UGCFlow is in active build and invite-only early access. There is no self-serve signup or announced pricing yet; you can join the waitlist to hear when access opens.",
      },
      {
        question: "Which Shopify stores is UGCFlow for?",
        answer:
          "UGCFlow is initially aimed at Indian D2C brands, with a particular focus on beauty and skincare. Brands in other categories can join the waitlist and share their requirements.",
      },
    ],
    related: [
      {
        label: "WhatsApp review collection",
        href: "/whatsapp-review-collection",
        copy: "Why WhatsApp is the first channel in the workflow and what compliance requires.",
      },
      {
        label: "UGC collection platform",
        href: "/ugc-collection-platform",
        copy: "How customer photos and videos fit beside written reviews.",
      },
      {
        label: "Beauty and skincare solutions",
        href: "/solutions/beauty-skincare",
        copy: "Product-specific questions for skincare, haircare and beauty brands.",
      },
      {
        label: "How to collect reviews on Shopify after delivery",
        href: "/blog/how-to-collect-product-reviews-on-shopify",
        copy: "A practical guide to timing, asking and organizing post-delivery reviews.",
      },
    ],
    ctaTitle: "Build your post-delivery review loop with UGCFlow.",
    ctaCopy:
      "UGCFlow is in active build for Shopify D2C brands. Join the early-access list and we will share progress, onboarding details and pricing when they are ready.",
  },
  "/whatsapp-review-collection": {
    path: "/whatsapp-review-collection",
    metaTitle: "WhatsApp Review Collection for Shopify Brands | UGCFlow",
    metaDescription:
      "Learn how UGCFlow is being built to send WhatsApp review requests after Shopify delivery, collect customer replies, photos and videos, and respect opt-in rules.",
    eyebrow: "WhatsApp review collection",
    title:
      "Collect reviews where your customers already spend their time: WhatsApp.",
    accent: "WhatsApp",
    intro:
      "A review request should feel like a short follow-up from the brand, not another campaign. UGCFlow is being built to send a concise WhatsApp message after a Shopify order is delivered, invite a review, and make it easy for customers to reply with text, a photo or a video.",
    visual: "whatsapp",
    problemTitle: "Follow-up on WhatsApp only works when it is welcome.",
    problemIntro:
      "WhatsApp is a conversational channel. That makes it personal, but it also means consent, timing and message quality matter more than raw sending volume.",
    problems: [
      {
        title: "The channel is personal",
        copy: "One poorly timed request can feel like spam. UGCFlow is designed to wait for delivery and send a relevant, low-pressure ask.",
      },
      {
        title: "Templates must be approved",
        copy: "Business-initiated messages need approved templates. The workflow has to start with copy that is clear, honest and compliant.",
      },
      {
        title: "Conversations are hard to track",
        copy: "Review replies, photos and videos arrive in different formats. A single place to manage them keeps the feedback usable.",
      },
    ],
    steps: [
      {
        title: "Confirm the order is delivered",
        copy: "UGCFlow uses Shopify order and delivery updates to identify the right time to ask for a review.",
      },
      {
        title: "Send an approved request",
        copy: "An approved WhatsApp template invites the customer to share feedback about the product they received.",
      },
      {
        title: "Let the customer reply naturally",
        copy: "The customer can respond with a star rating, text review, photo or short video directly in the conversation.",
      },
      {
        title: "Organize the response",
        copy: "Submissions are being designed to appear in the UGCFlow dashboard for review, export or follow-up.",
      },
    ],
    features: [
      {
        title: "Conversation-led requests",
        copy: "A short, specific ask about the product is easier to answer than a generic survey link.",
      },
      {
        title: "Post-delivery timing",
        copy: "The request is tied to delivery confirmation instead of an arbitrary fixed delay after checkout.",
      },
      {
        title: "Media-friendly replies",
        copy: "Photo and video submissions are built into the request flow so visual reviews do not need a separate campaign.",
      },
      {
        title: "Opt-in and opt-out aware",
        copy: "The workflow is being designed around consented contacts, template approvals and customer opt-outs.",
      },
    ],
    requirementsTitle: "Getting WhatsApp ready for review requests",
    requirementsIntro:
      "WhatsApp review collection depends on a business account and customer permission. These are the practical requirements before your first send.",
    requirements: [
      {
        title: "WhatsApp Business account",
        copy: "Use a business account with the display name and number customers already know your brand by.",
      },
      {
        title: "Approved templates",
        copy: "Submit a clear post-delivery review request template for approval and keep promotional language out of the ask.",
      },
      {
        title: "Explicit customer opt-in",
        copy: "Message customers who have agreed to receive WhatsApp updates from your brand, and make opting out simple.",
      },
      {
        title: "A consistent product experience",
        copy: "Only request feedback after delivery, when the customer has had a fair chance to receive and try the product.",
      },
    ],
    audienceTitle: "When WhatsApp is the right review channel",
    audienceIntro:
      "WhatsApp is not automatically the best channel for every brand. It fits teams that already treat customer conversations as part of the buying experience.",
    audiences: [
      {
        title: "Indian D2C brands",
        copy: "Teams building a repeat-purchase brand where customers already expect WhatsApp updates and support.",
      },
      {
        title: "Beauty and skincare",
        copy: "Brands whose products are easier to explain through a customer's own words, photos and routine.",
      },
      {
        title: "Support-led teams",
        copy: "Businesses already replying to customers on WhatsApp who want review collection to feel equally personal.",
      },
    ],
    faqs: [
      {
        question: "What is WhatsApp review collection?",
        answer:
          "It is the practice of inviting customers to review a product through WhatsApp after they have received it. UGCFlow is being built to send that request, collect the customer's reply and organize reviews, photos and videos in a dashboard.",
      },
      {
        question: "Can UGCFlow send WhatsApp messages from a personal number?",
        answer:
          "No. UGCFlow is being designed for a WhatsApp Business account with approved templates and customer opt-in, not bulk messaging from a personal phone number.",
      },
      {
        question: "When should a review request be sent?",
        answer:
          "After delivery, when the customer has had a chance to receive and try the product. Delivery-based timing is a core part of the UGCFlow workflow.",
      },
      {
        question: "Can customers reply with photos or videos?",
        answer:
          "Yes. The review request is being designed to invite text, photos and videos as part of the same WhatsApp conversation.",
      },
      {
        question: "Is WhatsApp review collection compliant?",
        answer:
          "It can be, when you use a WhatsApp Business account, approved templates, proper consent and an easy opt-out. Your business remains responsible for following WhatsApp's policies and applicable law; UGCFlow is being built to support that workflow, not bypass it.",
      },
      {
        question: "Is UGCFlow live?",
        answer:
          "UGCFlow is pre-launch and in active build. Join the early-access waitlist if you want to be considered for onboarding when access opens.",
      },
    ],
    related: [
      {
        label: "Shopify review collection",
        href: "/shopify-review-collection",
        copy: "How delivered Shopify orders trigger the review workflow.",
      },
      {
        label: "UGC collection platform",
        href: "/ugc-collection-platform",
        copy: "Turn customer photos and videos into organized, reusable content.",
      },
      {
        label: "WhatsApp review requests guide",
        href: "/blog/whatsapp-review-requests-after-delivery",
        copy: "Timing, message structure and practical do's and don'ts for D2C teams.",
      },
      {
        label: "How to collect reviews on Shopify",
        href: "/blog/how-to-collect-product-reviews-on-shopify",
        copy: "A channel-neutral walkthrough of building a post-delivery review habit.",
      },
    ],
    ctaTitle: "Start with a review request people are glad to receive.",
    ctaCopy:
      "Join the UGCFlow early-access waitlist and we will let you know when WhatsApp-first review collection is ready for onboarding.",
  },
  "/ugc-collection-platform": {
    path: "/ugc-collection-platform",
    metaTitle: "UGC Collection Platform for Shopify D2C Brands | UGCFlow",
    metaDescription:
      "UGCFlow is being built as a UGC collection platform for Shopify brands to collect reviews, customer photos and videos through WhatsApp and manage them in one dashboard.",
    eyebrow: "UGC collection platform",
    title:
      "Collect customer photos and videos without turning it into a content chase.",
    accent: "photos and videos",
    intro:
      "The best product content often arrives in a customer's own words and camera roll — a before-and-after, a shelf shot, a quick routine video. UGCFlow is being built to ask for that content after delivery, collect it through WhatsApp and keep every submission organized in one place.",
    visual: "ugc",
    problemTitle: "UGC is valuable, but collecting it is still manual.",
    problemIntro:
      "Most small brands rely on direct messages, screenshots and spreadsheets. That works for a handful of customers and breaks as soon as orders grow.",
    problems: [
      {
        title: "Asking feels awkward and vague",
        copy: "A general 'send us your content' request puts the work on the customer. A product-specific ask is easier to act on.",
      },
      {
        title: "Submissions are scattered",
        copy: "Photos arrive in WhatsApp, videos in email and reviews in a third tool. Files get renamed, lost or used without permission.",
      },
      {
        title: "Consent is easy to miss",
        copy: "Customer content needs clear permission for the ways you plan to use it. A structured collection flow makes that easier to track.",
      },
    ],
    steps: [
      {
        title: "Ask after the product is used",
        copy: "A post-delivery request can reference the exact product and invite a relevant photo or short video, not a generic brand tag.",
      },
      {
        title: "Collect in one WhatsApp thread",
        copy: "The customer replies with their review, photo or video in the same conversation they already use every day.",
      },
      {
        title: "Review and organize submissions",
        copy: "UGCFlow is being built to bring ratings, written reviews and media into one dashboard so your team can find what it needs.",
      },
      {
        title: "Turn feedback into useful content",
        copy: "Use consented customer content on product pages, ads and social posts — with the customer's original words and media kept together.",
      },
    ],
    features: [
      {
        title: "Reviews plus media",
        copy: "Text, star ratings, photos and short videos belong to the same customer submission, not separate systems.",
      },
      {
        title: "Product-specific asks",
        copy: "Tie each request to the item the customer received so the feedback is relevant and specific.",
      },
      {
        title: "A searchable review library",
        copy: "Organize submissions by product, rating or media type in the UGCFlow dashboard.",
      },
      {
        title: "Consent-aware collection",
        copy: "The workflow is being designed to make it clear what customers are sharing and how your brand may use it.",
      },
    ],
    requirementsTitle: "What makes UGC collection work",
    requirementsIntro:
      "Collecting useful content is less about volume and more about making the ask easy to answer.",
    requirements: [
      {
        title: "A clear reason to share",
        copy: "Tell the customer what would help — a photo of the product in use, a short video of texture or a few words about their routine.",
      },
      {
        title: "A low-friction channel",
        copy: "WhatsApp lets customers reply with media from their phone without uploading files to a portal or creating an account.",
      },
      {
        title: "Permission for use",
        copy: "Ask before repurposing content in ads or on product pages, and keep a record of what the customer agreed to.",
      },
      {
        title: "One place to manage files",
        copy: "A dashboard keeps customer photos, videos and reviews together so your team can find usable content quickly.",
      },
    ],
    audienceTitle: "For brands that want more than a star rating",
    audienceIntro:
      "Written reviews explain what a customer liked. Visual UGC shows it. UGCFlow is being built for teams that need both without adding another manual process.",
    audiences: [
      {
        title: "Beauty and skincare",
        copy: "Show texture, packaging, application and real results shared by customers in their own environment.",
      },
      {
        title: "Small D2C teams",
        copy: "Collect a steady stream of content without a dedicated creator or community manager.",
      },
      {
        title: "Social-first brands",
        copy: "Keep original customer media and permissions organized for future posts and campaigns.",
      },
    ],
    faqs: [
      {
        question: "What is UGC collection?",
        answer:
          "UGC collection is the process of inviting customers to share content they created about your product, such as reviews, photos and short videos, and then organizing that content so your brand can use it with permission.",
      },
      {
        question: "How is UGCFlow different from a review app?",
        answer:
          "UGCFlow is being built to combine written reviews with customer photos and videos in one workflow. Instead of treating media as an optional add-on, the post-delivery request can invite text, photo and video submissions together.",
      },
      {
        question: "How do customers submit photos and videos?",
        answer:
          "Through their WhatsApp reply. The customer does not need to create an account or upload to a separate portal to share feedback.",
      },
      {
        question: "Can I use customer content in ads or on product pages?",
        answer:
          "Only with appropriate permission. UGCFlow is being designed to support consent-aware collection, but your brand should confirm usage rights and follow applicable advertising rules before repurposing content.",
      },
      {
        question: "When will UGCFlow be available?",
        answer:
          "UGCFlow is pre-launch and in active build. Join the early-access waitlist to receive updates when onboarding opens.",
      },
      {
        question: "Does UGC collection only work for beauty brands?",
        answer:
          "Beauty and skincare are the initial focus, but any Shopify D2C brand with a product customers can show or talk about can join the waitlist. Product-specific asks can be adapted to other categories.",
      },
    ],
    related: [
      {
        label: "Beauty and skincare solutions",
        href: "/solutions/beauty-skincare",
        copy: "How skincare brands can ask for proof, texture and routine content.",
      },
      {
        label: "Shopify review collection",
        href: "/shopify-review-collection",
        copy: "The post-delivery Shopify workflow behind every request.",
      },
      {
        label: "How to collect UGC for a small D2C brand",
        href: "/blog/how-to-collect-ugc-for-d2c-brands",
        copy: "A practical framework for asking, organizing and using customer content.",
      },
      {
        label: "How to collect photo and video reviews on Shopify",
        href: "/blog/how-to-collect-photo-and-video-reviews-on-shopify",
        copy: "Make visual reviews easier to give and more useful to receive.",
      },
    ],
    ctaTitle: "Turn customer replies into a content library.",
    ctaCopy:
      "Join the early-access list to follow UGCFlow's progress and get considered for onboarding when the UGC workflow is ready.",
  },
  "/solutions/beauty-skincare": {
    path: "/solutions/beauty-skincare",
    metaTitle: "Review Collection for Beauty & Skincare Brands | UGCFlow",
    metaDescription:
      "UGCFlow is being built for beauty and skincare D2C brands to collect product reviews, photos and routine videos through WhatsApp after Shopify delivery.",
    eyebrow: "Beauty and skincare",
    title:
      "Skincare customers review results, texture and routine. Ask better questions.",
    accent: "Skincare",
    intro:
      "A skincare review that only says 'love it' does not help the next shopper. UGCFlow is being built for beauty and skincare brands that want specific, visual feedback after delivery — how a serum felt, how a moisturiser sat under makeup, how a routine fit into a real week. Customers share it through WhatsApp, and your team keeps it in one dashboard.",
    visual: "skincare",
    problemTitle: "Skincare feedback needs context, not just stars.",
    problemIntro:
      "Skin type, climate, texture and routine all shape whether a product works for someone. A better ask gives customers a simple way to explain what happened.",
    problems: [
      {
        title: "Generic requests produce generic reviews",
        copy: "'Tell us what you think' is easy to answer with two words. A prompt about texture, finish or routine gives the customer something specific to respond to.",
      },
      {
        title: "The best proof is visual",
        copy: "Photos and videos show packaging, texture, application and how a product fits into a real shelf or routine.",
      },
      {
        title: "Beauty content needs care",
        copy: "Customer photos are not a claim. Brands need to avoid turning reviews into medical promises and keep usage permission clear.",
      },
    ],
    steps: [
      {
        title: "Sync the delivered order",
        copy: "UGCFlow connects to Shopify so the review request is based on what the customer actually received and when it arrived.",
      },
      {
        title: "Ask a product-specific question",
        copy: "Invite the customer to review texture, feel, finish or routine through an approved WhatsApp message.",
      },
      {
        title: "Let them reply in their own way",
        copy: "They can answer with words, a rating, a photo, a short video, or a mix of all three.",
      },
      {
        title: "Keep the feedback organized",
        copy: "Reviews and media land in the UGCFlow dashboard, ready to use on product pages, ads and social content with permission.",
      },
    ],
    features: [
      {
        title: "Routine-aware prompts",
        copy: "Ask about use over time, layering or finish instead of relying on a vague open-ended request.",
      },
      {
        title: "Photo and video reviews",
        copy: "With permission, mix product visual proof with the customer's own words.",
      },
      {
        title: "WhatsApp conversations",
        copy: "Meet customers in a channel they are comfortable using without asking them to download another app or open another portal.",
      },
      {
        title: "One source of feedback",
        copy: "Organize skincare feedback by product to spot recurring comments about texture, scent, packaging or effects.",
      },
    ],
    requirementsTitle: "How to ask for better beauty reviews",
    requirementsIntro:
      "The collection workflow is being designed around consent and simplicity. The questions are designed around the customer's actual experience with the product.",
    requirements: [
      {
        title: "One clear focus per request",
        copy: "Ask about the product they received rather than sending a long questionnaire that is easy to abandon.",
      },
      {
        title: "Specific, low-burden prompts",
        copy: "Examples: how does it feel on skin, how did you use it in your routine, or how does the packaging work on your shelf.",
      },
      {
        title: "Clear consent for media use",
        copy: "Before repurposing customer photos or videos, confirm what the customer is comfortable allowing.",
      },
      {
        title: "Responsible claims",
        copy: "Do not ask customers to make medical claims. Keep requests focused on their product experience and follow applicable advertising standards.",
      },
    ],
    audienceTitle: "Where UGCFlow fits in a beauty brand's stack",
    audienceIntro:
      "UGCFlow is not a replacement for a full skincare consultation or compliance review. It is a way to make post-delivery feedback and visual reviews easier to collect and manage.",
    audiences: [
      {
        title: "Skincare brands",
        copy: "Serums, moisturisers, cleansers, masks and routines — collect feedback on texture, finish and day-to-day use.",
      },
      {
        title: "Haircare and body care",
        copy: "Ask customers about feel, scent, absorption and routine without forcing a one-size-fits-all prompt.",
      },
      {
        title: "Beauty tools and accessories",
        copy: "Visual demonstrations and first-use videos can be more useful than a written review alone.",
      },
    ],
    faqs: [
      {
        question: "What kind of review questions can UGCFlow send?",
        answer:
          "The platform is being designed to send a short, approved WhatsApp review request after delivery. For beauty brands, the request can guide customers to comment on product-specific details like texture, feel, finish or routine while still letting them respond freely.",
      },
      {
        question: "Can UGCFlow collect before-and-after photos?",
        answer:
          "The media workflow is being designed to accept customer-submitted photos and videos. Any before-and-after content should be shared voluntarily with clear permission, and brands should avoid implying guaranteed or medical results.",
      },
      {
        question: "Do beauty brands need WhatsApp Business approval?",
        answer:
          "Yes. Review requests on WhatsApp require a WhatsApp Business account, approved message templates and customer opt-in.",
      },
      {
        question: "How do reviews reach my Shopify product pages?",
        answer:
          "UGCFlow is planned to keep reviews and media organized in its dashboard. Shopify storefront display and syndication are being considered as the product develops; confirm the latest integration status during onboarding.",
      },
      {
        question: "Can I use beauty reviews in ads?",
        answer:
          "With proper permission from the customer and compliance with the advertising rules that apply to your brand. UGCFlow is being designed to support clear consent around media use.",
      },
      {
        question: "How do I join UGCFlow?",
        answer:
          "UGCFlow is pre-launch. Join the waitlist to receive updates and be considered for early onboarding with your beauty or skincare brand.",
      },
    ],
    related: [
      {
        label: "UGC collection platform",
        href: "/ugc-collection-platform",
        copy: "How customer photos and videos are collected alongside written reviews.",
      },
      {
        label: "WhatsApp review collection",
        href: "/whatsapp-review-collection",
        copy: "Why WhatsApp is the first channel and how to use it responsibly.",
      },
      {
        label: "How skincare brands can collect better product reviews",
        href: "/blog/skincare-product-reviews-guide",
        copy: "A practical guide to prompts, timing and customer media for beauty brands.",
      },
      {
        label: "Shopify review collection",
        href: "/shopify-review-collection",
        copy: "The full post-delivery review workflow for Shopify D2C brands.",
      },
    ],
    ctaTitle: "Ask for the review that helps the next customer choose.",
    ctaCopy:
      "Join the UGCFlow early-access list and tell us about your skincare or beauty brand. We will share onboarding news when it is ready.",
  },
};

export const landingPageList = Object.values(landingPages);
