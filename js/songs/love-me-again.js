// This is NOT the sung melody. It is a beginner exercise on the song's chord loop: Gm, Bb, Dm, C.
// Wikipedia and Hooktheory give the loop. The voicings and the rhythm are ours.
// The player plays one note at a time. Every note lies between DO and SIb.
// There is a single black key (SIb), and the hand hardly moves.
// Durations in quarter-note beats (eighth = 0.5).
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
  video: 'https://www.youtube.com/watch?v=CfihYWRWRTQ',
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
