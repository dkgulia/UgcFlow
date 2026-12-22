import { images, type EditorialImage } from "@/lib/content";
import type { FaqItem } from "@/lib/seo";

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  script?: { label: string; body: string };
};

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  readingTime: string;
  datePublished: string;
  dateModified: string;
  image: EditorialImage;
  imageAlt: string;
  imageCaption: string;
  takeaways: string[];
  sections: BlogSection[];
  faqs: FaqItem[];
  relatedLinks: { label: string; href: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-collect-product-reviews-on-shopify",
    title: "How to Collect Product Reviews on Shopify After Delivery",
    metaTitle: "How to Collect Reviews on Shopify After Delivery | UGCFlow",
    metaDescription:
      "A practical guide to collecting product reviews on Shopify after delivery: timing, channel choice, message examples, product-specific prompts and a simple review routine.",
    excerpt:
      "A review request works best when it arrives after the product is open, the ask is specific, and replying takes less than a minute. Here is a practical post-delivery workflow for Shopify brands.",
    category: "Shopify reviews",
    readingTime: "8 min read",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    image: images.heroSerum,
    imageAlt:
      "An amber glass serum bottle on a pale wooden stand in soft sunlight.",
    imageCaption:
      "Illustrative editorial photograph via Unsplash. Not customer content.",
    takeaways: [
      "Trigger review requests from delivery, not checkout, and give the customer time to use the product.",
      "Ask one clear, product-specific question instead of sending a generic feedback form.",
      "Make replies possible in the channel the customer already uses, and make photos or videos optional.",
      "Keep review requests separate from promotions, respect opt-outs and never pressure customers for positive reviews.",
    ],
    sections: [
      {
        heading: "Why post-delivery timing changes the ask",
        paragraphs: [
          "A review request sent at checkout asks the customer to imagine an experience they have not had yet. A request sent after delivery can refer to the product they have actually opened, worn, used or tasted. That small difference changes the quality of the reply.",
          "Timing is not about finding a magic number of days. It is about matching the ask to the product's usage cycle. A cleanser may be used the same evening; a serum or supplement may need a few weeks before a customer can say anything meaningful. The right trigger starts with delivery and leaves room for real use.",
        ],
      },
      {
        heading: "Map the post-delivery review workflow",
        paragraphs: [
          "Before choosing a tool, write down the steps a review request needs to go through. A clear workflow makes it easier to spot where reviews get delayed or lost.",
        ],
        bullets: [
          "Order fulfilled and delivery confirmed in Shopify.",
          "Wait an appropriate period for the product to be opened and used.",
          "Send a short review request with the product name and a clear reason for writing.",
          "Let the customer reply with a rating, words, a photo or a video without creating an account.",
          "Store the review with the customer, product, order and permission details.",
          "Follow up only when needed, and never pressure the customer to change a negative review.",
        ],
      },
      {
        heading: "Pick a channel customers actually answer",
        paragraphs: [
          "Email is familiar and works well for some audiences. WhatsApp feels more like a conversation, which can suit brands that already speak to customers there. SMS can be direct but may feel intrusive if the relationship is thin. The best channel is the one your customers have agreed to use with you.",
          "Whichever channel you choose, the rules are similar: contact people who opted in, identify your brand clearly, keep the request focused on feedback and make opting out easy. If you use WhatsApp, you need a WhatsApp Business account, approved message templates and customer consent.",
        ],
      },
      {
        heading: "Write a review request that is easy to answer",
        paragraphs: [
          "A good request is short, specific and low-pressure. It names the product, asks about one part of the experience and tells the customer what kind of reply would help. Avoid sounding like a marketing campaign or a customer satisfaction survey.",
        ],
        script: {
          label: "Example WhatsApp review request",
          body:
            "Hi [First name], this is [Brand name]. We hope your [product name] arrived safely. If you have had a chance to use it, we would love to hear how it felt for you — a few words, a photo or a short video all help. There is no pressure, and you can reply STOP if you would prefer not to hear from us on WhatsApp.",
        },
      },
      {
        heading: "Ask product-specific questions",
        paragraphs: [
          "Generic prompts produce generic reviews. Product-specific prompts give the customer a starting point without putting words in their mouth.",
        ],
        bullets: [
          "Skincare: How did the texture feel, and how did you use it in your routine?",
          "Haircare: How did it feel during application, and how did your hair feel afterwards?",
          "Apparel: How was the fit compared with what you expected?",
          "Food and beverage: How did you use it, and what stood out about the taste or texture?",
          "Home goods: Where did you use it, and how does it fit into your space?",
        ],
      },
      {
        heading: "Make photos and videos optional, not a hurdle",
        paragraphs: [
          "Visual reviews are valuable, but they require more effort than a few sentences. Invite photos and videos as an option, never as the price of entry. Customers who do not want to share media should still be able to leave a useful text review.",
          "If you want media, explain what would be helpful. 'A quick photo of how it looks in your routine' is easier to act on than 'send us content'. Keep the request natural and do not ask customers to make claims they cannot support.",
        ],
      },
      {
        heading: "Build a simple review routine",
        paragraphs: [
          "The teams that collect consistent feedback treat review requests as a routine, not a one-off launch. Keep the process small enough to maintain.",
        ],
        bullets: [
          "Review incoming feedback weekly and tag it by product and theme.",
          "Reply to customers who ask a question or raise a problem, even if they also left a review.",
          "Track which products receive specific, useful feedback and which prompts need adjusting.",
          "Ask for permission before repurposing a customer's words, photo or video in marketing.",
          "Never filter out negative feedback by pressuring customers or hiding honest reviews.",
        ],
      },
      {
        heading: "Where UGCFlow fits",
        paragraphs: [
          "UGCFlow is being built to run this loop for Shopify D2C brands: connect a store, use delivered orders to time a WhatsApp review request, and bring reviews, customer photos and videos into one dashboard. The product is pre-launch and invite-only. If you want to follow its progress or be considered for early onboarding, you can join the waitlist.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long after delivery should I ask for a review?",
        answer:
          "There is no universal delay. Give the customer enough time to receive and use the product. A quickly used item may be reviewed within days, while a skincare routine or supplement may need more time before feedback is meaningful.",
      },
      {
        question: "Can I offer a discount in exchange for a review?",
        answer:
          "Rules differ by platform and jurisdiction, and incentives can create compliance problems. If you ever consider an incentive, do not condition it on a positive review, and check the applicable Shopify, advertising and consumer protection requirements first.",
      },
      {
        question: "Do I need a review app to ask for reviews?",
        answer:
          "You can start manually, but sending individual messages and tracking replies in spreadsheets becomes difficult as orders grow. A structured workflow helps keep requests timely, replies organized and consent details recorded.",
      },
    ],
    relatedLinks: [
      {
        label: "Shopify review collection with UGCFlow",
        href: "/shopify-review-collection",
      },
      {
        label: "How to collect photo and video reviews on Shopify",
        href: "/blog/how-to-collect-photo-and-video-reviews-on-shopify",
      },
      {
        label: "WhatsApp review requests after delivery",
        href: "/blog/whatsapp-review-requests-after-delivery",
      },
    ],
  },
  {
    slug: "how-to-collect-photo-and-video-reviews-on-shopify",
    title: "How to Collect Photo and Video Reviews on Shopify",
    metaTitle: "How to Collect Photo and Video Reviews on Shopify | UGCFlow",
    metaDescription:
      "Learn how to collect photo and video reviews on Shopify: specific asks, low-friction replies, sample messages, consent and practical ways to organize customer media.",
    excerpt:
      "Photo and video reviews show how a product looks and works in real life. The secret is not a bigger incentive — it is a clearer ask, less friction and proper permission.",
    category: "Photo and video UGC",
    readingTime: "7 min read",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    image: images.ugcHands,
    imageAlt:
      "A customer holding a glass dropper bottle above an open book in warm light.",
    imageCaption:
      "Illustrative editorial photograph via Unsplash. Not customer content.",
    takeaways: [
      "Ask for a specific kind of media tied to the product the customer received.",
      "One clear media request is easier to answer than a long content brief.",
      "Always make text reviews possible when a customer does not want to share photos or video.",
      "Confirm usage permission and keep media organized with its review and product context.",
    ],
    sections: [
      {
        heading: "Why visual reviews are worth asking for",
        paragraphs: [
          "Written reviews explain what a customer thought. Photos and short videos show how the product looks in a real home, on real skin or in everyday use. That can answer questions a product page cannot: the actual colour, texture, scale, packaging or application.",
          "The goal is not polished advertising content. A slightly imperfect phone photo from a customer is often more useful because it shows the product in the conditions the next shopper will experience it.",
        ],
      },
      {
        heading: "Make the ask specific",
        paragraphs: [
          "Customers are not professional content creators. If the request is vague, they will either skip it or guess. Tie the media ask to the product and the moment after delivery.",
        ],
        bullets: [
          "Ask for one photo rather than a set of five.",
          "Mention the setting: shelf, vanity, kitchen counter, outfit or routine.",
          "For video, ask for 10 to 15 seconds of use rather than a produced testimonial.",
          "Explain why it helps: 'so other customers can see the texture' is clearer than 'send us UGC'.",
          "Keep the ask optional so customers can leave a written review instead.",
        ],
      },
      {
        heading: "Reduce friction in the reply",
        paragraphs: [
          "Every extra step lowers the chance of a reply: downloading an app, creating an account, uploading to a portal, resizing a file or remembering a hashtag. The fewer steps between the request and the customer's camera roll, the easier it is to say yes.",
          "Messaging channels such as WhatsApp let customers reply with a photo or video directly from their phone. If you collect media through a form instead, make sure it works on mobile, accepts common file formats and tells the customer what happens next.",
        ],
      },
      {
        heading: "A simple request you can adapt",
        paragraphs: [
          "Keep the message friendly and concrete. The example below asks for either a review or a photo, so the customer does not feel forced into sharing media.",
        ],
        script: {
          label: "Example photo review request",
          body:
            "Hi [First name], it's [Brand name]. We hope you're enjoying your [product name]. If you have a minute, we'd love to hear how it's working for you. A short review helps, and if you're comfortable sharing a quick photo of it in your routine, that would help other customers see it too. Either way is genuinely useful.",
        },
      },
      {
        heading: "Get permission before you repurpose",
        paragraphs: [
          "A customer sharing a photo in a review conversation is not automatically permission to use it in ads, emails or social posts. Before repurposing content, confirm what the customer is comfortable with and keep a record of that permission.",
        ],
        bullets: [
          "Ask separately about use on product pages, social media, paid ads and email.",
          "Explain whether the content will be edited, cropped or used with the customer's name.",
          "Do not assume permission from a public post or a tagged photo.",
          "Respect a customer's request to remove or stop using their content.",
          "Follow the advertising and disclosure rules that apply to your brand and market.",
        ],
      },
      {
        heading: "Organize media so it stays useful",
        paragraphs: [
          "A folder full of camera-roll files quickly becomes unusable. Store media with enough context to find it later: the product, rating, review text, customer details, date and permission status.",
          "A simple structure is enough at first: one library, consistent product names and a status for whether each asset can be used. What matters is that someone on your team can find a relevant photo without scrolling through old chats.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        bullets: [
          "Asking for photo and video reviews before the customer has received the product.",
          "Sending a long brief that feels like unpaid creative work.",
          "Requiring a public social post, which adds pressure and platform-specific rules.",
          "Using customer photos in ads without clear permission.",
          "Editing a customer's words or media in a way that changes their meaning.",
          "Ignoring customers who leave a written review without media — they still gave you useful feedback.",
        ],
      },
      {
        heading: "Where UGCFlow fits",
        paragraphs: [
          "UGCFlow is being built so Shopify brands can request reviews, photos and short videos in one post-delivery WhatsApp conversation, then manage the submissions in a dashboard. It is pre-launch and in active build. The UGC collection page explains the planned workflow in more detail.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I offer a gift card for a photo review?",
        answer:
          "Incentives add legal and platform compliance considerations, and they can bias feedback. If you use one, make sure it is not conditional on a positive rating and check the rules that apply to your market and platform first.",
      },
      {
        question: "Do photo reviews have to be professional quality?",
        answer:
          "No. Authentic phone photos and short videos are usually more useful to shoppers than studio-quality content because they show the product in real conditions.",
      },
      {
        question: "Can I collect video reviews through WhatsApp?",
        answer:
          "Customers can reply with video in a WhatsApp conversation. For business-initiated requests, you still need a WhatsApp Business account, approved templates, customer opt-in and a clear explanation of how the content may be used.",
      },
    ],
    relatedLinks: [
      {
        label: "UGC collection platform with UGCFlow",
        href: "/ugc-collection-platform",
      },
      {
        label: "How to collect product reviews on Shopify",
        href: "/blog/how-to-collect-product-reviews-on-shopify",
      },
      {
        label: "How to collect UGC for D2C brands",
        href: "/blog/how-to-collect-ugc-for-d2c-brands",
      },
    ],
  },
  {
    slug: "whatsapp-review-requests-after-delivery",
    title: "WhatsApp Review Requests After Delivery: A Practical Guide",
    metaTitle: "WhatsApp Review Requests After Delivery: A Guide | UGCFlow",
    metaDescription:
      "Plan WhatsApp review requests after delivery: business account and opt-in rules, timing, message structure, reply options and responsible measurement.",
    excerpt:
      "WhatsApp can make a review request feel like a short follow-up rather than a campaign. That personal feel only works when consent, timing and message quality come first.",
    category: "WhatsApp",
    readingTime: "8 min read",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    image: images.ritualHands,
    imageAlt:
      "A person in a white robe holding a blue glass skincare bottle while applying serum.",
    imageCaption:
      "Illustrative editorial photograph via Unsplash. Not customer content.",
    takeaways: [
      "WhatsApp works best as a post-delivery follow-up, not a blast to every contact.",
      "You need a WhatsApp Business account, approved templates and customer opt-in before sending business-initiated requests.",
      "A good request names the product, asks one clear question and makes opt-out easy.",
      "Measure replies and review quality, not just messages sent.",
    ],
    sections: [
      {
        heading: "Why WhatsApp can suit review requests",
        paragraphs: [
          "Most customers already use WhatsApp to talk to people and businesses they know. A review request there can feel like a natural follow-up: brief, conversational and easy to answer from the same phone the customer used to buy.",
          "That advantage disappears if the message feels like a broadcast. WhatsApp is a personal channel, and customers notice when a brand treats it carelessly. The standard is higher than 'did the message deliver?' — it is 'was this message welcome and relevant?'",
        ],
      },
      {
        heading: "Get the prerequisites right",
        paragraphs: [
          "Before planning a single request, confirm the account and consent basics. These are not technicalities; they determine whether you can message customers at all.",
        ],
        bullets: [
          "Use a WhatsApp Business account with a clear display name and a number customers recognize.",
          "Register and get approval for the message templates you plan to use for business-initiated review requests.",
          "Message only customers who have opted in to receive WhatsApp updates from your brand.",
          "Keep a record of consent and honor opt-out requests promptly.",
          "Follow WhatsApp's Business Messaging Policies and the consumer protection rules that apply to your market.",
        ],
      },
      {
        heading: "Find the right moment",
        paragraphs: [
          "The strongest signal is delivery, not checkout. Once an order is marked delivered, wait long enough for the customer to open the product and form an opinion. For a product used immediately, that may be a few days. For skincare, haircare or supplements, it may be longer.",
          "Avoid asking on the same day as delivery, especially late at night. The review request should feel considerate of the customer's time, not automated for its own sake.",
        ],
      },
      {
        heading: "Structure the message around one ask",
        paragraphs: [
          "An approved template still needs to be well written. Use the customer's first name and the product name if your template supports variables. Identify the brand, ask about one thing and make the next step obvious.",
        ],
        script: {
          label: "Example review request template",
          body:
            "Hi [First name], it's [Brand name]. We hope your [product name] arrived safely. If you have a moment, we'd love to hear how it's been for you — a few words, a photo or a short video all help. Reply STOP if you'd prefer not to receive WhatsApp messages from us.",
        },
      },
      {
        heading: "Make replying easy",
        paragraphs: [
          "Do not send a customer to a long survey when a simple reply will do. Ask for the review directly in the thread. If your workflow uses a rating scale, explain how to reply. If you want media, make it optional.",
          "The customer should be able to respond with a rating, a few sentences, a photo or a video without opening a separate app or creating an account. The easier the reply, the more likely the feedback reflects the customer's actual experience rather than the effort they were willing to spend.",
        ],
      },
      {
        heading: "Respect opt-out and frequency",
        paragraphs: [
          "Review requests are still business messages. If a customer opts out, stop. Do not re-send from another number or add them to a different list. Keep review requests separate from promotional campaigns so customers can hear about their order without being marketed at every time.",
        ],
        bullets: [
          "Send one review request per order unless the customer engages.",
          "Do not send repeated reminders within a short period.",
          "Make the opt-out instruction clear and act on it quickly.",
          "Never argue with a customer or ask them to remove an honest negative review.",
        ],
      },
      {
        heading: "Measure what matters",
        paragraphs: [
          "It is easy to count messages sent. It is more useful to understand whether the request produced meaningful feedback. Track request replies, completed reviews, media submissions and opt-out requests by product.",
          "Those numbers do not need to be complicated. Even a simple weekly review of what came back can show whether the timing, wording or product selection needs to change. Do not invent benchmarks from another brand and assume they apply to yours.",
        ],
      },
      {
        heading: "Where UGCFlow fits",
        paragraphs: [
          "UGCFlow is being built as a WhatsApp-first review and UGC collection platform for Shopify D2C brands. It is designed to connect delivered orders to approved WhatsApp review requests and organize the replies in one dashboard. It is pre-launch; the WhatsApp review collection page covers the planned workflow and requirements.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I send WhatsApp review requests without opt-in?",
        answer:
          "No. Business-initiated review requests should go only to customers who have agreed to receive WhatsApp messages from your brand, using a WhatsApp Business account and approved templates.",
      },
      {
        question: "What should a review request template say?",
        answer:
          "Identify the brand, reference the product or order, ask one clear feedback question, explain that a photo or video is optional and include an opt-out instruction. Avoid promotional language and pressure.",
      },
      {
        question: "Can I send review requests from my personal WhatsApp?",
        answer:
          "No. Use a WhatsApp Business account and approved templates. Bulk messaging from a personal number is not appropriate for brand communications and risks account restrictions.",
      },
    ],
    relatedLinks: [
      {
        label: "WhatsApp review collection with UGCFlow",
        href: "/whatsapp-review-collection",
      },
      {
        label: "Shopify review collection with UGCFlow",
        href: "/shopify-review-collection",
      },
      {
        label: "How to collect product reviews on Shopify",
        href: "/blog/how-to-collect-product-reviews-on-shopify",
      },
    ],
  },
  {
    slug: "how-to-collect-ugc-for-d2c-brands",
    title: "How to Collect UGC for a Small D2C Brand",
    metaTitle: "How to Collect UGC for a Small D2C Brand | UGCFlow",
    metaDescription:
      "A practical UGC collection guide for small D2C brands: what counts as UGC, how to ask after delivery, permission and credit, organization and avoiding fake content.",
    excerpt:
      "You do not need a large creator budget to build a customer content library. Start with a clear moment, a simple ask and a reliable way to store permission and files.",
    category: "UGC strategy",
    readingTime: "7 min read",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    image: images.clayMask,
    imageAlt:
      "A customer with a white clay face mask holding an avocado against a warm wall.",
    imageCaption:
      "Illustrative editorial photograph via Unsplash. Not customer content.",
    takeaways: [
      "UGC is customer-created content about your product, including reviews, photos, videos and unboxing moments.",
      "Ask about one specific product or use case so the customer knows what to share.",
      "Permission should cover each channel where you plan to use the content.",
      "Keep media and context together so your team can find and reuse assets responsibly.",
    ],
    sections: [
      {
        heading: "What counts as UGC?",
        paragraphs: [
          "User-generated content is content a customer creates about your product: a review with a photo, a short application video, a shelf shot, an unboxing clip or a social post. It can be polished or rough, public or privately submitted.",
          "For a small brand, the most practical UGC is usually something a customer can create in under a minute after using the product. That is easier to ask for than a produced testimonial and often more useful to shoppers because it is real.",
        ],
      },
      {
        heading: "Start with a specific moment",
        paragraphs: [
          "The best time to ask depends on what the customer is doing. A review request after delivery can reference the product they received and invite a relevant visual. A content request months later has less context and feels more like a favour.",
        ],
        bullets: [
          "Skincare: a photo of the product on a vanity or a short clip of texture on the back of a hand.",
          "Haircare: a before-and-after styling shot, shared voluntarily, or a short clip of application.",
          "Fashion: a mirror photo showing fit and styling.",
          "Food and beverage: a quick clip of preparation or serving.",
          "Home: a photo of the product in the space where it is actually used.",
        ],
      },
      {
        heading: "Ask in a channel that feels natural",
        paragraphs: [
          "Many small brands collect UGC through WhatsApp because it is where customers already reply with photos and videos. Email can work too, but attaching media is often an extra step. A dedicated upload form can be tidy, yet it introduces another link and more friction.",
          "Choose one reliable way to receive media, make the request clear and make sure someone on the team actually checks and organizes what arrives. A channel that collects files nobody reviews is not a workflow.",
        ],
      },
      {
        heading: "Make the ask small and specific",
        paragraphs: [
          "Do not ask for 'content'. Ask for one useful thing. The example below offers a text review as an equal option so the request does not feel like unpaid work.",
        ],
        script: {
          label: "Example UGC request",
          body:
            "Hi [First name], it's [Brand name]. We hope you're enjoying [product name]. If you'd like to share a quick photo or a short video of how you use it, it would really help other customers see it in real life. A short written review is just as helpful. If we'd like to use your photo on our page later, we'll ask first.",
        },
      },
      {
        heading: "Handle permission and credit properly",
        paragraphs: [
          "Consent is the foundation of a usable UGC library. A customer sharing a photo with you does not mean you can use it everywhere. Be clear about where you would like to use it and ask before you publish.",
        ],
        bullets: [
          "Ask separately about website, social organic, paid ads and email.",
          "Explain whether you will edit or crop the content and whether the customer will be credited.",
          "Record what was agreed, when and for which channels.",
          "Never imply endorsement of a health claim the customer did not make.",
          "Remove content if a customer later withdraws permission, where the platform and law allow.",
        ],
      },
      {
        heading: "Organize content as it arrives",
        paragraphs: [
          "A working library is more useful than a huge one. As submissions arrive, label them with the product, review, customer, media type and permission status. If a customer sends a great photo but no review, ask for a few words before you use it.",
          "For a small team, a simple spreadsheet or dashboard is enough at first. The important thing is that you can find a usable image from last month without scrolling through six group chats.",
        ],
      },
      {
        heading: "Avoid fake or forced UGC",
        paragraphs: [
          "Do not write reviews on behalf of customers, invent photo captions or pressure customers into leaving positive feedback. Fake or manipulated content damages trust and may break platform and advertising rules.",
          "Likewise, do not reject honest critical feedback from your collection process. A customer who had a mixed experience can still provide useful feedback. Respond to problems directly and use only content the customer genuinely agreed to share.",
        ],
      },
      {
        heading: "Where UGCFlow fits",
        paragraphs: [
          "UGCFlow is being built to make this process less manual for Shopify D2C brands: request reviews and media through a post-delivery WhatsApp conversation and keep submissions organized in one dashboard. It is pre-launch and invite-only; the UGC collection platform page covers the planned workflow.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between UGC and influencer content?",
        answer:
          "UGC is generally created by customers or everyday users about your product. Influencer content is usually created through a paid or agreed partnership. The same content can have different disclosure and permission requirements, so check the rules that apply.",
      },
      {
        question: "Can I use UGC in paid ads?",
        answer:
          "Only with permission that covers paid advertising and in line with applicable advertising and platform rules. A customer agreeing to a website feature may not have agreed to paid ads, so ask specifically.",
      },
      {
        question: "How do I get customers to share photos?",
        answer:
          "Ask after they have received and used the product, request one specific kind of photo or short video, make it optional and make replying easy through a channel like WhatsApp.",
      },
    ],
    relatedLinks: [
      {
        label: "UGC collection platform with UGCFlow",
        href: "/ugc-collection-platform",
      },
      {
        label: "How to collect photo and video reviews on Shopify",
        href: "/blog/how-to-collect-photo-and-video-reviews-on-shopify",
      },
      {
        label: "Beauty and skincare review collection",
        href: "/solutions/beauty-skincare",
      },
    ],
  },
  {
    slug: "skincare-product-reviews-guide",
    title: "How Skincare Brands Can Collect Better Product Reviews",
    metaTitle: "How Skincare Brands Can Collect Better Product Reviews | UGCFlow",
    metaDescription:
      "A practical guide for skincare and beauty brands: what makes product reviews useful, post-delivery timing, product-specific prompts, photos and responsible claims.",
    excerpt:
      "For skincare, 'I love it' is a start, not a review. Better feedback explains texture, feel, routine and the customer's experience over time — without turning reviews into medical claims.",
    category: "Beauty and skincare",
    readingTime: "8 min read",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    image: images.spaMask,
    imageAlt:
      "A customer relaxing with a warm clay treatment mask during a facial.",
    imageCaption:
      "Illustrative editorial photograph via Unsplash. Not customer content.",
    takeaways: [
      "Ask after the customer has had time to use the product in their routine.",
      "Product-specific prompts about texture, finish, scent or routine produce more useful feedback than generic requests.",
      "Photos and short videos add context but must be voluntary and collected with clear permission.",
      "Keep review prompts focused on customer experience and avoid requesting medical or guaranteed-result claims.",
    ],
    sections: [
      {
        heading: "What makes skincare feedback useful?",
        paragraphs: [
          "A skincare shopper wants to know how a product behaves: how it feels, how much to use, how it layers, how it sits under makeup or sunscreen and how it fits into an existing routine. A review that captures one of those details helps the next customer far more than a five-star rating with no words.",
          "That does not mean every review must be long. A useful review can be two honest sentences. The goal is to make the specific details easier to recall by asking a better question.",
        ],
      },
      {
        heading: "Ask after enough time has passed",
        paragraphs: [
          "Some products can be reviewed quickly: a cleanser's scent, foam and how skin feels after washing. Others, like a serum or moisturiser, may need days or weeks of regular use before a customer has a meaningful opinion.",
          "Start with delivery, then add time appropriate to the product. If you sell a range with different usage cycles, do not force every item into the same delay. A simple per-product wait period is better than asking about a night cream the day it arrives.",
        ],
      },
      {
        heading: "Prompt for the details that matter",
        paragraphs: [
          "Include one specific prompt in the review request or landing experience. One is usually enough; a long list feels like homework and can make the reply sound like a form.",
        ],
        bullets: [
          "Texture: lightweight, rich, gel-like, creamy, watery, sticky or silky.",
          "Finish: dewy, matte, soft-focus, hydrated or comfortable under makeup.",
          "Routine: morning, evening, after cleansing, before sunscreen or layered with other products.",
          "Sensory details: scent, packaging, ease of dispensing and how much is needed.",
          "Experience over time: how skin felt after a few days or weeks, without promising a medical outcome.",
          "Skin context: whether the customer has dry, oily, combination or sensitive skin, if they choose to share it.",
        ],
      },
      {
        heading: "A review request that sounds human",
        paragraphs: [
          "Skincare customers can tell when a message is copied from a generic template. Reference the exact product and keep the ask light. The example below is a starting point, not a script to send unchanged to every product.",
        ],
        script: {
          label: "Example skincare review request",
          body:
            "Hi [First name], it's [Brand name]. We hope your [product name] has found a place in your routine. If you're comfortable sharing, we'd love to know how the texture felt and how you used it — a short review or a quick photo helps other customers understand what to expect.",
        },
      },
      {
        heading: "Invite photos and videos with care",
        paragraphs: [
          "Visual feedback is useful for skincare: a product on a bathroom shelf, the texture swatched on a hand, the packaging in real light or a short clip of application. Invite it as an option, not an obligation, and be specific about what would be helpful.",
          "Before using customer media in marketing, get clear permission. If a customer shares a before-and-after voluntarily, do not turn it into a promise of results. Keep the context of their own experience and follow advertising standards for beauty products in your market.",
        ],
      },
      {
        heading: "Keep claims responsible",
        paragraphs: [
          "Review collection should not push customers into making medical claims or guarantees. Ask about experience, feel and routine rather than cures, diagnoses or outcomes. If a customer reports irritation or an adverse reaction, respond appropriately and follow your product safety and customer care processes; do not simply edit the feedback into a positive testimonial.",
          "Avoid selectively publishing only glowing reviews or pressuring unhappy customers to remove their comments. Trust comes from showing a range of honest experiences and responding well when something goes wrong.",
        ],
      },
      {
        heading: "Organize feedback by product and theme",
        paragraphs: [
          "As reviews arrive, tag them by product and recurring theme: texture, packaging, scent, layering, routine fit or questions. That turns scattered comments into something your product and customer teams can actually learn from.",
          "For example, repeated comments that a moisturiser pills under sunscreen may point to a usage instruction that needs clarifying. A pattern of questions about how to layer a serum may point to a missing FAQ. Feedback is most valuable when someone reads it.",
        ],
      },
      {
        heading: "Where UGCFlow fits",
        paragraphs: [
          "UGCFlow is being built for beauty and skincare D2C brands that want to collect product reviews, photos and routine videos through WhatsApp after Shopify delivery and manage them in one dashboard. It is pre-launch and in active build. The beauty and skincare solutions page describes the planned workflow and requirements.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a skincare brand wait before requesting a review?",
        answer:
          "It depends on the product. A cleanser or mask may be reviewed within days of delivery, while a serum or moisturiser may need a couple of weeks of use. Set a reasonable wait period per product rather than one delay for the whole catalogue.",
      },
      {
        question: "Can skincare customers share before-and-after photos?",
        answer:
          "They can choose to share photos of their experience, but the brand should collect clear permission and avoid turning those photos into guaranteed or medical result claims. Follow the advertising rules that apply in your market.",
      },
      {
        question: "Is WhatsApp allowed for skincare review requests?",
        answer:
          "Yes, when you use a WhatsApp Business account, approved templates and customer opt-in, and follow WhatsApp's policies. UGCFlow is being designed around that compliant workflow.",
      },
    ],
    relatedLinks: [
      {
        label: "Beauty and skincare solutions with UGCFlow",
        href: "/solutions/beauty-skincare",
      },
      {
        label: "UGC collection platform with UGCFlow",
        href: "/ugc-collection-platform",
      },
      {
        label: "How to collect UGC for D2C brands",
        href: "/blog/how-to-collect-ugc-for-d2c-brands",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
