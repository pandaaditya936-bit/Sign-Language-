const express = require('express');
const router = express.Router();
const Sign = require('../models/Sign');

// ASL sign meanings dictionary (fallback if no DB)
const ASL_SIGNS = {
  A: { description: "Fist with thumb resting on side", word: "A" },
  B: { description: "Flat hand, fingers together pointing up, thumb tucked", word: "B" },
  C: { description: "Curved hand like holding a ball", word: "C" },
  D: { description: "Index finger up, other fingers curved touching thumb", word: "D" },
  E: { description: "Fingers bent, thumb tucked under", word: "E" },
  F: { description: "Index finger and thumb touching, other fingers up", word: "F" },
  G: { description: "Index finger pointing sideways, thumb pointing out", word: "G" },
  H: { description: "Index and middle finger pointing sideways", word: "H" },
  I: { description: "Pinky finger raised, others curled", word: "I" },
  J: { description: "Pinky raised and traced J shape", word: "J" },
  K: { description: "Index and middle fingers up, thumb between them", word: "K" },
  L: { description: "L-shape: index finger up, thumb out", word: "L" },
  M: { description: "Three fingers folded over thumb", word: "M" },
  N: { description: "Two fingers folded over thumb", word: "N" },
  O: { description: "All fingers curved to touch thumb forming O", word: "O" },
  P: { description: "Like K but pointing downward", word: "P" },
  Q: { description: "Like G but pointing downward", word: "Q" },
  R: { description: "Index and middle fingers crossed", word: "R" },
  S: { description: "Fist with thumb over fingers", word: "S" },
  T: { description: "Thumb between index and middle finger", word: "T" },
  U: { description: "Index and middle fingers up together", word: "U" },
  V: { description: "Index and middle fingers up in V shape", word: "V" },
  W: { description: "Three fingers up (index, middle, ring)", word: "W" },
  X: { description: "Index finger hooked/bent", word: "X" },
  Y: { description: "Thumb and pinky out (hang loose)", word: "Y" },
  Z: { description: "Index finger traces Z in air", word: "Z" },
  THUMBS_UP: { description: "Thumb pointing up, fist closed", word: "Good / Yes" },
  THUMBS_DOWN: { description: "Thumb pointing down, fist closed", word: "Bad / No" },
  PEACE: { description: "Index and middle fingers up spread apart", word: "Peace / V" },
  OPEN_HAND: { description: "All fingers extended and spread", word: "Stop / Hello" },
  FIST: { description: "All fingers curled into fist", word: "Power / Ready" },
  POINTING: { description: "Only index finger extended", word: "Pointing / You" },
  CALL_ME: { description: "Thumb and pinky extended, other fingers curled", word: "Call Me" },
  ROCK_ON: { description: "Index and pinky up, thumb out", word: "Rock On" },
  OK: { description: "Thumb and index form circle, others extended", word: "OK / Perfect" },
  LOVE: { description: "Index, pinky and thumb extended", word: "I Love You (ASL)" },
};

// GET all signs
router.get('/', async (req, res) => {
  try {
    const signs = await Sign.find();
    if (signs.length > 0) return res.json(signs);
    // Return fallback dictionary
    const fallback = Object.entries(ASL_SIGNS).map(([letter, data]) => ({ letter, ...data }));
    res.json(fallback);
  } catch (err) {
    const fallback = Object.entries(ASL_SIGNS).map(([letter, data]) => ({ letter, ...data }));
    res.json(fallback);
  }
});

// GET single sign meaning
router.get('/:letter', async (req, res) => {
  const letter = req.params.letter.toUpperCase();
  try {
    let sign = await Sign.findOne({ letter });
    if (!sign && ASL_SIGNS[letter]) {
      return res.json({ letter, ...ASL_SIGNS[letter] });
    }
    if (!sign) return res.status(404).json({ message: 'Sign not found' });
    res.json(sign);
  } catch (err) {
    if (ASL_SIGNS[letter]) return res.json({ letter, ...ASL_SIGNS[letter] });
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
