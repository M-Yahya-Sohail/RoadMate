export const DEMO_USER = {
  name: "Bilal",
  fullName: "Bilal Ahmed",
  email: "bilal.ahmed@roadmate.pk",
  vehicleType: "Car",
  vehicleModel: "Suzuki Swift 2021",
};

export const PROBLEM_CATEGORIES = [
  {
    id: "flat-tyre",
    title: "Flat Tyre",
    countLabel: "4 guides",
    icon: "tire-repair",
    tone: "accent",
  },
  {
    id: "battery",
    title: "Battery",
    countLabel: "3 guides",
    icon: "battery-alert",
    tone: "accent",
  },
  {
    id: "overheating",
    title: "Overheating",
    countLabel: "3 guides",
    icon: "thermostat",
    tone: "primary",
  },
  {
    id: "brakes",
    title: "Brakes",
    countLabel: "2 guides",
    icon: "car-repair",
    tone: "primary",
  },
  {
    id: "fuel",
    title: "Fuel Issue",
    countLabel: "2 guides",
    icon: "local-gas-station",
    tone: "primary",
  },
  {
    id: "warning-lights",
    title: "Warning Lights",
    countLabel: "5 guides",
    icon: "warning",
    tone: "warning",
  },
];

export const GUIDES = [
  {
    id: "flat-tyre-safely",
    title: "Changing a Flat Tyre Safely",
    vehicleTag: "Car • SUV",
    vehicleType: "Car",
    category: "Tyre",
    readTime: "8 min read",
    level: "Beginner",
    savedOffline: true,
    summary:
      "Wheel chocking, safe jack placement, and star-pattern lug tightening.",
    safetyWarning:
      "Pull completely off the road onto firm, level ground. Turn on hazard lights, engage the parking brake, and place wheel chocks. Consult a qualified mechanic for damaged rims, seized lug nuts, or active highway lanes.",
    diagramTitle: "Star-Pattern Lug Sequence",
    diagramNote: "Optional visual / short clip",
    steps: [
      {
        step: 1,
        title: "Secure the vehicle & chock wheels",
        detail:
          "Shift into Park (or 1st gear), pull the handbrake firmly, and wedge a heavy stone or chock behind the tyre diagonally opposite the flat.",
      },
      {
        step: 2,
        title: "Loosen lug nuts a half-turn",
        detail:
          "Before lifting the car, turn each lug nut counter-clockwise by half a turn while the tyre still grips the ground.",
      },
      {
        step: 3,
        title: "Position jack at the pinch weld",
        detail:
          "Place the jack under the reinforced metal notch near the flat wheel and raise until the tyre clears the ground by 5 cm.",
      },
      {
        step: 4,
        title: "Swap tyre & hand-tighten nuts",
        detail:
          "Remove the lug nuts, slide the spare onto the hub studs, and hand-tighten every nut until snug.",
      },
      {
        step: 5,
        title: "Lower & torque in a star pattern",
        detail:
          "Lower the car to the ground, remove the jack, and tighten lug nuts firmly in a star sequence. Check spare tyre pressure at the next station.",
      },
    ],
  },
  {
    id: "jump-start-battery",
    title: "Jump-Starting a Dead Battery",
    vehicleTag: "Car",
    vehicleType: "Car",
    category: "Battery",
    readTime: "6 min read",
    level: "Beginner",
    savedOffline: true,
    summary:
      "Correct red and black clamp order to protect your alternator and ECU.",
    safetyWarning:
      "Do not lean directly over lead-acid batteries or jump-start a cracked/leaking battery. Keep metal tools away from positive terminals and seek professional help if smoke or sparks occur.",
    diagramTitle: "Jump Cable Connection Order",
    diagramNote: "Optional visual / short clip",
    steps: [
      {
        step: 1,
        title: "Turn off ignition & accessories",
        detail:
          "Switch off headlights, AC, radio, and ignition in both vehicles before connecting any jumper cables.",
      },
      {
        step: 2,
        title: "Connect red clamp to dead battery (+)",
        detail:
          "Attach the positive red clamp to the positive (+) terminal of the discharged battery.",
      },
      {
        step: 3,
        title: "Connect second red clamp to donor (+)",
        detail:
          "Attach the other red clamp to the positive (+) terminal of the healthy donor battery.",
      },
      {
        step: 4,
        title: "Connect black clamps safely",
        detail:
          "Attach one black clamp to the donor negative (-) terminal and the other black clamp to an unpainted metal ground on the dead car.",
      },
      {
        step: 5,
        title: "Start donor car, then dead car",
        detail:
          "Let the donor engine run for a couple of minutes, start your vehicle, and remove cables in reverse order.",
      },
    ],
  },
  {
    id: "motorcycle-chain-tension",
    title: "Adjusting Motorcycle Chain Tension",
    vehicleTag: "Motorcycle",
    vehicleType: "Motorcycle",
    category: "Engine",
    readTime: "10 min read",
    level: "Beginner",
    savedOffline: false,
    summary:
      "Measure chain slack, align rear axle markers, and tighten locknuts.",
    safetyWarning:
      "Never inspect or adjust a moving chain with the engine running. Support the motorcycle securely and visit a mechanic if chain links are kinked or sprockets are hooked.",
    diagramTitle: "Chain Slack & Axle Alignment",
    diagramNote: "Optional visual / short clip",
    steps: [
      {
        step: 1,
        title: "Place motorcycle upright & in neutral",
        detail:
          "Put the bike on its center stand or stable paddock stand on level ground with the transmission in neutral.",
      },
      {
        step: 2,
        title: "Measure vertical chain slack",
        detail:
          "Push the lower chain run up and down midway between sprockets and check free play against your owner manual.",
      },
      {
        step: 3,
        title: "Loosen rear axle nut & adjusters",
        detail:
          "Loosen the axle nut and turn both left and right adjuster bolts evenly to set proper slack.",
      },
      {
        step: 4,
        title: "Verify rear wheel alignment",
        detail:
          "Confirm the alignment index marks match equally on both sides of the swingarm.",
      },
      {
        step: 5,
        title: "Tighten axle nut & re-check slack",
        detail:
          "Firmly tighten the rear axle nut and locknuts, spin the wheel, and re-verify slack.",
      },
    ],
  },
  {
    id: "engine-overheating-checklist",
    title: "Engine Overheating Checklist",
    vehicleTag: "Car • Motorcycle",
    vehicleType: "Car",
    category: "Engine",
    readTime: "5 min read",
    level: "Beginner",
    savedOffline: true,
    summary: "Safe cool-down steps before checking coolant reservoir levels.",
    safetyWarning:
      "Never open a hot radiator cap—pressurized boiling coolant can cause severe burns. If steam is pouring out or coolant leaks heavily, stop and call a mechanic.",
    diagramTitle: "Cool-Down & Coolant Check",
    diagramNote: "Optional visual / short clip",
    steps: [
      {
        step: 1,
        title: "Pull over safely & turn off AC",
        detail:
          "Move out of traffic safely, turn off the AC compressor, and keep the engine idling briefly if safe before shutting off.",
      },
      {
        step: 2,
        title: "Let the engine cool down",
        detail:
          "Turn off the engine and wait at least 30–45 minutes for temperature to drop before touching cooling components.",
      },
      {
        step: 3,
        title: "Inspect coolant reservoir level",
        detail:
          "Check the translucent overflow reservoir first rather than removing a hot radiator cap.",
      },
      {
        step: 4,
        title: "Check for visible leaks or hoses",
        detail:
          "Look underneath for coolant puddles or split hoses while keeping clear of belts and fans.",
      },
      {
        step: 5,
        title: "Top up only when cool & monitor gauge",
        detail:
          "Once cool, top up appropriate coolant/water if safe and watch the temperature needle closely on short trips.",
      },
    ],
  },
];

export const COMMUNITY_POSTS = [
  {
    id: "post-mirror-cg125",
    type: "Looking for Part",
    status: "Open",
    title: "Need left side mirror for Honda CG 125",
    excerpt:
      "Mine cracked in parking; looking for an OEM or clean 10mm thread mirror today.",
    description:
      "My left mirror glass cracked after a parking lot tip-over. Looking for a clean OEM or standard 10mm thread mirror around Gulberg or Liberty today so I can ride home safely before dusk.",
    author: "Hamza Tariq",
    initials: "HT",
    location: "Gulberg, Lahore",
    vehicleLabel: "Motorcycle • Honda CG 125 (2022)",
    timeAgo: "2h ago",
    repliesCount: 3,
    photoTitle: "Mount bracket photo",
    photoSubtitle: "10mm clockwise thread",
    canResolve: true,
    comments: [
      {
        id: "c1",
        author: "Usman Raza",
        timeAgo: "1h ago",
        text: "I have an extra Atlas Honda OEM left mirror in Gulberg III. Sent you a quick message!",
      },
      {
        id: "c2",
        author: "Salman Butt",
        timeAgo: "45m ago",
        text: "Make sure to check the rubber boot collar too—the 2022 model uses a slightly wider nut.",
      },
      {
        id: "c3",
        author: "Tariq Mehmood",
        timeAgo: "20m ago",
        text: "If Usman's doesn't fit, McLeod Road auto market stays open until 8 PM.",
      },
    ],
  },
  {
    id: "post-battery-altis",
    type: "Help",
    status: null,
    title: "Battery drains overnight on Toyota Corolla Altis",
    excerpt:
      "12V battery is 6 months old, but car won't crank after sitting 10 hours. Could it be a trunk light or parasitic draw?",
    description:
      "12V battery is 6 months old, but car won't crank after sitting 10 hours. Could it be a trunk light or parasitic draw? Dome light switch is off.",
    author: "Bilal Ahmed",
    initials: "BA",
    location: "Lahore",
    vehicleLabel: "Car • Corolla Altis 2019",
    timeAgo: "4h ago",
    repliesCount: 5,
    photoTitle: null,
    photoSubtitle: null,
    canResolve: false,
    comments: [
      {
        id: "c4",
        author: "Kamran Ali",
        timeAgo: "2h ago",
        text: "Check if the boot light switch stays pressed when the trunk closes.",
      },
    ],
  },
  {
    id: "post-alto-filter",
    type: "Offering Part",
    status: "Open",
    title: "Stock air filter & spark plug set for Alto",
    excerpt:
      "Unused spare set left over after selling my Suzuki Alto 660cc. Happy to pass along to a local owner.",
    description:
      "Unused spare set left over after selling my Suzuki Alto 660cc. Happy to pass along to a local owner in Lahore.",
    author: "Farhan Niazi",
    initials: "FN",
    location: "Model Town, Lahore",
    vehicleLabel: "Car • Suzuki Alto 660cc",
    timeAgo: "6h ago",
    repliesCount: 1,
    photoTitle: null,
    photoSubtitle: null,
    canResolve: false,
    comments: [
      {
        id: "c5",
        author: "Bilal Ahmed",
        timeAgo: "3h ago",
        text: "Thanks! I can pick it up near Model Town Park.",
      },
    ],
  },
];

export const CONVERSATIONS = [
  {
    id: "chat-usman",
    recipientName: "Usman Raza",
    initials: "UR",
    statusText: "Active recently",
    contextBanner: "Offering Part • Side Mirror (Honda CG 125) • Gulberg",
    contextPreview: "Re: Honda CG 125 Side Mirror",
    lastMessage: "Yes, I still have the OEM left mirror.",
    timestamp: "10:42 AM",
    unreadCount: 2,
    messages: [
      {
        id: "m1",
        sender: "them",
        text: "Salam Bilal, I saw your post about the CG 125 left mirror. I have a clean OEM spare sitting in my garage.",
        time: "10:36 AM",
      },
      {
        id: "m2",
        sender: "me",
        text: "Walaikum Salam! That helps a lot. Does it have the standard 10mm thread?",
        time: "10:39 AM • Read",
      },
      {
        id: "m3",
        sender: "them",
        text: "Yes, standard 10mm clockwise thread. I can meet near Main Market Gulberg around 5:30 PM if that works.",
        time: "10:42 AM",
      },
    ],
  },
  {
    id: "chat-kamran",
    recipientName: "Kamran Ali",
    initials: "KA",
    statusText: "Last seen yesterday",
    contextBanner: "Help • Battery drains overnight (Corolla Altis)",
    contextPreview: "Re: Corolla Battery Issue",
    lastMessage: "Check if the boot light switch stays pressed.",
    timestamp: "Yesterday",
    unreadCount: 0,
    messages: [
      {
        id: "m4",
        sender: "them",
        text: "Check if the boot light switch stays pressed.",
        time: "Yesterday",
      },
    ],
  },
  {
    id: "chat-farhan",
    recipientName: "Farhan Niazi",
    initials: "FN",
    statusText: "Active recently",
    contextBanner: "Offering Part • Air Filter & Spark Plug Set (Alto)",
    contextPreview: "Re: Alto Air Filter Set",
    lastMessage: "Thanks! I can pick it up near Model Town Park.",
    timestamp: "Mon",
    unreadCount: 0,
    messages: [
      {
        id: "m5",
        sender: "me",
        text: "Thanks! I can pick it up near Model Town Park.",
        time: "Mon",
      },
    ],
  },
];
