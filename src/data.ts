// ============================================================
// Sample content — ALL hardcoded (wizard-of-oz). No AI, no news API.
// The Detail-Level slider swaps between the stored `summaries`.
// The "AI assistant" replies from `chat` via keyword match (see lib.ts).
// ============================================================

export type DetailLevel = 'bullets' | 'short' | 'balanced' | 'indepth'

export type Category =
  | 'Environment' | 'Technology' | 'Health' | 'World'
  | 'Science' | 'Culture' | 'Local' | 'Economy'

export interface Article {
  id: string
  category: Category
  topics: string[]          // used by the trigger-topic filter
  readTime: string
  heavy?: boolean           // emotionally heavy (would be softened/filtered)
  important?: boolean       // important local/safety news — kept even if heavy
  headline: string
  source: string
  summaries: Record<DetailLevel, string[]>  // each level = array of paragraphs/bullets
  chat: { q: string; a: string }[]
}

// Topics a user can mute in their Anxiety Profile.
export const TRIGGER_TOPICS = [
  'War / Conflict',
  'Pandemic / Health',
  'Violence',
  'Natural disasters',
  'Politics',
  'Economy',
  'Climate',
  'Crime',
] as const

export const ARTICLES: Article[] = [
  {
    id: 'climate-summit',
    category: 'Environment',
    topics: ['Climate', 'Politics'],
    readTime: '2 min',
    headline: 'Global leaders agree on new steps to support clean energy',
    source: 'Reuters (example)',
    summaries: {
      bullets: [
        '• Countries agreed on shared steps to expand clean energy.',
        '• New funding is aimed at helping vulnerable communities adapt.',
        '• Progress will be reviewed together again next year.',
      ],
      short: ['Leaders agreed on practical steps to grow clean energy and support communities most affected by climate change.'],
      balanced: [
        'At this week’s meeting, countries agreed on a set of concrete steps to expand clean energy and protect communities most affected by a changing climate.',
        'The plan includes shared funding and a commitment to review progress together next year, which observers described as a calm but meaningful step forward.',
      ],
      indepth: [
        'Representatives from dozens of countries met this week and reached agreement on a shared set of steps to accelerate the move toward clean energy.',
        'The agreement pairs new funding with support for communities that are most exposed to climate impacts, with an emphasis on practical, fundable measures rather than distant targets.',
        'Analysts noted that the tone was constructive and that countries committed to reviewing their progress together again next year — a structure intended to keep momentum without creating alarm.',
      ],
    },
    chat: [
      { q: 'why does this matter', a: 'It matters because countries agreed on stronger, shared commitments to expand clean energy and support the communities most affected by climate change — steps that can reduce harm over time.' },
      { q: 'what happens next', a: 'The countries plan to review their progress together again next year. In the meantime, the new funding is meant to start reaching vulnerable communities.' },
      { q: 'is this good news', a: 'It’s generally seen as a calm, constructive step forward — not a sudden fix, but real cooperation that builds on earlier agreements.' },
    ],
  },
  {
    id: 'ai-tutor',
    category: 'Technology',
    topics: ['Technology'],
    readTime: '3 min',
    headline: 'New learning tool helps students study at their own pace',
    source: 'TechDaily (example)',
    summaries: {
      bullets: [
        '• A new study tool adapts to each student’s pace.',
        '• It gives gentle, instant feedback as they learn.',
        '• Early users report feeling less stressed about studying.',
      ],
      short: ['A new learning tool adapts to each student’s pace and offers instant, encouraging feedback.'],
      balanced: [
        'A new learning tool adjusts to each student’s individual pace and gives instant, supportive feedback as they work through material.',
        'Early users say it helped them feel more confident and less stressed about studying.',
      ],
      indepth: [
        'Developers have released a learning tool designed to adapt to the pace of each individual student rather than pushing everyone through the same fixed path.',
        'As students work, the tool offers instant, encouraging feedback and quietly adjusts difficulty, aiming to keep learning steady and low-pressure.',
        'In early trials, users reported feeling more confident and noticeably less stressed about studying, though the developers note it works best alongside, not instead of, teachers.',
      ],
    },
    chat: [
      { q: 'how does it work', a: 'It watches how a student is doing and gently adjusts the difficulty and feedback to match their pace — the goal is steady, low-pressure progress.' },
      { q: 'is it replacing teachers', a: 'No — the developers say it works best alongside teachers, as a supportive study aid rather than a replacement.' },
    ],
  },
  {
    id: 'community-garden',
    category: 'Culture',
    topics: ['Culture'],
    readTime: '2 min',
    headline: 'Neighbourhood turns an empty lot into a shared garden',
    source: 'City Notes (example)',
    summaries: {
      bullets: [
        '• Residents transformed an unused lot into a community garden.',
        '• Neighbours now share tools, seeds, and the harvest.',
        '• Organisers hope to start two more gardens next spring.',
      ],
      short: ['Residents turned an empty lot into a thriving shared garden that brings the neighbourhood together.'],
      balanced: [
        'Over a few months, residents transformed an unused lot into a shared community garden where neighbours grow vegetables together.',
        'Organisers say the space has become a quiet gathering point and they hope to open two more gardens next spring.',
      ],
      indepth: [
        'What began as a cleanup of an unused lot has grown into a thriving community garden, tended by residents who share tools, seeds, and the harvest.',
        'Beyond the vegetables, neighbours describe the space as a calm gathering point that has helped people get to know one another.',
        'Encouraged by the response, the organisers are now planning two more gardens for next spring.',
      ],
    },
    chat: [
      { q: 'how did it start', a: 'It started as a simple cleanup of an unused lot, which neighbours gradually turned into a shared garden.' },
      { q: 'can others join', a: 'Yes — organisers are planning two more gardens next spring and are welcoming new volunteers.' },
    ],
  },
  {
    id: 'space-telescope',
    category: 'Science',
    topics: ['Science'],
    readTime: '4 min',
    headline: 'Telescope captures a calm new view of a distant galaxy',
    source: 'SkyWatch (example)',
    summaries: {
      bullets: [
        '• A telescope captured a detailed image of a distant galaxy.',
        '• The view helps scientists understand how galaxies form.',
        '• Researchers called it a quietly remarkable result.',
      ],
      short: ['A telescope captured a strikingly detailed image of a distant galaxy, helping scientists study how galaxies form.'],
      balanced: [
        'Scientists released a strikingly detailed image of a distant galaxy captured by a space telescope.',
        'The view offers new clues about how galaxies take shape, and researchers described it as a quietly remarkable result.',
      ],
      indepth: [
        'A space telescope has captured an unusually detailed image of a galaxy far from our own, which scientists released this week.',
        'The image reveals structure that helps researchers piece together how galaxies form and change over very long timescales.',
        'Team members described the result as quietly remarkable — the kind of steady scientific progress that deepens understanding without any drama.',
      ],
    },
    chat: [
      { q: 'why is this important', a: 'Detailed images like this help scientists understand how galaxies form and evolve over time — it adds a small, solid piece to a very big puzzle.' },
    ],
  },
  {
    id: 'transit-strike',
    category: 'Local',
    topics: ['Politics', 'Economy'],
    readTime: '2 min',
    heavy: true,
    important: true,
    headline: 'Vienna transit strike to affect trams and buses this week',
    source: 'Wien Local (example)',
    summaries: {
      bullets: [
        '• A transit strike will disrupt trams and buses in Vienna this week.',
        '• U-Bahn lines are expected to run with delays.',
        '• The city suggests allowing extra travel time and checking routes.',
      ],
      short: ['A transit strike will disrupt Vienna’s trams and buses this week — allow extra travel time and check your route.'],
      balanced: [
        'A planned transit strike is expected to disrupt trams and buses across Vienna for parts of this week, with U-Bahn lines running with delays.',
        'The city recommends allowing extra travel time and checking routes before heading out. We’re keeping this in your feed because it affects daily local plans.',
      ],
      indepth: [
        'A planned strike by transit workers is set to disrupt trams and buses across Vienna for parts of this week, with several U-Bahn lines expected to run with delays.',
        'Officials are encouraging residents to allow extra travel time, check their routes in advance, and consider alternatives where possible.',
        'We’re keeping this story in your feed — even though it’s a bit stressful — because it directly affects everyday local plans and getting to work or class.',
      ],
    },
    chat: [
      { q: 'when is the strike', a: 'It is expected to affect parts of this week. Trams and buses will be disrupted and U-Bahn lines may run with delays — it’s worth checking your specific route before you leave.' },
      { q: 'what should i do', a: 'Allow extra travel time, check your route in advance, and consider alternatives. This one is kept in your feed because it affects daily local plans.' },
    ],
  },
  {
    id: 'air-quality',
    category: 'Health',
    topics: ['Pandemic / Health'],
    readTime: '2 min',
    heavy: true,
    headline: 'Health officials share simple tips as pollen season begins',
    source: 'Health Notes (example)',
    summaries: {
      bullets: [
        '• Pollen season is starting earlier this year.',
        '• Officials shared simple, practical tips for sensitive groups.',
        '• Most people can manage symptoms with everyday steps.',
      ],
      short: ['As pollen season begins, health officials shared simple, reassuring tips to help sensitive groups manage symptoms.'],
      balanced: [
        'Health officials say pollen season is beginning a little earlier this year and have shared simple, practical tips for people who are sensitive.',
        'They emphasise that most people can manage symptoms with everyday steps, and there is no cause for alarm.',
      ],
      indepth: [
        'Health officials note that pollen season is starting somewhat earlier this year and have offered a set of simple, practical tips for people who tend to be sensitive.',
        'Their advice focuses on everyday measures — timing outdoor activity, ventilating sensibly, and using familiar remedies — rather than anything drastic.',
        'Officials stressed a calm, manageable message: for most people, symptoms can be handled with ordinary steps, and there is no cause for alarm.',
      ],
    },
    chat: [
      { q: 'what are the tips', a: 'The advice is everyday and low-stress: time outdoor activity, ventilate sensibly, and use familiar remedies. Most people can manage symptoms with ordinary steps.' },
      { q: 'should i worry', a: 'Officials are clear that there’s no cause for alarm — the message is calm and practical, aimed at helping sensitive groups stay comfortable.' },
    ],
  },
  {
    id: 'small-business',
    category: 'Economy',
    topics: ['Economy'],
    readTime: '3 min',
    headline: 'Local bakeries team up to share a delivery service',
    source: 'Market Notes (example)',
    summaries: {
      bullets: [
        '• Several small bakeries joined to share one delivery service.',
        '• The shared model lowers costs for each shop.',
        '• Owners say it helps them compete without extra stress.',
      ],
      short: ['Small bakeries teamed up to share a single delivery service, cutting costs and easing pressure on each shop.'],
      balanced: [
        'A group of small bakeries has joined forces to share a single delivery service, splitting the cost between them.',
        'Owners say the shared approach lets them reach more customers without the stress and expense of going it alone.',
      ],
      indepth: [
        'Several independent bakeries in the area have teamed up to share a single delivery service rather than each paying for their own.',
        'By splitting the cost, each shop lowers its overhead while still reaching customers across the city.',
        'Owners describe it as a calm, cooperative solution that helps small businesses compete without taking on extra stress or debt.',
      ],
    },
    chat: [
      { q: 'how does sharing help', a: 'By splitting one delivery service between several shops, each bakery lowers its costs while still reaching customers — a cooperative way to compete without extra stress.' },
    ],
  },
  {
    id: 'distant-conflict',
    category: 'World',
    topics: ['War / Conflict', 'Violence'],
    readTime: '3 min',
    heavy: true,
    headline: 'Diplomats meet to discuss a path toward a regional ceasefire',
    source: 'World Desk (example)',
    summaries: {
      bullets: [
        '• Diplomats met to discuss steps toward a ceasefire.',
        '• Talks are described as early but constructive.',
        '• Aid groups are preparing to support affected civilians.',
      ],
      short: ['Diplomats met to discuss early steps toward a regional ceasefire, with aid groups preparing to help civilians.'],
      balanced: [
        'Diplomats from several countries met to discuss possible steps toward a ceasefire in an ongoing regional conflict.',
        'The talks were described as early but constructive, and humanitarian groups are preparing to support affected civilians.',
      ],
      indepth: [
        'Diplomats from several countries gathered this week to discuss possible first steps toward a ceasefire in a long-running regional conflict.',
        'Participants described the talks as early but constructive, focused on reducing harm to civilians and opening channels for aid.',
        'Humanitarian organisations said they are preparing to expand support for affected communities, and we’ve presented this in a calm, factual way to keep you informed without added distress.',
      ],
    },
    chat: [
      { q: 'why does this matter', a: 'Even early talks matter because they can open the door to reducing harm to civilians and allowing aid through. It’s presented calmly here to keep you informed without added distress.' },
    ],
  },
]

// Pre-written daily briefing script (for the audio player).
export const BRIEFING = {
  title: 'Your Daily Briefing',
  length: '5 min',
  intro: 'Good morning. Here’s a calm look at what’s happening today — just the essentials, in a steady tone.',
  items: [
    'First, global leaders agreed on practical new steps to support clean energy and the communities most affected by climate change.',
    'Closer to home, a transit strike will affect Vienna’s trams and buses this week, so allow a little extra travel time.',
    'In lighter news, a neighbourhood turned an empty lot into a shared community garden, and small bakeries are teaming up to share deliveries.',
  ],
  outro: 'That’s your briefing. You’re up to date — take the rest of the day at your own pace.',
}

export function briefingText(): string {
  return [BRIEFING.intro, ...BRIEFING.items, BRIEFING.outro].join(' ')
}
