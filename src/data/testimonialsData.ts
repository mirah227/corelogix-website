export interface CustomerReview {
  id: string;
  /** Exact verbatim wording from the customer's review */
  quote: string;
  /** Optional customer name (leave undefined if not provided/permitted) */
  customerName?: string;
  /** Optional star rating 1-5 (only rendered when an actual rating is provided) */
  rating?: number;
  /** Source label (e.g. "WhatsApp Review") */
  source?: string;
  /** Optional path to original review screenshot */
  screenshotPath?: string;
}

/**
 * CORELOGIX Customer Reviews
 *
 * How to add a new review:
 * 1. Append a new object to CUSTOMER_REVIEWS below.
 * 2. Paste the exact wording in `quote`.
 * 3. Add `customerName` only if provided and permitted.
 * 4. Add `rating` (1–5) only if an actual numerical star rating was given.
 */
export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'review-luggage-condition',
    quote:
      "Thank you so much ma'am. All my luggage came in good condition without any fault and the customer service was very nice. I will surely recommend you to my friends 😊",
    source: 'WhatsApp Review',
    screenshotPath: '/assets/aistudio/IMG-20261121-WA0009_da264a14.jpg',
  },
  {
    id: 'review-stressfree',
    quote: 'Oh, yeah. Thank you so much for today. It was stressfree.',
    source: 'WhatsApp Review',
    screenshotPath: '/assets/aistudio/IMG-20261121-WA0006_13f7d100.jpg',
  },
  {
    id: 'review-nice-secure',
    quote:
      'My honest review. Overall the service was really nice and secure. I would recommend for anyone out there',
    source: 'WhatsApp Review',
    screenshotPath: '/assets/aistudio/IMG-20261121-WA0008_a2a5d00e.jpg',
  },
  {
    id: 'review-calm-rider',
    quote:
      'Overall,it was very nice. And the rider was very calm too. I even referred you to some of my friends',
    source: 'WhatsApp Review',
    screenshotPath: '/assets/aistudio/IMG-20261121-WA0010_f3a2f5a8.jpg',
  },
  {
    id: 'review-referred-many',
    quote:
      'Omo I was referred by many people o😂. Everybody was just reposting your logistics stuff',
    source: 'WhatsApp Review',
    screenshotPath: '/assets/aistudio/IMG-20261121-WA0012_786a3702.jpg',
  },
  {
    id: 'review-business-good-condition',
    quote:
      'It was nice doing business with you, All of my stuff are in good condition. Thank you',
    source: 'WhatsApp Review',
    screenshotPath: '/assets/aistudio/IMG-20261121-WA0004_2847ee09.jpg',
  },
  {
    id: 'review-highly-good-condition',
    quote: 'They are highly in good condition. Thank you',
    source: 'WhatsApp Review',
    screenshotPath: '/assets/aistudio/IMG-20261121-WA0007_8db487a0.jpg',
  },
];
