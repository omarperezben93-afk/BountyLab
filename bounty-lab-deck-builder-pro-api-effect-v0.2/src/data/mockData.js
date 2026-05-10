export const ruleCategories = [
  'All',
  'Attacking',
  'Countering',
  'DON!!',
  'Leader',
  'Characters',
  'Events',
  'Triggers',
  'Turn Structure',
  'Deck Rules',
  'Keywords'
]

export const rulesDatabase = [
  {
    id: 'rule-attack-turn-played',
    question: 'Can a Character attack the turn it is played?',
    alternateWordings: ['summoning sickness', 'can new characters swing', 'attack same turn played'],
    category: 'Attacking',
    difficulty: 'Beginner',
    shortAnswer: 'Usually no. A Character cannot attack on the turn it was played unless an effect says otherwise.',
    beginnerExplanation:
      'Fresh Characters need a turn before they can attack. The big exception is a keyword or effect like Rush, which lets the card ignore that normal delay.',
    detailedExplanation:
      'Characters normally cannot attack during the turn they enter play. This restriction does not stop the Character from using eligible activated abilities unless that ability has its own timing or rest cost.',
    example:
      'You play a 3-cost Character during your Main phase. It sits there looking useful, but it cannot attack this turn unless it has Rush.',
    commonMistake:
      'Players often attach DON!! to a new Character and assume that makes it ready to attack. It does not.',
    relatedQuestionIds: ['rule-rush', 'rule-attach-don-new-character'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-active-characters',
    question: 'Can I attack active Characters?',
    alternateWordings: ['can I swing active bodies', 'attack upright characters', 'can leader attack active character'],
    category: 'Attacking',
    difficulty: 'Beginner',
    shortAnswer: 'Nope. You cannot attack active Characters unless an effect specifically lets you.',
    beginnerExplanation:
      'Normally, you can attack the opponent Leader or rested Characters. Active Characters are protected from normal attacks.',
    detailedExplanation:
      'Attack targets are restricted by the game rules. Some card effects create exceptions, but your default target list does not include active Characters.',
    example:
      'Your opponent has an active 5,000 power Character and a rested 3,000 power Character. You may attack the rested one, not the active one.',
    commonMistake:
      'Trying to clear active Characters by attacking them is a classic beginner trap. Use removal effects or wait until they rest.',
    relatedQuestionIds: ['rule-equal-power', 'rule-ko-vs-trash'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-equal-power',
    question: 'What happens if two Characters have the same power?',
    alternateWordings: ['equal power battle', 'ties in battle', 'same power attack'],
    category: 'Attacking',
    difficulty: 'Beginner',
    shortAnswer: 'The attacking card wins if its power is equal to or greater than the target after counters and effects.',
    beginnerExplanation:
      'You do not need to be bigger. Matching the target is enough to win the battle.',
    detailedExplanation:
      'After the Counter step and any relevant effects, compare power. If the attacker has equal or greater power than the attacked Character, that Character is KO’d. Against Leader, equal or greater power deals damage unless blocked or otherwise prevented.',
    example:
      'Your 5,000 power Leader attacks a 5,000 power Leader. If nothing changes, the attack connects.',
    commonMistake:
      'Beginners often think they need to beat power by 1,000. Equal is enough.',
    relatedQuestionIds: ['rule-counter-leader', 'rule-counter-character'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-counter-character',
    question: 'Can I counter when my Character is attacked?',
    alternateWordings: ['counter for character', 'protect my character with counter', 'counter step character attack'],
    category: 'Countering',
    difficulty: 'Beginner',
    shortAnswer: 'Yes. During the Counter step, you can use Counter cards to boost the attacked Character.',
    beginnerExplanation:
      'When your Character is attacked, you get a chance to defend it from your hand with Counter values or eligible Counter events.',
    detailedExplanation:
      'The defender may use Counter during the Counter step if the attacked target is their Leader or Character. Counter power applies for that battle only.',
    example:
      'Your 4,000 power Character is attacked by 5,000. You use a +2,000 Counter, making it 6,000 for that battle.',
    commonMistake:
      'Do not burn counters protecting a low-impact Character just because you can. Sometimes the correct play is letting it go.',
    relatedQuestionIds: ['rule-counter-leader', 'rule-2k-counter'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-counter-leader',
    question: 'Can I counter when my Leader is attacked?',
    alternateWordings: ['counter leader attack', 'protect leader', 'use counters on leader'],
    category: 'Countering',
    difficulty: 'Beginner',
    shortAnswer: 'Yes. You can counter when your Leader is attacked.',
    beginnerExplanation:
      'Your Leader can be defended with Counter cards from hand during the Counter step.',
    detailedExplanation:
      'The Counter step allows the defending player to increase the attacked Leader or Character power for the current battle by using valid Counter options.',
    example:
      'Opponent attacks your 5,000 Leader with 7,000. A +2,000 Counter brings you to 7,000, which is enough to stop it.',
    commonMistake:
      'Over-countering early can leave you with no hand later. Your Life is a resource, not a porcelain vase.',
    relatedQuestionIds: ['rule-equal-power', 'rule-life'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-don-every-turn',
    question: 'Do I add DON!! every turn?',
    alternateWordings: ['don each turn', 'how many don per turn', 'don ramp naturally'],
    category: 'DON!!',
    difficulty: 'Beginner',
    shortAnswer: 'Yes. During the DON!! phase, you normally add DON!! from your DON!! deck until the normal turn gain is applied.',
    beginnerExplanation:
      'Most turns, you add two DON!! to your cost area. The first player starts slower on the first turn.',
    detailedExplanation:
      'The standard progression adds DON!! from the DON!! deck at the start of your turn’s DON!! phase, with first-turn exceptions defined by turn order.',
    example:
      'Going second usually means you get to your bigger plays earlier, while going first often gets the first attack tempo.',
    commonMistake:
      'Forgetting DON!! math is how clean turns become soup. Count before you start playing cards.',
    relatedQuestionIds: ['rule-attach-don-new-character', 'rule-attached-don-end-turn'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'Medium'
  },
  {
    id: 'rule-main-effect-played',
    question: 'Can I use a Main effect the turn I play a card?',
    alternateWordings: ['main ability same turn', 'activate effect just played', 'use effect immediately'],
    category: 'Characters',
    difficulty: 'Beginner',
    shortAnswer: 'Usually yes, if the effect timing and cost allow it.',
    beginnerExplanation:
      'Being newly played stops normal attacking, not every effect. Read the timing and cost carefully.',
    detailedExplanation:
      'A card can use an effect during the correct timing window if all costs can be paid and no restriction prevents it. Effects that require resting the card need that card to be able to rest.',
    example:
      'If a Character has a Main effect that does not require attacking and you can pay the cost, you can often use it after playing the card.',
    commonMistake:
      'Treating every new Character like it cannot do anything. Attack restrictions are not the same as ability restrictions.',
    relatedQuestionIds: ['rule-rested-effect', 'rule-attach-don-new-character'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'Medium'
  },
  {
    id: 'rule-you-may',
    question: 'What does “you may” mean?',
    alternateWordings: ['may optional', 'optional effect', 'do I have to use you may'],
    category: 'Keywords',
    difficulty: 'Beginner',
    shortAnswer: '“You may” means the effect is optional.',
    beginnerExplanation:
      'You can choose whether to do that part. If it is bad for your plan, skip it.',
    detailedExplanation:
      'Optional effects give the controlling player a choice at the appropriate timing. Mandatory effects do not use optional wording.',
    example:
      'If an effect says “you may draw 1 card,” you can choose not to draw, though most of the time drawing is good.',
    commonMistake:
      'Auto-clicking optional effects without asking whether they help your actual turn.',
    relatedQuestionIds: ['rule-triggers', 'rule-choose-not-trigger'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-rush',
    question: 'What does Rush mean?',
    alternateWordings: ['rush keyword', 'can rush attack same turn', 'haste'],
    category: 'Keywords',
    difficulty: 'Beginner',
    shortAnswer: 'Rush lets a Character attack on the turn it is played.',
    beginnerExplanation:
      'Rush is the exception to the normal “new Characters cannot attack” rule.',
    detailedExplanation:
      'A Character with Rush may attack even if it entered play that turn, assuming all other attack requirements are legal.',
    example:
      'You play a Rush Character, attach DON!! if needed, and attack right away if the target is legal.',
    commonMistake:
      'Rush does not let you attack active Characters by itself. It only fixes the “played this turn” problem.',
    relatedQuestionIds: ['rule-attack-turn-played', 'rule-active-characters'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-blocker',
    question: 'What does Blocker mean?',
    alternateWordings: ['blocker keyword', 'how blockers work', 'can blocker redirect attack'],
    category: 'Keywords',
    difficulty: 'Beginner',
    shortAnswer: 'Blocker lets you rest that Character to redirect an attack to it.',
    beginnerExplanation:
      'A Blocker can jump in front of an attack, but it usually has to rest to do it.',
    detailedExplanation:
      'When the opponent attacks, an eligible Blocker can activate during the Block step by paying its cost, commonly resting itself, to become the new attack target.',
    example:
      'Opponent attacks your Leader. You rest a Blocker, and now the attack is against the Blocker instead.',
    commonMistake:
      'Saving every Blocker forever. If it prevents the right damage or protects a key unit, use it.',
    relatedQuestionIds: ['rule-counter-character', 'rule-rested-effect'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-first-player-draw',
    question: 'Does the first player draw on turn one?',
    alternateWordings: ['first turn draw', 'going first draw', 'player one draw'],
    category: 'Turn Structure',
    difficulty: 'Beginner',
    shortAnswer: 'No. The first player does not draw during their first turn.',
    beginnerExplanation:
      'Going first has tempo advantages, so it starts with a draw restriction.',
    detailedExplanation:
      'The first player skips the normal draw on their first turn. Later turns follow the regular draw step unless an effect changes it.',
    example:
      'Player one starts the game, goes through the first turn, and does not draw in that first Draw phase.',
    commonMistake:
      'Taking an extra opening draw going first. That can invalidate practice reps fast.',
    relatedQuestionIds: ['rule-don-every-turn', 'rule-when-draw'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-triggers',
    question: 'When do Triggers activate?',
    alternateWordings: ['trigger timing', 'life trigger', 'how trigger works'],
    category: 'Triggers',
    difficulty: 'Beginner',
    shortAnswer: 'Triggers may activate when the card is taken from Life due to damage and has a Trigger effect.',
    beginnerExplanation:
      'When you take damage, check the Life card. If it has a Trigger, you can usually choose to use it right then.',
    detailedExplanation:
      'Trigger effects have a specific timing tied to cards being added from Life to hand through damage. The exact effect and choice are written on the card.',
    example:
      'Your Leader takes damage. The Life card has a Trigger that can remove a small Character. You may activate it at that timing.',
    commonMistake:
      'Trying to use Trigger text from hand like a normal Main effect. Trigger text is not free text whenever you feel like it.',
    relatedQuestionIds: ['rule-choose-not-trigger', 'rule-life'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'Medium'
  },
  {
    id: 'rule-choose-not-trigger',
    question: 'Can I choose not to activate a Trigger?',
    alternateWordings: ['skip trigger', 'decline trigger', 'trigger optional'],
    category: 'Triggers',
    difficulty: 'Beginner',
    shortAnswer: 'Usually yes. Trigger activation is generally optional unless a card says otherwise.',
    beginnerExplanation:
      'You can decline a Trigger if using it would hurt your plan.',
    detailedExplanation:
      'Trigger effects commonly give the player the option to activate them when revealed from Life. Always follow the exact card text.',
    example:
      'A Trigger would bounce your own board in a bad spot. You can choose not to fire it if it is optional.',
    commonMistake:
      'Activating every Trigger because it feels exciting. Free value is only value when it helps.',
    relatedQuestionIds: ['rule-triggers', 'rule-you-may'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'Medium'
  },
  {
    id: 'rule-attached-don-end-turn',
    question: 'What happens to attached DON!! at the end of turn?',
    alternateWordings: ['does attached don stay', 'don return end turn', 'attached don forever'],
    category: 'DON!!',
    difficulty: 'Beginner',
    shortAnswer: 'Attached DON!! returns to your cost area at the end of the turn.',
    beginnerExplanation:
      'DON!! buffs are temporary. Do not treat attached DON!! like equipment that stays forever.',
    detailedExplanation:
      'DON!! attached during a turn is returned according to end-of-turn cleanup. It does not remain attached as a permanent upgrade.',
    example:
      'You attach two DON!! to attack with +2,000 power. At end of turn, those DON!! go back to the cost area.',
    commonMistake:
      'Planning next turn as if your Character keeps the attached DON!!. That is how math crimes happen.',
    relatedQuestionIds: ['rule-attach-don-new-character', 'rule-don-every-turn'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-2k-counter',
    question: 'What does a 2k counter mean?',
    alternateWordings: ['2000 counter', '+2k counter', 'counter value'],
    category: 'Countering',
    difficulty: 'Beginner',
    shortAnswer: 'It means the card can give +2,000 power during a valid Counter step.',
    beginnerExplanation:
      'A 2k counter is a strong defensive card from hand. It helps your Leader or Character survive attacks.',
    detailedExplanation:
      'Counter value is applied during the Counter step, usually by discarding the card from hand unless a card or event says otherwise.',
    example:
      'Your Leader is 5,000 and gets attacked for 7,000. One 2k counter makes your Leader 7,000 for that battle.',
    commonMistake:
      'Using 2k counters too early on battles that do not matter. They are premium defense, not confetti.',
    relatedQuestionIds: ['rule-counter-leader', 'rule-counter-character'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'High'
  },
  {
    id: 'rule-run-out-deck',
    question: 'What happens when I run out of deck?',
    alternateWordings: ['deck out', 'no cards in deck', 'lose by deck out'],
    category: 'Deck Rules',
    difficulty: 'Beginner',
    shortAnswer: 'Running out of deck is a loss condition when you are required to draw and cannot.',
    beginnerExplanation:
      'If you need to draw but your deck is empty, that is usually game over.',
    detailedExplanation:
      'Deck-out loss timing depends on game rules and the exact event requiring a draw. For practical play, do not ignore deck size in grindy games.',
    example:
      'You start your draw step with no cards left in deck. You cannot draw, so you lose.',
    commonMistake:
      'Drawing aggressively in slow matchups without tracking how many cards are left.',
    relatedQuestionIds: ['rule-when-draw', 'rule-life'],
    sourceNote: 'Prototype training summary. Verify with current comprehensive rules for tournament play.',
    confidence: 'Medium'
  }
]

export const sampleDecks = [
  {
    id: 'deck-ember-contract',
    name: 'Ember Contract Midrange',
    leader: 'Ember Contract Captain',
    leaderInfo: {
      name: 'Ember Contract Captain',
      cardNumber: 'BLD-001-L',
      colors: ['Red', 'Black'],
      life: 5,
      power: 5000,
      notes: 'Original red/black testing Leader placeholder. Pressures early, rewards clean removal timing.'
    },
    colors: ['Red', 'Black'],
    format: 'Local testing',
    score: 86,
    lastAnalyzed: 'Today',
    lastEdited: 'Today',
    notes: 'Legal sample deck with early pressure, counters, removal, and a clear finisher package.',
    cards: [
      {
        id: 'card-ember-001',
        name: 'Harbor Scout',
        cardNumber: 'BLD-001',
        quantity: 4,
        color: 'Red',
        type: 'Character',
        cost: 1,
        power: 2000,
        counter: 1000,
        roleTags: ['Searcher', 'Early Play', 'Leader Synergy'],
        notes: 'Finds low-cost pressure pieces.'
      },
      {
        id: 'card-ember-002',
        name: 'Ash Pier Bruiser',
        cardNumber: 'BLD-002',
        quantity: 4,
        color: 'Black',
        type: 'Character',
        cost: 2,
        power: 3000,
        counter: 2000,
        roleTags: ['2k Counter', 'Early Play', 'Board Pressure'],
        notes: 'Keeps bad hands from becoming crimes.'
      },
      {
        id: 'card-ember-003',
        name: 'Compass Runner',
        cardNumber: 'BLD-003',
        quantity: 4,
        color: 'Red',
        type: 'Character',
        cost: 2,
        power: 3000,
        counter: 1000,
        roleTags: ['Searcher', 'Draw', 'Early Play'],
        notes: 'Smooths the opening turns.'
      },
      {
        id: 'card-ember-004',
        name: 'Chainlight Guard',
        cardNumber: 'BLD-004',
        quantity: 4,
        color: 'Black',
        type: 'Character',
        cost: 3,
        power: 4000,
        counter: 2000,
        roleTags: ['Blocker', '2k Counter', 'Defensive Tool', 'Early Play'],
        notes: 'Defensive role player.'
      },
      {
        id: 'card-ember-005',
        name: 'Ember Line Enforcer',
        cardNumber: 'BLD-005',
        quantity: 4,
        color: 'Red',
        type: 'Character',
        cost: 3,
        power: 5000,
        counter: 1000,
        roleTags: ['Rush', 'Early Play', 'Leader Synergy', 'Board Pressure'],
        notes: 'Main pressure card.'
      },
      {
        id: 'card-ember-006',
        name: 'Vault Auditor',
        cardNumber: 'BLD-006',
        quantity: 3,
        color: 'Black',
        type: 'Character',
        cost: 4,
        power: 5000,
        counter: 1000,
        roleTags: ['Removal', 'KO Effect', 'Midgame'],
        notes: 'Midgame interaction.'
      },
      {
        id: 'card-ember-007',
        name: 'Drumline Tactician',
        cardNumber: 'BLD-007',
        quantity: 3,
        color: 'Red',
        type: 'Character',
        cost: 4,
        power: 6000,
        counter: 1000,
        roleTags: ['Midgame', 'Board Pressure', 'Leader Synergy'],
        notes: 'Turns early pressure into damage.'
      },
      {
        id: 'card-ember-008',
        name: 'Anchorpoint Snare',
        cardNumber: 'BLD-008',
        quantity: 3,
        color: 'Black',
        type: 'Event',
        cost: 2,
        power: 0,
        counter: 0,
        roleTags: ['Event', 'Removal', 'Defensive Tool'],
        notes: 'Cheap answer for tempo turns.'
      },
      {
        id: 'card-ember-009',
        name: 'Bounty Map Draft',
        cardNumber: 'BLD-009',
        quantity: 3,
        color: 'Red',
        type: 'Event',
        cost: 1,
        power: 0,
        counter: 0,
        roleTags: ['Event', 'Draw', 'Combo Piece'],
        notes: 'Filtering tool.'
      },
      {
        id: 'card-ember-010',
        name: 'Ironwake Defender',
        cardNumber: 'BLD-010',
        quantity: 4,
        color: 'Black',
        type: 'Character',
        cost: 5,
        power: 6000,
        counter: 1000,
        roleTags: ['Blocker', 'Defensive Tool', 'Midgame'],
        notes: 'Bridge to late game.'
      },
      {
        id: 'card-ember-011',
        name: 'Goldflare Captain',
        cardNumber: 'BLD-011',
        quantity: 3,
        color: 'Red',
        type: 'Character',
        cost: 5,
        power: 7000,
        counter: 0,
        roleTags: ['Boss Card', 'Midgame', 'No Counter', 'Win Condition'],
        notes: 'Pressure top-end.'
      },
      {
        id: 'card-ember-012',
        name: 'Night Market Saboteur',
        cardNumber: 'BLD-012',
        quantity: 3,
        color: 'Black',
        type: 'Character',
        cost: 6,
        power: 7000,
        counter: 1000,
        roleTags: ['Removal', 'KO Effect', 'Boss Card'],
        notes: 'Removal stapled to a body.'
      },
      {
        id: 'card-ember-013',
        name: 'Final Signal Barrage',
        cardNumber: 'BLD-013',
        quantity: 2,
        color: 'Red',
        type: 'Event',
        cost: 6,
        power: 0,
        counter: 0,
        roleTags: ['Event', 'Finisher', 'No Counter', 'Win Condition'],
        notes: 'Closes games when the board is already stable.'
      },
      {
        id: 'card-ember-014',
        name: 'Crown Dock Champion',
        cardNumber: 'BLD-014',
        quantity: 2,
        color: 'Black',
        type: 'Character',
        cost: 7,
        power: 9000,
        counter: 0,
        roleTags: ['Boss Card', 'Finisher', 'No Counter', 'Win Condition'],
        notes: 'Late finisher. Do not keep multiples.'
      },
      {
        id: 'card-ember-015',
        name: 'Pressure Deckhand',
        cardNumber: 'BLD-015',
        quantity: 3,
        color: 'Red',
        type: 'Character',
        cost: 2,
        power: 3000,
        counter: 1000,
        roleTags: ['Early Play', 'Board Pressure', '1k Counter'],
        notes: 'Filler that still has a job.'
      }
    ]
  },
  {
    id: 'deck-mirage-heap',
    name: 'Mirage Heap Needs Help',
    leader: 'Mirage Ledger Captain',
    leaderInfo: {
      name: 'Mirage Ledger Captain',
      cardNumber: 'BLD-099-L',
      colors: ['Purple', 'Yellow'],
      life: 5,
      power: 5000,
      notes: 'Original purple/yellow Leader placeholder. This sample is intentionally broken for legality testing.'
    },
    colors: ['Purple', 'Yellow'],
    format: 'Practice shell',
    score: 41,
    lastAnalyzed: 'Yesterday',
    lastEdited: 'Yesterday',
    notes: 'Illegal sample deck: under 50, copy-limit issue, wrong-color card, and Leader accidentally in main deck.',
    cards: [
      {
        id: 'card-mirage-001',
        name: 'Mirage Scout',
        cardNumber: 'BLD-201',
        quantity: 5,
        color: 'Purple',
        type: 'Character',
        cost: 1,
        power: 2000,
        counter: 1000,
        roleTags: ['Searcher', 'Early Play'],
        notes: 'Five copies on purpose. Max is four.'
      },
      {
        id: 'card-mirage-002',
        name: 'Golden Tide Bulwark',
        cardNumber: 'BLD-202',
        quantity: 4,
        color: 'Yellow',
        type: 'Character',
        cost: 2,
        power: 3000,
        counter: 2000,
        roleTags: ['Blocker', '2k Counter', 'Defensive Tool'],
        notes: 'Strong defensive card.'
      },
      {
        id: 'card-mirage-003',
        name: 'Midnight Channeler',
        cardNumber: 'BLD-203',
        quantity: 4,
        color: 'Purple',
        type: 'Character',
        cost: 3,
        power: 4000,
        counter: 1000,
        roleTags: ['Ramp', 'Early Play'],
        notes: 'Resource fixer.'
      },
      {
        id: 'card-mirage-004',
        name: 'Blue Rogue Tactician',
        cardNumber: 'BLD-204',
        quantity: 4,
        color: 'Blue',
        type: 'Character',
        cost: 3,
        power: 5000,
        counter: 1000,
        roleTags: ['Tech Card', 'Meta Call'],
        notes: 'Wrong color for this Leader.'
      },
      {
        id: 'card-mirage-005',
        name: 'High Tower Bribe',
        cardNumber: 'BLD-205',
        quantity: 4,
        color: 'Purple',
        type: 'Event',
        cost: 2,
        power: 0,
        counter: 0,
        roleTags: ['Event', 'Draw', 'High Risk'],
        notes: 'Useful but situational.'
      },
      {
        id: 'card-mirage-006',
        name: 'Fortress Contract',
        cardNumber: 'BLD-206',
        quantity: 4,
        color: 'Yellow',
        type: 'Stage',
        cost: 3,
        power: 0,
        counter: 0,
        roleTags: ['Stage', 'Combo Piece', 'High Risk'],
        notes: 'Stage that can clog hands.'
      },
      {
        id: 'card-mirage-007',
        name: 'Mirage Ledger Captain',
        cardNumber: 'BLD-099-L',
        quantity: 4,
        color: 'Purple',
        type: 'Character',
        cost: 5,
        power: 5000,
        counter: 0,
        roleTags: ['No Counter', 'Brick'],
        notes: 'This is the Leader accidentally added to the main deck.'
      },
      {
        id: 'card-mirage-008',
        name: 'Skyline Brawler',
        cardNumber: 'BLD-207',
        quantity: 4,
        color: 'Yellow',
        type: 'Character',
        cost: 4,
        power: 6000,
        counter: 1000,
        roleTags: ['Midgame', 'Board Pressure'],
        notes: 'Fine card, awkward here.'
      },
      {
        id: 'card-mirage-009',
        name: 'Thunder Ledger',
        cardNumber: 'BLD-208',
        quantity: 4,
        color: 'Purple',
        type: 'Character',
        cost: 6,
        power: 7000,
        counter: 0,
        roleTags: ['Boss Card', 'No Counter', 'High Risk'],
        notes: 'Expensive no-counter.'
      },
      {
        id: 'card-mirage-010',
        name: 'Gilded Exit',
        cardNumber: 'BLD-209',
        quantity: 4,
        color: 'Yellow',
        type: 'Event',
        cost: 4,
        power: 0,
        counter: 0,
        roleTags: ['Event', 'Defensive Tool'],
        notes: 'Defensive event.'
      },
      {
        id: 'card-mirage-011',
        name: 'Endgame Monster',
        cardNumber: 'BLD-210',
        quantity: 4,
        color: 'Purple',
        type: 'Character',
        cost: 8,
        power: 10000,
        counter: 0,
        roleTags: ['Boss Card', 'Finisher', 'No Counter', 'Brick', 'Win Condition'],
        notes: 'Great if you survive long enough to care.'
      },
      {
        id: 'card-mirage-012',
        name: 'Panic Button',
        cardNumber: 'BLD-211',
        quantity: 3,
        color: 'Yellow',
        type: 'Event',
        cost: 1,
        power: 0,
        counter: 0,
        roleTags: ['Event', 'Defensive Tool', 'High Risk'],
        notes: 'Another non-board card.'
      }
    ]
  }
]

export const sampleJournalEntries = [
  {
    id: 'j-001',
    deckId: 'deck-ember-contract',
    opponentLeader: 'Black Removal Leader',
    result: 'Loss',
    wentFirst: false,
    turnLostControl: 4,
    mistakeType: 'Over-countered',
    cardsOverperformed: 'Harbor Scout, Anchor Guard',
    cardsUnderperformed: 'Final Bounty Claim',
    notes: 'Protected a low-impact 2-cost body and had no hand left for the big swing.',
    createdAt: 'Today'
  },
  {
    id: 'j-002',
    deckId: 'deck-ember-contract',
    opponentLeader: 'Green Board Leader',
    result: 'Win',
    wentFirst: true,
    turnLostControl: 0,
    mistakeType: 'None noted',
    cardsOverperformed: 'Cannon Runner',
    cardsUnderperformed: 'Tidebreaker Volley',
    notes: 'Kept pressure high and cleared only when it protected lethal math.',
    createdAt: 'Yesterday'
  },
  {
    id: 'j-003',
    deckId: 'deck-mirage-heap',
    opponentLeader: 'Red Aggro Leader',
    result: 'Loss',
    wentFirst: true,
    turnLostControl: 3,
    mistakeType: 'Played too slow',
    cardsOverperformed: 'Emergency Tide',
    cardsUnderperformed: 'Vault Kraken',
    notes: 'Hand had two huge cards and no board. That was not a plan, that was a prayer.',
    createdAt: '2 days ago'
  }
]

export const profileDefaults = {
  displayName: 'Local Grinder',
  skillLevel: 'Beginner+',
  favoriteLeader: 'Ember Contract Captain',
  mainDeckId: 'deck-ember-contract',
  goals: ['Cleaner mulligans', 'Better DON!! math', 'Stop over-countering early']
}
