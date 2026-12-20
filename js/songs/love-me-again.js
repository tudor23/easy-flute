// The first version, switched off. It is NOT the sung melody. It is a beginner exercise on the
// song's chord loop: Gm, Bb, Dm, C.
// Wikipedia and Hooktheory give the loop. The voicings and the rhythm are ours.
// The player plays one note at a time. Every note lies between DO and SIb.
// There is a single black key (SIb), and the hand hardly moves.
// Durations in quarter-note beats (eighth = 0.5).
/*
export default {
  id: 'love-me-again',
  title: 'Love Me Again',
  subtitle: {
    es: 'John Newman · los acordes, paso a paso',
    en: 'John Newman · the chords, step by step',
    ca: 'John Newman · els acords, pas a pas',
  },
  instruments: ['piano'],
  timeSignature: [4, 4],
  keySignature: ['SIb'],

  
  measures: [
    // Step 1: one note per chord
    [['SOL', 2], ['SOL', 2]],
    [['SIb', 2], ['SIb', 2]],
    [['RE', 2], ['RE', 2]],
    [['DO', 2], ['DO', 2]],
    // Step 2: broken chords
    [['RE', 1], ['SOL', 1], ['SIb', 2]],
    [['RE', 1], ['FA', 1], ['SIb', 2]],
    [['RE', 1], ['FA', 1], ['LA', 2]],
    [['DO', 1], ['MI', 1], ['SOL', 2]],
    // Step 3: the same chords, twice as fast
    [['RE', 0.5], ['SOL', 0.5], ['SIb', 1], ['RE', 0.5], ['SOL', 0.5], ['SIb', 1]],
    [['RE', 0.5], ['FA', 0.5], ['SIb', 1], ['RE', 0.5], ['FA', 0.5], ['SIb', 1]],
    [['RE', 0.5], ['FA', 0.5], ['LA', 1], ['RE', 0.5], ['FA', 0.5], ['LA', 1]],
    [['DO', 0.5], ['MI', 0.5], ['SOL', 1], ['DO', 0.5], ['MI', 0.5], ['SOL', 1]],
    // Ending
    [['SOL', 2], ['rest', 2]],
  ],

  

};

*/


// Right-hand melody (purple notes) from PHianonize's easy piano tutorial.
// Durations in quarter-note beats (eighth = 0.5).
// ' is the octave above middle DO (DO', RE'). A comma is the octave below (like 'SOL,').

const versePartC = [
  [['RE', 0.5], ['FA', 0.5], ['SOL', 0.5], ['LA', 0.5], ["RE'", 0.5], ['LA', 0.5], ['FA', 0.5], ['SOL', 0.5]],
  [['rest', 0.5], ['RE', 0.5], ['RE', 0.5], ['FA', 0.5], ['SOL', 0.5], ['LA', 0.5], ['SOL', 1]],
];

const chorusPhrase = [
  [['SOL', 1.5], ['FA', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5], ['RE', 0.5]],
  [['rest', 1], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5], ['RE', 1.5]],
  [['rest', 0.5], ['SOL', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5], ['SOL', 1.5]],
  [['SOL', 2], ['rest', 2]],
];

const bridgePhrase = [
  [['SOL,', 1.5], ['LA,', 0.5], ['SIb,', 1], ['DO', 1]],
  [['RE', 2], ['DO', 2]],
];

const breakdownPhrase = [
  [['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['SOL', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5]],
  [['FA', 0.5], ['FA', 0.5], ['SOL', 0.5], ['LA', 0.5], ['FA', 0.5], ['FA', 0.5], ['SOL', 1]],
];

export default {
  id: 'love-me-again',
  title: 'Love Me Again',
  subtitle: {
    es: 'John Newman · melodía (mano derecha)',
    en: 'John Newman · melody (right hand)',
    ca: 'John Newman · melodia (mà dreta)',
  },
  instruments: ['piano'],
  timeSignature: [4, 4],
  keySignature: ['SIb'],
  measures: [
    // Verse 1 - Part A
    [['rest', 0.5], ['SOL', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 2]],
    [['rest', 0.5], ['SOL', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 2]],
    [['rest', 0.5], ['SOL', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5], ['LA', 0.5], ['SOL', 1]],
    [['SOL', 2], ['rest', 2]],

    // Verse 1 - Part B
    [['rest', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['RE', 1.5]],
    [['rest', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['RE', 1.5]],
    [['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 0.5], ['LA', 0.5], ['SOL', 1]],
    [['SOL', 2], ['rest', 2]],

    // Verse 1 - Part C (x2)
    ...versePartC,
    ...versePartC,

    // Pre-Chorus 1
    [["DO'", 1], ['SOL', 1], ['MI', 1], ['DO', 1]],
    [['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5]],
    [['SOL', 0.5], ['SOL', 1.5], ['rest', 2]],

    // Chorus 1 (x4)
    ...chorusPhrase,
    ...chorusPhrase,
    ...chorusPhrase,
    ...chorusPhrase,

    // Post-Chorus 1
    [['LA', 1.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 0.5], ['SOL', 1]],
    [['rest', 1], ['FA', 0.5], ['SOL', 2.5]],
    [['FA', 0.5], ['SOL', 0.5], ['LA', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5], ['SOL', 1]],
    [['SOL', 2], ['rest', 2]],

    // Verse 2 - Part A
    [['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 1.5]],
    [['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['LA', 0.5], ['FA', 0.5], ['RE', 1.5]],
    [['rest', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['LA', 0.5], ['SOL', 1.5]],
    [['SOL', 2], ['rest', 2]],

    // Verse 2 - Part B
    [['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 1.5]],
    [['rest', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['LA', 0.5], ['FA', 1.5]],
    [['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 0.5], ['LA', 0.5], ['SOL', 0.5]],
    [['SOL', 2], ['rest', 2]],

    // Verse 2 - Part C (x2)
    ...versePartC,
    ...versePartC,

    // Pre-Chorus 2
    [["DO'", 1], ['SOL', 1], ['MI', 1], ['DO', 1]],
    [['SOL', 2], ['rest', 2]],

    // Chorus 2 (x2)
    ...chorusPhrase,
    ...chorusPhrase,

    // Post-Chorus 2
    [['LA', 1.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 0.5], ['SOL', 1]],
    [['FA', 0.5], ['SOL', 1.5], ['FA', 0.5], ['SOL', 1.5]],
    [['LA', 1.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 0.5], ['SOL', 1]],
    [['FA', 0.5], ['SOL', 1.5], ['FA', 0.5], ['SOL', 1.5]],
    [['FA', 0.5], ['SOL', 0.5], ['LA', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5], ['SOL', 1]],

    // Bridge (x2)
    ...bridgePhrase,
    ...bridgePhrase,

    // Breakdown (x2)
    ...breakdownPhrase,
    ...breakdownPhrase,

    // Bridge Reprise
    ...bridgePhrase,

    // Final Chorus (x3)
    ...chorusPhrase,
    ...chorusPhrase,
    ...chorusPhrase,

    // Outro
    [['LA', 1.5], ['SOL', 0.5], ['FA', 0.5], ['FA', 0.5], ['SOL', 1]],
    [['rest', 1], ['FA', 0.5], ['SOL', 2.5]],
    [['FA', 0.5], ['SOL', 0.5], ['LA', 0.5], ['LA', 0.5], ['SOL', 0.5], ['FA', 0.5], ['SOL', 1]],
    [['SOL', 2], ['rest', 2]],
  ],
};
