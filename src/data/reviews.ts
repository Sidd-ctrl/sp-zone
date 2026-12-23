import type { Review } from '@/types';

type Row = [author: string, rating: number, daysAgo: number, title: string, body: string];

/** Sample reviews written for the demonstration catalogue. */
const rows: Record<string, Row[]> = {
  'veyra-quiet-7': [
    [
      'Ritika Mohanty',
      5,
      6,
      'Finally quiet on the train',
      'The hum of the AC coach just goes away. I charge them once a week.',
    ],
    [
      'Farhan Qureshi',
      4,
      19,
      'Great sound, firm fit',
      'Clamp was tight for the first few days, then it eased. Calls are clear.',
    ],
    [
      'Meenal Joshi',
      5,
      41,
      'Worth it for work from home',
      'I wear them six hours a day and my ears do not hurt.',
    ],
  ],
  'veyra-drum-mini': [
    ['Deepak Nair', 5, 9, 'Loud for its size', 'Filled our terrace without any distortion.'],
    [
      'Ananya Rout',
      4,
      27,
      'Survived the rain',
      'Got caught in a shower on a trek and it kept playing. Wish it had an aux port.',
    ],
  ],
  'lumeo-slate-14': [
    [
      'Karthik Rao',
      5,
      12,
      'Light and quiet',
      'Fans barely spin for coding and browsing. Battery lasts through my classes.',
    ],
    [
      'Sneha Kulkarni',
      4,
      33,
      'Lovely screen',
      'Matte display is a relief near a window. Speakers are average.',
    ],
  ],
  'oriv-n3': [
    [
      'Imran Sheikh',
      5,
      4,
      'Camera surprised me',
      'Night photos at a wedding came out sharp with no flash.',
    ],
    [
      'Pooja Das',
      4,
      15,
      'Smooth and slim',
      'Scrolling feels great. The back does pick up fingerprints.',
    ],
    [
      'Vikram Sethi',
      4,
      38,
      'Good value',
      'Full charge in about 45 minutes. No charger in the box though.',
    ],
  ],
  'voltic-20k': [
    ['Naveen Reddy', 5, 8, 'Charges my laptop too', 'Got me through a four-hour power cut.'],
    [
      'Lipsa Behera',
      4,
      22,
      'Solid but heavy',
      'You feel it in a small bag. Charging speed is excellent.',
    ],
  ],
  'oriv-pebble-buds': [
    [
      'Zoya Khan',
      4,
      5,
      'Comfortable for small ears',
      'First pair that does not fall out when I run.',
    ],
    [
      'Rahul Menon',
      4,
      29,
      'Good calls',
      'People can hear me at the bus stop. Bass is a little soft.',
    ],
  ],
  'noor-heavy-tee': [
    ['Aditya Pradhan', 5, 7, 'Proper thick cotton', 'Ten washes in and the collar is still flat.'],
    [
      'Simran Kaur',
      4,
      18,
      'Size down if unsure',
      'It really is oversized. I took one size smaller and love it.',
    ],
  ],
  'noor-selvedge-jacket': [
    [
      'Joel Fernandes',
      5,
      11,
      'Stiff at first, great now',
      'After a month it moves with me. The stitching is very clean.',
    ],
    [
      'Tanvi Shah',
      4,
      36,
      'Beautiful indigo',
      'Colour rubs off on light clothes for the first few wears.',
    ],
  ],
  'noor-handloom-kurta': [
    [
      'Subrat Panda',
      5,
      14,
      'Perfect for Raja',
      'Light, airy and the colour is even nicer in daylight.',
    ],
    ['Harsh Vardhan', 4, 31, 'Lovely fabric', 'Needs a hot iron, but the texture is worth it.'],
  ],
  'strida-aero-runner': [
    [
      'Priyanka Sahoo',
      5,
      3,
      'My knees are happy',
      'Did a half marathon in them after a week of use.',
    ],
    ['Manoj Pillai', 4, 25, 'Very light', 'Great on roads, a bit slippery on wet tiles.'],
  ],
  'strida-sand-chelsea': [
    [
      'Arjun Malhotra',
      4,
      10,
      'Sharp looking',
      'Got compliments on day one. Keep a suede brush handy.',
    ],
    [
      'Neha Bhatt',
      5,
      44,
      'Gift for my husband',
      'Fit was true to size and the sole is comfortable.',
    ],
  ],
  'marlow-penny-loafers': [
    [
      'Sameer Gokhale',
      5,
      16,
      'Office staple',
      'The leather creased nicely and the lining does not rub.',
    ],
    ['Rohan Iyer', 4, 52, 'Break them in slowly', 'Two days of stiffness, then very comfortable.'],
  ],
  'tamba-gooseneck-kettle': [
    [
      'Aishwarya Hegde',
      5,
      9,
      'Better coffee instantly',
      'The slow pour makes a real difference to my filter brew.',
    ],
    [
      'Kabir Anand',
      5,
      30,
      'Looks great on the counter',
      'Handle never gets hot. Works fine on induction.',
    ],
  ],
  'tamba-morning-mug': [
    ['Madhumita Jena', 5, 5, 'Chai stays hot', 'Thick walls, smooth rim, comfortable handle.'],
    ['Prateek Jain', 4, 21, 'Simple and sturdy', 'Survived the dishwasher daily for months.'],
  ],
  'kaya-stoneware-vase': [
    [
      'Ishita Banerjee',
      5,
      13,
      'Even better in person',
      'The finish is soft and sandy. Mine leans a tiny bit, which I like.',
    ],
    ['Leena Thomas', 5, 47, 'Packed very well', 'Arrived without a scratch. Two stems are enough.'],
  ],
  'alba-vitamin-c-serum': [
    [
      'Divya Krishnan',
      4,
      6,
      'Visible in three weeks',
      'My old acne marks are lighter. No sting at all.',
    ],
    ['Gaurav Mishra', 4, 24, 'Absorbs fast', 'Not sticky even in humid weather.'],
  ],
  'alba-cloud-cream': [
    ['Sana Mirza', 5, 8, 'Saved my winter skin', 'A pea-sized amount covers the whole face.'],
    ['Bhavna Patel', 4, 35, 'Gentle', 'No perfume, no breakouts. The jar could be bigger.'],
  ],
  'vana-charcoal-soap': [
    [
      'Suresh Nayak',
      5,
      12,
      'Fresh smell',
      'The eucalyptus is mild and it lathers well in hard water.',
    ],
    ['Kritika Rana', 4, 28, 'Lasts a month', 'Keep it on a dry dish and it holds up.'],
  ],
  'ferro-hex-set': [
    [
      'Abhishek Dubey',
      5,
      10,
      'All I need at home',
      'The grip is rough enough to hold with sweaty hands.',
    ],
    [
      'Nandini Rao',
      4,
      40,
      'Slight rubber smell',
      'It faded after two days near a window. Weights are accurate.',
    ],
  ],
  'savasana-grip-mat': [
    ['Shreya Ghosh', 5, 7, 'No more slipping', 'Downward dog without sliding, finally.'],
    ['Varun Chopra', 4, 26, 'Good cushioning', 'Kind to my knees. Takes a day to lie fully flat.'],
  ],
  'ferro-steel-bottle': [
    ['Alok Ranjan', 4, 9, 'Light and clean', 'No metallic taste. It does sweat with ice water.'],
    ['Mitali Sen', 5, 32, 'Leakproof', 'Lives in my laptop bag and has never spilled.'],
  ],
  'monsoon-cartographer': [
    [
      'Debasmita Kar',
      5,
      11,
      'Stayed with me',
      'The chapters on the shifting coastline are stunning.',
    ],
    [
      'Nikhil Varma',
      5,
      37,
      'A slow, lovely read',
      'Take your time with it. The hardcover is beautifully made.',
    ],
  ],
  'folio-ruled-notebook': [
    [
      'Trisha Dutta',
      5,
      6,
      'No bleed-through',
      'Even with a wet fountain pen. The paper feels lovely.',
    ],
    ['Yash Agarwal', 4, 23, 'Great pocket size', 'I would buy a dotted version too.'],
  ],
  'folio-brass-pen': [
    [
      'Gopal Krishnan',
      5,
      15,
      'Writes on the first stroke',
      'Smooth nib, a little feedback, well balanced.',
    ],
    ['Ruhi Sharma', 4, 42, 'My daily pen now', 'Fine line suits small handwriting.'],
  ],
  'kite-orbit-pad': [
    ['Sahil Verma', 5, 4, 'Sticks feel precise', 'Paired with my phone and PC in seconds.'],
    ['Ayesha Siddiqui', 4, 20, 'Comfortable grips', 'Triggers are a bit light for racing games.'],
  ],
  'kite-frost-65': [
    [
      'Rishabh Tandon',
      5,
      8,
      'Quiet and clean',
      'My desk mates are thankful. The typing sound is soft and deep.',
    ],
    [
      'Pallavi Nanda',
      5,
      34,
      'Gorgeous in white',
      'It is an ISO layout, so check the Enter key shape first.',
    ],
  ],
  'kite-dart-mouse': [
    ['Aryan Kapoor', 5, 5, 'Feels weightless', 'Tracking is flawless even on a wooden desk.'],
    ['Mohit Saxena', 4, 17, 'Battery is excellent', 'I charge it every second Sunday.'],
  ],
  'meridian-noir-38': [
    ['Kavya Subramanian', 5, 13, 'Understated', 'The size suits my wrist and the strap is soft.'],
    ['Ashok Patnaik', 4, 39, 'Elegant', 'Hard to read in the dark, but it looks superb.'],
  ],
  'meridian-clubmaster': [
    ['Dhruv Bedi', 4, 7, 'Great for driving', 'Glare from wet roads is properly reduced.'],
    ['Sonal Mehra', 5, 30, 'Classic shape', 'Light on the nose and the case is sturdy.'],
  ],
  'marlow-card-wallet': [
    [
      'Vivek Bansal',
      5,
      9,
      'Already darkening nicely',
      'Holds four cards and a few notes without bulging.',
    ],
    ['Rhea Dsouza', 5, 45, 'Neat stitching', 'You can tell it was done by hand. Good gift.'],
  ],
};

export function getReviews(productId: string): Review[] {
  return (rows[productId] ?? []).map(([author, rating, daysAgo, title, body], index) => ({
    id: `${productId}-${index}`,
    author,
    rating,
    title,
    body,
    daysAgo,
  }));
}

/** Share of 5 to 1 star ratings that averages out to the product's score. */
export function ratingBreakdown(rating: number): { stars: number; share: number }[] {
  const weights = [5, 4, 3, 2, 1].map((stars) => {
    const distance = stars - (rating + 0.35);
    return { stars, weight: Math.exp(-(distance * distance) / 0.9) + 0.015 };
  });
  const sum = weights.reduce((total, entry) => total + entry.weight, 0);
  return weights.map(({ stars, weight }) => ({ stars, share: weight / sum }));
}
