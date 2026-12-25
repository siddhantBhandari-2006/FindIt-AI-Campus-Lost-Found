// Helper to create dates relative to today so demo items always look fresh.
function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
}

function isoDaysAgo(days, hourOffset = 0) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(date.getHours() - hourOffset);
  return date.toISOString();
}

// 14 realistic campus reports with intentional high-confidence, strong,
// unmatched, and already-returned items so Smart Matching shines immediately.
export function createSeedItems() {
  return [
    // --- HIGH CONFIDENCE PAIR 1: Hydro Flask Bottle ---
    {
      id: 'item-101',
      type: 'lost',
      status: 'open',
      title: 'Matte Black Hydro Flask Bottle',
      category: 'Bottles',
      description:
        '32oz matte black insulated stainless steel water bottle with a small mountain sticker near the bottom and a black straw lid.',
      location: 'Central Library',
      specificSpot: '2nd floor quiet study area',
      date: daysAgo(2),
      color: 'Black',
      brand: 'Hydro Flask',
      image: null,
      contactName: 'Maya Patel',
      contactInfo: 'maya.patel@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(2, 4),
    },
    {
      id: 'item-201',
      type: 'found',
      status: 'open',
      title: 'Black Insulated Water Bottle w/ Sticker',
      category: 'Bottles',
      description:
        'Found a black metal Hydro Flask tumbler with a mountain decal on the side and flip straw cap. Left it with the front desk staff.',
      location: 'Central Library',
      specificSpot: 'Ground floor lobby desk',
      date: daysAgo(1),
      color: 'Black',
      brand: 'Hydro Flask',
      image: null,
      contactName: 'Library Front Desk',
      contactInfo: 'desk.library@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(1, 2),
    },

    // --- HIGH CONFIDENCE PAIR 2: AirPods Pro ---
    {
      id: 'item-102',
      type: 'lost',
      status: 'open',
      title: 'Apple AirPods Pro in Clear Case',
      category: 'Electronics',
      description:
        'White Apple AirPods Pro 2nd gen inside a clear silicone protective case with a tiny silver carabiner clip.',
      location: 'Student Union',
      specificSpot: 'Coffee lounge corner sofa',
      date: daysAgo(3),
      color: 'White',
      brand: 'Apple',
      image: null,
      contactName: 'Liam Chen',
      contactInfo: 'liam.chen@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(3, 5),
    },
    {
      id: 'item-202',
      type: 'found',
      status: 'open',
      title: 'White Earbuds in Clear Protective Case',
      category: 'Electronics',
      description:
        'Picked up a charging case containing white Apple earbuds inside a transparent case with a metal clip. Currently kept at the Union info booth.',
      location: 'Student Union',
      specificSpot: 'Food court booth #4',
      date: daysAgo(3),
      color: 'White',
      brand: 'Apple',
      image: null,
      contactName: 'Chloe Kim',
      contactInfo: 'chloe.kim@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(3, 1),
    },

    // --- HIGH CONFIDENCE PAIR 3: Honda Car Key + Lanyard ---
    {
      id: 'item-103',
      type: 'lost',
      status: 'open',
      title: 'Honda Car Key on Blue Lanyard',
      category: 'Keys',
      description:
        'Silver and black Honda car key fob attached to a navy blue campus lanyard along with one brass dorm key.',
      location: 'Rec Center & Gym',
      specificSpot: 'Men’s locker room bench',
      date: daysAgo(1),
      color: 'Blue',
      brand: 'Honda',
      image: null,
      contactName: 'Noah Brooks',
      contactInfo: 'noah.brooks@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(1, 6),
    },
    {
      id: 'item-203',
      type: 'found',
      status: 'open',
      title: 'Car Key Fob with Navy Lanyard',
      category: 'Keys',
      description:
        'Found a Honda key fob with a small brass key hooked to a blue university lanyard near the locker hallway.',
      location: 'Rec Center & Gym',
      specificSpot: 'Equipment checkout counter',
      date: daysAgo(0),
      color: 'Navy',
      brand: 'Honda',
      image: null,
      contactName: 'Gym Staff',
      contactInfo: 'reccenter@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(0, 3),
    },

    // --- STRONG MATCH PAIR 4: Student ID Card ---
    {
      id: 'item-104',
      type: 'lost',
      status: 'open',
      title: 'Student ID Card – Aarav Sharma',
      category: 'ID & Cards',
      description:
        'University student ID card inside a dark grey vertical plastic sleeve with a metro transit pass behind it.',
      location: 'Engineering Hall',
      specificSpot: 'Lecture room 304',
      date: daysAgo(4),
      color: 'Grey',
      brand: '',
      image: null,
      contactName: 'Aarav Sharma',
      contactInfo: 'aarav.s@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(4, 3),
    },
    {
      id: 'item-204',
      type: 'found',
      status: 'open',
      title: 'Campus ID Pass in Dark Sleeve',
      category: 'ID & Cards',
      description:
        'Found a college student card in a gray card sleeve with a transit card tucked inside. Message with your full name to verify.',
      location: 'Cafeteria',
      specificSpot: 'Near north exit tables',
      date: daysAgo(3),
      color: 'Grey',
      brand: '',
      image: null,
      contactName: 'Sofia Alvarez',
      contactInfo: 'sofia.a@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(3, 8),
    },

    // --- STRONG MATCH PAIR 5: Olive Green Backpack ---
    {
      id: 'item-105',
      type: 'lost',
      status: 'open',
      title: 'Olive Green JanSport Backpack',
      category: 'Bags',
      description:
        'Medium olive green canvas backpack with leather bottom, a calculus textbook, and a blue spiral notebook inside.',
      location: 'Science Building',
      specificSpot: 'Auditorium B, back row',
      date: daysAgo(5),
      color: 'Olive',
      brand: 'JanSport',
      image: null,
      contactName: 'Hannah Lee',
      contactInfo: 'hannah.lee@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(5, 2),
    },
    {
      id: 'item-205',
      type: 'found',
      status: 'open',
      title: 'Green Canvas Backpack w/ Math Book',
      category: 'Bags',
      description:
        'Found an unattended green backpack containing a calculus book and spiral notes. Safe with campus security near the north side.',
      location: 'Central Library',
      specificSpot: 'West stairwell landing',
      date: daysAgo(4),
      color: 'Green',
      brand: 'JanSport',
      image: null,
      contactName: 'Campus Security',
      contactInfo: 'security@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(4, 5),
    },

    // --- UNMATCHED OPEN ITEMS (so board feels realistic, not artificially 100% paired) ---
    {
      id: 'item-106',
      type: 'lost',
      status: 'open',
      title: 'TI-84 Plus CE Graphing Calculator',
      category: 'Electronics',
      description:
        'Teal/blue Texas Instruments TI-84 Plus CE calculator with a small initials label on the sliding cover.',
      location: 'Computer Lab Center',
      specificSpot: 'Lab 102, workstation 14',
      date: daysAgo(2),
      color: 'Blue',
      brand: 'Texas Instruments',
      image: null,
      contactName: 'Ethan Wright',
      contactInfo: 'ethan.w@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(2, 9),
    },
    {
      id: 'item-206',
      type: 'found',
      status: 'open',
      title: 'Tortoiseshell Prescription Glasses',
      category: 'Accessories',
      description:
        'Brown tortoiseshell eyeglasses left without a case on the window ledge outside the chemistry wing.',
      location: 'Science Building',
      specificSpot: '2nd floor hallway ledge',
      date: daysAgo(1),
      color: 'Brown',
      brand: '',
      image: null,
      contactName: 'Priya Nair',
      contactInfo: 'priya.nair@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(1, 7),
    },

    // --- RESOLVED / RETURNED EXAMPLES ---
    {
      id: 'item-107',
      type: 'lost',
      status: 'returned',
      title: 'Dark Grey North Face Hoodie',
      category: 'Clothing',
      description:
        'Size M charcoal zip-up hoodie with embroidered white logo on the chest.',
      location: 'Campus Quad',
      specificSpot: 'Bench near fountain',
      date: daysAgo(8),
      color: 'Grey',
      brand: 'North Face',
      image: null,
      contactName: 'Daniel Park',
      contactInfo: 'daniel.p@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(8, 3),
    },
    {
      id: 'item-207',
      type: 'found',
      status: 'returned',
      title: 'Silver Casio Digital Watch',
      category: 'Accessories',
      description:
        'Classic silver stainless steel Casio wristwatch returned to its owner via the dorm reception.',
      location: 'North Dorms',
      specificSpot: 'Common room table',
      date: daysAgo(7),
      color: 'Silver',
      brand: 'Casio',
      image: null,
      contactName: 'North Dorm RA',
      contactInfo: 'northdorms@campus.edu',
      isMine: false,
      createdAt: isoDaysAgo(7, 4),
    },
  ];
}
