/* =====================================================================
   THE ROYAL KINGDOM OF KHADIJA: all the words.
   You can edit anything between quotation marks. Keep the commas.
   ===================================================================== */
window.KINGDOM = {

  /* Put your name here to sign the treasure letter and certificate,
     e.g. senderName: "Sam". Leave it empty to stay mysterious. */
  senderName: "Ali Abbas",

  /* The message inside the treasure chest. Add something only you would
     know (an in-joke, a thing she said) and it will matter even more. */
  treasureLetter: [
    "You found it. Of course you did. Curious people usually do.",
    "Here is the part without any cats in it (Sir Purrington has been asked to wait outside).",
    "I'm really enjoying getting to know you. I like finding out what makes you laugh, what you care about, and the small things you probably don't think anyone notices.",
    "I made you a kingdom because a single compliment felt a bit under-engineered. No pressure attached, nothing you need to say back. I just hoped it would make you smile.",
    "If it did, then every ridiculous cat in here has done its job."
  ],

  reminder: [
    "You deserve kindness, including the kind you give yourself, which is often the hardest to hand over.",
    "You deserve happiness that doesn't need to be earned first, and respect that doesn't depend on being agreeable.",
    "You deserve peace: quiet evenings, a mind that gets to rest, and nothing to prove for a while.",
    "You deserve people who appreciate you properly. People who notice you, listen to you, and are glad you're in the room.",
    "You're allowed to be completely yourself. Silly, serious, quiet, loud, certain, or still working it out.",
    "You don't need to be perfect. You don't need to impress anyone. You don't need to have everything figured out by Tuesday, or by any other day.",
    "And when life gets difficult, I hope good days find you again soon, and that the small good things in between don't slip past you.",
    "That's all. No decree. No fine print. Just something worth remembering."
  ],

  welcome: [
    "HALT! Who goes there? You are entering the royal kingdom of Her Majesty Khadija. Compliments are mandatory. Disrespect is punishable by excessive cat cuddles.",
    "Wait. That face. Is that… HER? Somebody fluff the cushions!",
    "I have guarded this door all night. I only napped for most of it.",
    "Please wipe your paws. Unless you are the Queen, in which case, do whatever you like."
  ],

  welcomeBack: "You came back! I told the others you would. Lord Meowington owes me one sardine.",

  cats: {
    purrington: {
      name: "Sir Purrington", role: "Royal Bodyguard",
      bio: "Fiercely protective. Keeps a list of people who haven't complimented the Queen yet.",
      lines: [
        "State your business. Oh. It's you, Majesty. Carry on being magnificent.",
        "A man looked at the throne without praising you. He has been dealt with. I sat on his laptop.",
        "I am watching the door. I am also watching that suspicious cucumber.",
        "Anyone who calls you 'just okay' will answer to me and all eighteen of my claws.",
        "You have excellent security. It's me. I'm the security. I'm very small.",
        "I checked under the throne for threats. Found a hair tie. Arrested it.",
        "My Queen, if anyone bothers you today, blink twice and I will knock their drink over."
      ],
      secret: "Sir Purrington lowers his voice. “Fine. Off the record: I don't guard you because it's my job. I guard you because you're kind to small creatures, and I am a small creature. Tell no one. I have a reputation.”"
    },
    whiskers: {
      name: "Princess Whiskers", role: "Personal Stylist",
      bio: "Has opinions about every outfit. All of them are glowing, which is bad for her credibility.",
      lines: [
        "Darling. DARLING. Whatever you're wearing, it's lucky to be involved.",
        "I planned seven looks for you, then you wore something comfy and still won. Rude.",
        "Your face is doing most of the styling. I am basically unemployed.",
        "Today's trend forecast: you. Tomorrow's: also you.",
        "I tried to find your bad angle. I climbed a bookshelf for it. Nothing.",
        "Accessory advice: wear that smile. It goes with everything.",
        "A messy bun? On you it is called 'architecture'."
      ]
    },
    meowington: {
      name: "Lord Meowington", role: "Minister of Compliments",
      bio: "Issues the daily praise. Has never once come in under budget.",
      lines: [
        "Ahem. By my calculations you are overdue for praise. You're wonderful. Sign here.",
        "I've written 400 compliments this week. My paw hurts. You're still worth it.",
        "Today's official finding: you make ordinary conversations better.",
        "I attempted an unbiased review of you. I failed immediately and with joy.",
        "The compliment reserves are full. I must unload some: your laugh is excellent.",
        "I would flatter you, Majesty, but flattery requires exaggeration, and here we are stuck with facts."
      ]
    },
    floof: {
      name: "Chairman Floof", role: "Head of the Royal Council",
      bio: "Extremely serious about kingdom business until a treat enters the room.",
      lines: [
        "This council is now in session. Item one: the Queen. Item two: also the Queen.",
        "I have reviewed the quarterly figures and… is that tuna?",
        "We must discuss the budget. We spend eighty percent on cushions. I will not change this.",
        "As Chairman, I deal only in serious matters. Such as how nice you are. Very serious.",
        "Motion to adjourn for snacks. Seconded by me. Passed by me.",
        "Your Majesty, the kingdom is stable. I am sitting on the part that wasn't."
      ],
      treat: [
        "TREAT. I mean… thank you. The council accepts this bribe.",
        "Mmf. Where was I. Budget. Kingdom. You're great. Mmf.",
        "One more and I will sign literally anything.",
        "I have been fed. You are hereby promoted to Even More Queen."
      ]
    },
    pawdrey: {
      name: "Duchess Pawdrey", role: "Royal Gossip Correspondent",
      bio: "Knows every secret in the kingdom and keeps none of them.",
      lines: [
        "You didn't hear this from me, but someone thinks about your smile quite a lot.",
        "Word in the corridor is that you're even better to talk to than to look at. Scandalous, given the looks.",
        "Sir Purrington keeps a diary. It's very dramatic. It's in the library. I know nothing.",
        "Between us: tap the moon. I'm not saying why.",
        "The treasure chest has three locks. Cats, a diary, and golden paws. Oh no. Did I say that out loud?",
        "I heard the Chairman can be bribed. I heard it because I'm the one who bribes him.",
        "Sources say Sir Purrington confesses things if you bother him five times.",
        "Rumour has it there's a hidden room. Follow the little paw at the very top of the throne room."
      ]
    }
  },

  /* [entry title, day, text, lock]  lock: "" | "cats" | "moon" | "secret" */
  diary: [
    { day: "Monday", text: "Today Her Majesty Khadija entered the kingdom. The palace lighting immediately became unnecessary. I suspect witchcraft. Further investigation required." },
    { day: "Tuesday", text: "The queen denied being adorable again. This is becoming a national emergency. Lord Meowington has been instructed to issue 17 additional compliments." },
    { day: "Wednesday", text: "I observed Her Majesty smiling today. The kingdom's productivity dropped by 94%. Nobody could concentrate. Even Chairman Floof stopped pretending to work." },
    { day: "Thursday", text: "Her Majesty claims she is ordinary. I have reviewed the evidence. She is clearly delusional. I shall remain loyal." },
    { day: "Friday", text: "Conducted surveillance from inside a cardboard box. Subject said “aww, look at him” and I forgot the entire mission. This is how they get you." },
    { day: "Saturday", text: "She spoke to a stray cat in a very soft voice. As a professional, I am not jealous. I have simply knocked four things off a shelf for unrelated reasons." },
    { day: "Sunday", text: "A day of rest. Her Majesty rested beautifully. Frankly, showing off." },
    { day: "Monday again", text: "Interrogated Princess Whiskers regarding the Queen's secret to looking that good. Whiskers wept and said, “There's no product. I've checked.”" },
    { day: "Tuesday", text: "Her Majesty explained something she cares about. Her eyes did the bright thing. I understood none of it and agreed with all of it." },
    { day: "A Wednesday of great peril", text: "The Queen laughed so hard no sound came out. I sounded the alarm. False alarm. It was merely the best thing that happened all week." },
    { day: "Thursday", text: "Attempted to maintain a dignified distance. Distance achieved: eleven seconds. Currently asleep on her imaginary jumper." },
    { day: "Friday", text: "Duchess Pawdrey reports that Her Majesty was kind to someone when no one was watching. I was watching. I am always watching. It was very annoying how nice it was." },
    { day: "Saturday", text: "The Queen said “five more minutes”. That was some time ago. The royal timekeeper has been advised to mind his own business." },
    { day: "Sunday", text: "Drafted a list of the Queen's flaws for balance. Item 1: occasionally does not realise how good she is. End of list. Ran out of ink looking for item 2." },
    { day: "Date smudged", text: "Chairman Floof proposed replacing the national anthem with whatever Her Majesty is currently listening to on repeat. Motion passed. Nobody dares skip." },
    { day: "Midnight", lock: "moon", text: "Somebody poked the moon. I know it was her. Only one person would look at the entire night sky and think, “I wonder if that's a button.” Correct instinct. Dangerous woman." },
    { day: "Council day", lock: "cats", text: "She has now spoken to every one of us. Whiskers is insufferable. Floof framed the moment. I pretended not to care and have been purring audibly for six hours." },
    { day: "The hidden page", lock: "secret", text: "If you are reading this, you found my room. Very well. Truth: kingdoms are easy to build. The hard part is finding someone worth putting on the throne. We got lucky. Do not make it weird." },
    { day: "Final note", lock: "secret", text: "Memo to self: she is not ours to keep. Queens come and go as they please. Our job is only to make the visit lovely, and to hide the evidence about the curtains." }
  ],

  lockHints: {
    moon: "These pages are sealed by moonlight. Something in the sky may be tappable.",
    cats: "Sealed until Her Majesty has spoken with all five cats.",
    secret: "Sealed in a room that officially does not exist. Follow the little paw."
  },

  compliments: {
    "Beauty": [
      "Your Highness, your beauty is causing administrative problems in the kingdom.",
      "Being this pretty and this interesting at the same time is frankly an unnecessary advantage.",
      "You look lovely in a way that makes people lose their sentence halfway through.",
      "The royal painters have quit. They said it was unfair to be compared with the original."
    ],
    "Smile": [
      "Scientists have confirmed that your smile is a serious distraction. The research team has been dismissed for staring.",
      "Your smile arrives and suddenly everyone's day has a plot twist.",
      "That smile should come with a warning, and possibly a small cushion to faint onto.",
      "The best thing about your smile is that it looks like you actually mean it."
    ],
    "Eyes": [
      "Your eyes have the kind of sparkle usually reserved for people plotting something delightful.",
      "One look from you and Sir Purrington forgets he was on duty.",
      "Your eyes say a lot. I'd happily stick around for the whole conversation.",
      "The stars filed a complaint about the competition. It was rejected."
    ],
    "Mind": [
      "You're clever in the best way: you make other people feel interesting too.",
      "Your brain is the royal treasury, and it is frankly overstocked.",
      "I like how you think. Even the detours have good scenery.",
      "You ask the sort of questions that make an ordinary chat worth remembering."
    ],
    "Personality": [
      "You're not everyone's cup of tea. You're the entire dessert menu.",
      "Your personality is so good that even your flaws probably have a waiting list.",
      "Even the royal cats have admitted that you're the most interesting creature in the kingdom. They were very reluctant to admit this.",
      "You're the rare kind of person who gets better the more there is to know."
    ],
    "Humour": [
      "You're funny. Annoyingly so. Leave some charm for the rest of the kingdom.",
      "Your sense of humour should be protected as a national monument.",
      "Making you laugh feels like winning something with a very small, very shiny trophy.",
      "Your comic timing has been reported to the authorities. The authorities giggled."
    ],
    "Kindness": [
      "Your kindness counts, especially the quiet bits that never get applause.",
      "You can make someone feel welcome without making a speech about it. That's a gift.",
      "Soft-hearted is not a weakness. In this kingdom it's a military-grade strength.",
      "Cats are excellent judges of character, and they keep trying to sit on yours."
    ],
    "Confidence": [
      "When you back yourself, the whole room should take notes.",
      "You don't need to be the loudest person to be the one worth listening to.",
      "Walk in like you own the place. Legally, here, you do.",
      "Even your unsure days contain a surprising amount of brave."
    ],
    "Presence": [
      "You have a way of making a room feel like the good part of the day.",
      "You arrived, and the palace stopped needing decorations.",
      "Being around you feels like finding the warm spot every cat is searching for.",
      "You're the notification people are actually pleased to see."
    ],
    "Uniqueness": [
      "There is no spare Khadija. The royal archive checked twice.",
      "You're not a type. You're the thing other types are quietly jealous of.",
      "Nobody does you like you do, and attempts have been banned by decree.",
      "Whatever makes you a bit different is probably the best bit."
    ],
    "Quirks": [
      "Your little quirks have been officially classified as royal treasures.",
      "The way you get excited about small things is unfairly charming.",
      "Your random thoughts deserve their own wing of the palace.",
      "That specific thing you do and think nobody notices? Delightful. No further comment."
    ],
    "Energy": [
      "Your energy is part cosy blanket, part fireworks. Impressive engineering.",
      "You make fun look easy and calm look expensive.",
      "If your vibe were a place, there would be a queue and a very good snack table.",
      "You're main character material who is still nice to the supporting cast."
    ]
  },

  modesty: [
    { id: "special", label: "I'm not even that special 🙄", warning: "Excessive modesty detected", speaker: "purrington",
      say: "YOUR MAJESTY! SHE IS DENYING HER OWN GREATNESS AGAIN!", backup: "meowington",
      reply: "Emergency compliment delivery: there are billions of people and precisely one of you. The maths is on my side." },
    { id: "pretty", label: "I'm not pretty.", warning: "Statement rejected by the Royal Stylist", speaker: "whiskers",
      say: "Excuse me?! I have a degree in Looking At You. I got a distinction.", backup: "pawdrey",
      reply: "Darling, the mirror and I have been talking. It says it has no idea what you're on about." },
    { id: "adorable", label: "I'm not adorable.", warning: "Royal investigation opened", speaker: "pawdrey",
      say: "Opening case file. Exhibit A: how you react to kittens. Exhibit B: that little face you're pulling right now.", backup: "purrington",
      reply: "Investigation complete. Verdict: guilty of being adorable in the first degree. Sentence: one cuddle." },
    { id: "queen", label: "I'm definitely not the queen.", warning: "Emergency council meeting", speaker: "floof",
      say: "ORDER! All in favour of her not being Queen? …Nobody. All against? Five paws. Plus a sixth I borrowed.", backup: "meowington",
      reply: "The motion is defeated. Please collect your crown at the front desk. It's non-returnable." },
    { id: "stop", label: "Stop complimenting me.", warning: "A new royal decree has been issued", speaker: "meowington",
      say: "Certainly, Majesty. I shall stop immediately, you gracious, reasonable, wonderfully polite person. …Drat.", backup: "whiskers",
      reply: "DECREE: Compliments may be paused on request, but admiring silently remains perfectly legal." },
    { id: "validation", label: "I don't need validation.", warning: "Surprisingly healthy statement detected", speaker: "purrington",
      say: "Correct. Very secure. Very powerful. We respect it.", backup: "floof",
      reply: "Then this isn't validation. It's a weather report: lovely, with a high chance of you." }
  ],

  decrees: [
    "all citizens must acknowledge that she is ridiculously wonderful.",
    "any person caught insulting the Queen's appearance shall be sentenced to 48 hours of cat cuddles.",
    "Her Majesty is officially forbidden from calling herself ordinary.",
    "all compliments must be delivered immediately. Delays will result in disciplinary action.",
    "the Queen's naps are now protected under national security law.",
    "every Monday is hereby cancelled until it learns to behave.",
    "the last bite of anything delicious belongs to Her Majesty, no negotiations.",
    "cats may sit on any important paperwork, provided they look pleased about it.",
    "the Queen may change her mind as often as she likes and call it 'royal flexibility'.",
    "anyone who makes Her Majesty laugh shall receive a medal and unbearable smugness.",
    "the phrase 'I look a mess' is banned within the palace walls.",
    "all bad hair days are reclassified as dramatic hair days.",
    "Her Majesty's playlist is the official sound of the realm. Skipping is treason-adjacent.",
    "snacks must be within arm's reach of the throne at all hours.",
    "the Queen is excused from replying to anything while her social battery charges.",
    "Chairman Floof may no longer count treats as a business expense. (He is appealing.)",
    "the sun is requested to set prettily whenever Her Majesty is looking.",
    "self-criticism must be submitted in triplicate, and will then be lost on purpose.",
    "each kitten encountered must be reported to the Queen without delay, with pictures.",
    "Her Majesty is entitled to one dramatic sigh per hour, with full audience sympathy.",
    "all cold drinks shall remain cold and all warm drinks warm until she remembers them.",
    "being herself is now the only official duty of the Crown."
  ],
  signatures: ["Sir Purrington", "Lord Meowington", "Chairman Floof", "Princess Whiskers", "Duchess Pawdrey"],

  awards: [
    { id: "smile", title: "World's Most Dangerous Smile", how: "Receive 5 compliments", note: "Several witnesses are still recovering." },
    { id: "cats", title: "Supreme Commander of Cute Cats", how: "Speak with all five cats", note: "They obey you roughly as much as cats obey anyone." },
    { id: "self", title: "Queen of Effortlessly Being Herself", how: "Argue with the Court of Modesty 3 ways", note: "You tried to deny it. The paperwork disagreed." },
    { id: "makesmile", title: "Most Likely to Make Someone Smile Without Trying", how: "Read 6 diary entries", note: "A certain bodyguard has documented this thoroughly." },
    { id: "adorable", title: "Officially Too Adorable for This Kingdom", how: "Discover 3 secrets", note: "Planning permission for a bigger kingdom is pending." },
    { id: "likeable", title: "Lifetime Achievement in Being Unreasonably Likeable", how: "Issue 4 royal decrees", note: "Lifetime so far. Further likeability expected." },
    { id: "best", title: "Best Personality in the Entire Kingdom", how: "Open the treasure chest", note: "The cats voted. Floof abstained, then asked for a snack." }
  ],

  secretNames: {
    crown: "The talking crown", five: "A bodyguard's confession", room: "The room that isn't there",
    peek: "A surprise messenger", moon: "Moonlit mischief", document: "The classified document",
    teacup: "Teacup incident", throne: "The squeaky throne", star: "Caught a shooting star",
    seal: "Seal tampering", boop: "Royal nose boop", pet: "Professional cat stroker", yarn: "Yarn chaos"
  },

  surprises: [
    ["whiskers", "Quick check: still gorgeous. Okay, bye."],
    ["pawdrey", "Psst. I heard you're having a very good face day."],
    ["floof", "I was told there would be snacks here. Instead there is only you. Acceptable."],
    ["meowington", "Unscheduled compliment: you're really lovely company."],
    ["purrington", "Security sweep complete. Queen located. Queen excellent."],
    ["whiskers", "Remember to drink some water, Your Radiance. Hydrated royalty sparkles."]
  ],

  crownSecrets: [
    "Crown here. I've sat on many heads. Yours is my favourite. Better ideas inside it.",
    "Honestly? You make me look good. It's usually the other way round.",
    "Secret compliment: you're charming even when you're not trying. Especially then.",
    "I was polished for this occasion. You just turned up like that. Unbelievable."
  ],

  ceremony: [
    ["purrington", "Majesty, the perimeter is secure. Mostly. There was a moth."],
    ["whiskers", "I have examined the final look. Ten out of ten. As ever."],
    ["meowington", "I came with a long speech. It boils down to: you're a delight."],
    ["pawdrey", "The gossip is that you enjoyed this. I'm printing it."],
    ["floof", "By the power vested in me by absolutely nobody, we present your title."]
  ],

  finalMessage: "For laughing at our nonsense, for being curious enough to poke the moon, and for being very much yourself, we name you Queen. No duties. No exams. No expectation that you be perfect. Come and go as you please. There will always be a warm cushion, a ridiculous cat, and someone who is glad you visited."
};
