import React, { useState, useEffect, useRef } from 'react';

interface KnowledgeCheck {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Concept {
  id: string;
  title: string;
  wisdom: string;
  explanation: string;
  visualType?: string;
  knowledgeChecks: KnowledgeCheck[];
}

interface Module {
  title: string;
  concepts: Concept[];
}

const modules: Module[] = [
  {
    title: "Module 1: You Are Stardust",
    concepts: [
      {
        id: 'stardust-origin',
        title: 'The Most Amazing Thing About You',
        wisdom: "You are not IN the universe - you ARE the universe, experiencing itself.",
        explanation: `Let me tell you something incredible about yourself...

Right now, you contain about 7 octillion atoms. And here's the mind-blowing part: every single one was forged inside a star.

Not our Sun - it's too young. YOUR atoms came from ancient giant stars that lived and died billions of years before our solar system existed.

When these massive stars ran out of fuel, they exploded as supernovae - scattering their atoms across space like cosmic seeds.

Some of those atoms eventually formed our Sun and planets. And some became YOU.

The carbon in your muscles, the oxygen you're breathing, the iron in your blood - all cooked up inside stars and scattered across the cosmos.

You're not just looking at the stars. You're made OF them.

As Carl Sagan said: "We are a way for the cosmos to know itself."

When we study chemistry, we're studying how stardust became YOU. Ready?`,
        visualType: 'stardust-journey',
        knowledgeChecks: [
          {
            id: 'so1',
            question: "Where were the atoms in your body originally created?",
            options: ["On Earth", "In our Sun", "Inside ancient stars that exploded", "In the Big Bang"],
            correct: 2,
            explanation: "Your atoms were forged inside massive ancient stars! When those stars exploded as supernovae, they scattered these atoms across space - eventually becoming you!"
          },
          {
            id: 'so2',
            question: "What event spread heavy elements like carbon across the universe?",
            options: ["Black holes", "Supernovae (exploding stars)", "Meteor showers", "Solar flares"],
            correct: 1,
            explanation: "Supernovae! When giant stars die, they explode with incredible force, scattering all the elements they created into space."
          }
        ]
      },
      {
        id: 'carbon-creation',
        title: 'How Stars Make Carbon',
        wisdom: "Inside every star is a factory, fusing simple atoms into everything you're made of.",
        explanation: `So how do stars make carbon? Let me take you inside a stellar core...

Deep inside a massive star, it's about 100 MILLION degrees. At these temperatures, atoms smash together and stick - this is nuclear fusion.

The recipe for carbon:

Step 1: Hydrogen fuses into helium (2 protons each)

Step 2: The "Triple-Alpha Process"
THREE helium nuclei smash together almost simultaneously:

3 helium atoms → 1 carbon atom + energy

This is rare! Three things must collide at exactly the right moment. But stars are so massive it happens constantly.

Why is this important for YOU?

Carbon has exactly 6 protons. It can form 4 bonds with other atoms, allowing incredibly complex molecules.

Without carbon from stars: No DNA, no proteins, no sugars, no fats, no YOU.

Every carbon atom in your body went through this exact process inside a star!`,
        visualType: 'star-fusion',
        knowledgeChecks: [
          {
            id: 'cc1',
            question: "What process creates carbon inside stars?",
            options: ["Chemical reactions", "Nuclear fusion (triple-alpha)", "Radioactive decay", "Lightning"],
            correct: 1,
            explanation: "Nuclear fusion! Three helium nuclei fuse together in the triple-alpha process at about 100 million degrees!"
          },
          {
            id: 'cc2',
            question: "How many protons does carbon have?",
            options: ["4", "6", "8", "12"],
            correct: 1,
            explanation: "Carbon has exactly 6 protons! This number is carbon's identity - it's what makes carbon carbon."
          }
        ]
      },
      {
        id: 'carbon-structure',
        title: 'Meet the Carbon Atom',
        wisdom: "Six protons, six electrons - a simple recipe that makes all of life possible.",
        explanation: `Now let's zoom in and meet a carbon atom. Remember, this little guy was born inside a star!

THE NUCLEUS (the center)
• 6 protons (positive charge)
• 6 neutrons (no charge)

The protons give carbon its identity. Change that number, and it's not carbon anymore!

THE ELECTRONS (buzzing around)
• 6 electrons (negative charge)

These electrons are where the magic happens! They're what allow carbon to connect with other atoms.

Here's something wild: the nucleus has 99.9% of the atom's mass, but it's incredibly tiny. If the nucleus were a marble in a football field, the electrons would be at the stadium edges!

Most of an atom is empty space. YOU are mostly empty space!

But those 6 electrons are what chemistry is about. They're carbon's "hands" for connecting. Next, we'll discover WHERE these electrons live...`,
        visualType: 'carbon-atom-labeled',
        knowledgeChecks: [
          {
            id: 'cs1',
            question: "What's in the nucleus of a carbon atom?",
            options: ["Just protons", "Just electrons", "Protons and neutrons", "Protons and electrons"],
            correct: 2,
            explanation: "Protons and neutrons! Protons give carbon its identity (6 = carbon), neutrons add stability. Electrons orbit outside."
          },
          {
            id: 'cs2',
            question: "Where is most of an atom's mass?",
            options: ["In the electrons", "In the nucleus", "Spread evenly", "In empty space"],
            correct: 1,
            explanation: "The nucleus has 99.9% of the mass, even though it's tiny! Electrons have almost no mass."
          }
        ]
      }
    ]
  },
  {
    title: "Module 2: Where Electrons Live",
    concepts: [
      {
        id: 'electron-clouds',
        title: 'Electrons Are Wonderfully Weird',
        wisdom: "Forget planets orbiting a sun. Reality is stranger and more beautiful.",
        explanation: `Here's where things get wonderfully weird...

You might imagine electrons orbiting like planets around the Sun. Scientists thought so too! But nature had a surprise.

In the 1920s, they discovered: electrons don't follow neat paths. They exist as "probability clouds" - fuzzy regions where an electron is LIKELY to be found.

Think of a hummingbird near a flower. It moves so fast you see a blur. You can't say "it's RIGHT THERE" - only "it's probably somewhere in this blurry region."

Electrons are like that, but weirder. They genuinely don't have a precise location until measured!

These probability clouds are called ORBITALS.

An orbital isn't a path. It's a 3D map showing where an electron probably hangs out. Denser cloud = more likely to find it there.

Why does this matter?

The SHAPE of these clouds determines how atoms connect! When atoms bond, their electron clouds overlap. Orbital shapes explain why molecules look the way they do.

Coming up: the beautiful shapes of these electron clouds...`,
        visualType: 'probability-cloud',
        knowledgeChecks: [
          {
            id: 'ec1',
            question: "What is an orbital?",
            options: ["A circular path electrons follow", "A region where an electron is likely found", "The atom's center", "A type of bond"],
            correct: 1,
            explanation: "An orbital is a probability cloud - a 3D region where an electron is likely to be found! It's not a path, it's a fuzzy zone."
          },
          {
            id: 'ec2',
            question: "Why are orbitals important?",
            options: ["They determine mass", "Their shapes determine how atoms bond", "They contain protons", "They create gravity"],
            correct: 1,
            explanation: "Orbital shapes determine bonding! When atoms connect, their electron clouds overlap. The shapes explain molecular structures."
          }
        ]
      },
      {
        id: 'schrodinger-shapes',
        title: 'The Equation That Reveals Shapes',
        wisdom: "In 1926, a physicist asked 'where are the electrons?' and changed everything.",
        explanation: `In 1926, Erwin Schrödinger asked: "If electrons are probability clouds, can we figure out their shapes?"

He created a mathematical equation. Here it is:

Ĥψ = Eψ

Don't worry about the math! Here's what matters:

When you solve this for an atom, it gives MANY solutions. Each solution describes a different orbital shape where electrons can live.

It's like asking "what shapes can a guitar string make?"
• Simple arc (one bump)
• Two bumps
• Three bumps

Schrödinger's equation finds all valid electron cloud shapes!

THE SHAPES IT PREDICTS:

s-orbitals: Spherical, like a fuzzy ball
• Simplest shape
• Electrons can be anywhere at a given distance

p-orbitals: Two lobes, like a figure-8
• Imagine two balloons tied at the nucleus
• Three orientations: x, y, and z axes

The amazing thing? Experiments proved Schrödinger RIGHT. The equation perfectly predicts where electrons are found!

This is why chemistry works - we can predict molecular shapes!`,
        visualType: 'orbital-shapes-detailed',
        knowledgeChecks: [
          {
            id: 'ss1',
            question: "What does Schrödinger's equation tell us?",
            options: ["How fast electrons move", "The shapes of electron clouds (orbitals)", "How many protons atoms have", "How atoms decay"],
            correct: 1,
            explanation: "Schrödinger's equation reveals orbital shapes - the probability clouds where electrons live!"
          },
          {
            id: 'ss2',
            question: "What shape is an s-orbital?",
            options: ["Figure-8 (two lobes)", "Spherical (ball-shaped)", "Cloverleaf", "Ring"],
            correct: 1,
            explanation: "s-orbitals are spherical! The electron can be at any angle - only distance from nucleus matters."
          }
        ]
      },
      {
        id: 'carbon-orbitals',
        title: "Carbon's Electron Neighborhood",
        wisdom: "Carbon's 6 electrons live in specific orbitals - their arrangement is the key to life.",
        explanation: `Where do carbon's 6 electrons actually live?

Electrons fill orbitals following simple rules - always going to lowest energy spots first (like water flowing downhill).

CARBON'S ELECTRON ADDRESS: 1s² 2s² 2p²

Let me decode that:

FIRST SHELL (closest to nucleus)
• 1s orbital: 2 electrons ✓ FULL

SECOND SHELL (farther out)
• 2s orbital: 2 electrons ✓ FULL
• 2p orbitals: 2 electrons (but could hold 6!)

Picture floors in a building:
• Ground floor (1s): 2 electrons - FULL
• Second floor room A (2s): 2 electrons - FULL
• Second floor room B (2p): 2 electrons - 4 EMPTY SPOTS!

Those 4 empty spots are EVERYTHING!

Carbon has 4 electrons in its outer shell and 4 empty spots. This is why carbon forms exactly 4 bonds!

This "4 bonds" feature makes carbon the master builder:
• Chains: C-C-C-C...
• Branches in any direction
• Rings and complex 3D shapes

DNA, proteins, sugars - all built on carbon's 4-bond framework!`,
        visualType: 'carbon-orbital-filling',
        knowledgeChecks: [
          {
            id: 'co1',
            question: "How many electrons in carbon's outer shell?",
            options: ["2", "4", "6", "8"],
            correct: 1,
            explanation: "4 electrons! Two in 2s and two in 2p. This leaves 4 empty spots - why carbon forms 4 bonds."
          },
          {
            id: 'co2',
            question: "Why is carbon special for complex molecules?",
            options: ["Smallest atom", "Can form exactly 4 bonds", "No electrons", "Radioactive"],
            correct: 1,
            explanation: "4 bonds! Carbon can build chains, branches, and rings - creating endless molecular variety."
          }
        ]
      }
    ]
  },
  {
    title: "Module 3: The Rules of Bonding",
    concepts: [
      {
        id: 'stability-drive',
        title: 'Why Atoms Connect',
        wisdom: "Atoms are like us - they seek stability and completeness. Bonding is how they find it.",
        explanation: `Why do atoms bond? Why doesn't everything stay as separate atoms?

Simple answer: atoms want to be STABLE.

Here's the secret: atoms are happiest when their outer shell is completely full.

Noble gases (helium, neon, argon) have full outer shells. They're SO content they almost never react. The introverts of chemistry!

But most atoms aren't so lucky. Carbon has 4 electrons in a shell that WANTS 8. It feels incomplete.

THE OCTET RULE:
Atoms want 8 electrons in their outer shell.

It's like a puzzle with 8 spaces - atoms do whatever it takes to fill them:

Option 1: STEAL electrons (ionic bonding)
• Sodium gives away 1 electron
• Chlorine takes it
• Result: table salt!

Option 2: SHARE electrons (covalent bonding)
• Carbon shares with other atoms
• Both count shared electrons as "theirs"
• Win-win!

Carbon loves sharing. It forms 4 covalent bonds. This is why carbon is the backbone of all biological molecules!

When atoms bond, they release energy and become stable. Nature always moves toward stability.`,
        visualType: 'octet-sharing',
        knowledgeChecks: [
          {
            id: 'sd1',
            question: "Why do atoms form bonds?",
            options: ["To become heavier", "To achieve stable, full outer shells", "To release protons", "Random chance"],
            correct: 1,
            explanation: "To fill their outer shells and become stable! Full outer shell = low energy = happy atom."
          },
          {
            id: 'sd2',
            question: "In covalent bonds, atoms:",
            options: ["Transfer electrons completely", "Share electrons", "Destroy electrons", "Create protons"],
            correct: 1,
            explanation: "Share! Both atoms contribute to shared pairs, and both count them toward their full shell."
          }
        ]
      },
      {
        id: 'electronegativity',
        title: 'The Tug-of-War for Electrons',
        wisdom: "Not all atoms share equally. Some pull harder, and this changes everything.",
        explanation: `When atoms share electrons, is it always fair? Nope!

Some atoms are "greedier" - they pull harder on shared electrons. This is called ELECTRONEGATIVITY.

Think of tug-of-war:
• Equal pull → rope stays in middle
• One side stronger → rope shifts toward them

THE ELECTRONEGATIVITY SCALE:

Fluorine: 4.0 - Champion electron-grabber!
Oxygen: 3.5 - Very strong
Nitrogen: 3.0 - Strong
Carbon: 2.5 - Medium
Hydrogen: 2.1 - Weak

WHAT HAPPENS WITH UNEQUAL SHARING?

Look at water (H₂O):
• Oxygen: 3.5 (strong pull)
• Hydrogen: 2.1 (weak pull)

Shared electrons spend more time near oxygen!

This creates partial charges:
• Oxygen becomes slightly negative (δ-)
• Hydrogens become slightly positive (δ+)

This is a POLAR BOND.

WHY IT MATTERS:

Water's polarity makes it incredible:
• Molecules stick together
• Dissolves salts and sugars
• Has high boiling point
• Essential for ALL life!

Electronegativity differences quietly run the show of life!`,
        visualType: 'electronegativity-tugofwar',
        knowledgeChecks: [
          {
            id: 'en1',
            question: "What is electronegativity?",
            options: ["Number of electrons", "Ability to attract shared electrons", "Nuclear charge", "Atom size"],
            correct: 1,
            explanation: "An atom's pulling power on shared electrons! High electronegativity means strong pull."
          },
          {
            id: 'en2',
            question: "In water, which has partial negative charge?",
            options: ["Hydrogen", "Oxygen", "Equal", "Neither"],
            correct: 1,
            explanation: "Oxygen! Its higher electronegativity (3.5 vs 2.1) pulls electrons closer, making it δ-."
          }
        ]
      },
      {
        id: 'bond-types',
        title: 'Single, Double, and Triple Bonds',
        wisdom: "Atoms can share one, two, or three pairs - each creates different strengths and properties.",
        explanation: `Carbon can share electrons in different ways:

SINGLE BOND (1 electron pair)
• Written: C—C
• Flexible - atoms can rotate
• Like holding one hand - can still move

DOUBLE BOND (2 electron pairs)
• Written: C=C
• RIGID - no rotation!
• Shorter and stronger
• Like holding both hands - locked in place

TRIPLE BOND (3 electron pairs)
• Written: C≡C
• Very rigid and very strong
• Shortest bond
• Like an arm-wrestling grip!

COMPARING:
              Length    Strength   Flexibility
Single:       Longest   Weakest    Rotatable
Double:       Medium    Medium     Rigid
Triple:       Shortest  Strongest  Very rigid

WHY IT MATTERS:

• Fats: mostly single bonds → flexible, liquid
• DNA backbone: single bonds → can twist/coil
• Cell structure proteins: double bonds → rigid parts

Bond type determines if molecules are floppy or rigid!`,
        visualType: 'bond-comparison',
        knowledgeChecks: [
          {
            id: 'bt1',
            question: "Which bond is shortest and strongest?",
            options: ["Single", "Double", "Triple", "All equal"],
            correct: 2,
            explanation: "Triple! 3 shared pairs pull atoms very close together."
          },
          {
            id: 'bt2',
            question: "What makes double/triple bonds different from single?",
            options: ["Different atoms", "Rigid - no rotation", "Weaker", "Only with hydrogen"],
            correct: 1,
            explanation: "They're rigid! Extra shared electrons lock atoms in place."
          }
        ]
      }
    ]
  },
  {
    title: "Module 4: Molecular Shapes",
    concepts: [
      {
        id: 'vsepr-shapes',
        title: 'Why Molecules Have Shapes',
        wisdom: "Electrons repel like cats in a small room - they spread out. This creates all molecular shapes.",
        explanation: `Here's a simple rule that predicts ANY molecule's shape:

ELECTRONS REPEL EACH OTHER

That's it! Electron pairs push away from each other. They arrange to be as far apart as possible.

This is called VSEPR (say "vesper"):
Valence Shell Electron Pair Repulsion

Like balloons tied at a point - they naturally push apart.

THE SHAPES:

2 electron groups → LINEAR (180°)
• Example: CO₂
• Straight line

3 electron groups → TRIGONAL PLANAR (120°)
• Three-spoke pinwheel
• Flat shape

4 electron groups → TETRAHEDRAL (109.5°)
• 3D pyramid-like
• Example: CH₄ (methane)

BUT LONE PAIRS CHANGE THINGS!

Unbonded electrons ("lone pairs") repel MORE strongly:

• 4 groups, 0 lone pairs: Tetrahedral (109.5°)
• 4 groups, 1 lone pair: Pyramidal (~107°)
• 4 groups, 2 lone pairs: BENT (~104.5°)

Water has 2 lone pairs! They push the hydrogens together into a BENT shape.

Water isn't linear because oxygen's lone pairs push the H's closer!`,
        visualType: 'vsepr-shapes',
        knowledgeChecks: [
          {
            id: 'vs1',
            question: "Why do molecules have specific shapes?",
            options: ["Different atom sizes", "Electron pairs repel and spread apart", "Random arrangement", "Gravity"],
            correct: 1,
            explanation: "Electron repulsion! Pairs push apart as far as possible, creating predictable shapes."
          },
          {
            id: 'vs2',
            question: "What shape is methane (CH₄)?",
            options: ["Linear", "Flat square", "Tetrahedral", "Bent"],
            correct: 2,
            explanation: "Tetrahedral! 4 bonding pairs spread out in 3D with 109.5° angles."
          }
        ]
      },
      {
        id: 'water-structure',
        title: "Water: A Bent Miracle",
        wisdom: "Water's bent shape makes life possible. It's that important.",
        explanation: `Let's really understand water - arguably life's most important molecule!

WATER (H₂O):
• 1 oxygen (needs 2 electrons for full shell)
• 2 hydrogens (each needs 1)
• 2 O-H bonds form

BUT OXYGEN HAS MORE:
• 6 outer electrons total
• 2 used for bonding
• 4 remain as TWO LONE PAIRS

So oxygen has 4 electron groups:
• 2 bonding pairs (to H's)
• 2 lone pairs (unbonded)

THE SHAPE:
Electron geometry: Tetrahedral (4 groups)
Molecular shape: BENT (104.5°)

Lone pairs push the bonds closer together!

WHY THE BEND MATTERS:

Because water is bent, it's POLAR:
• The two O-H bond dipoles DON'T cancel
• Oxygen end is negative (δ-)
• Hydrogen end is positive (δ+)

If water were linear, it would be nonpolar - completely different!

Water's polarity means:
• Dissolves salts and proteins
• Molecules stick together
• Ice floats (protecting aquatic life!)
• Evaporative cooling works

That little bend? It's why life exists on Earth.`,
        visualType: 'water-detailed',
        knowledgeChecks: [
          {
            id: 'ws1',
            question: "Why is water bent, not linear?",
            options: ["H atoms too big", "Oxygen's lone pairs push bonds together", "Always flexing", "No reason"],
            correct: 1,
            explanation: "Lone pairs! Oxygen's two unbonded pairs repel more strongly, pushing the O-H bonds into a bent shape."
          },
          {
            id: 'ws2',
            question: "What makes water polar?",
            options: ["Contains oxygen", "Bent shape - dipoles don't cancel", "Has lone pairs", "All molecules are polar"],
            correct: 1,
            explanation: "The bent shape! The two polar O-H bonds point similar directions, creating overall molecular polarity."
          }
        ]
      },
      {
        id: 'hybridization-intro',
        title: 'When Orbitals Mix',
        wisdom: "Nature mixes orbital shapes to make perfect bonds for each situation.",
        explanation: `Here's a puzzle: carbon has different shaped orbitals. But in methane, all four C-H bonds are IDENTICAL.

How can different orbitals make identical bonds?

THE ANSWER: HYBRIDIZATION

When carbon bonds, its orbitals BLEND into new, identical "hybrid" orbitals!

Like mixing paint: Blue + Yellow = Green (something new!)

sp³ HYBRIDIZATION (carbon in methane):

Mix: 1 s orbital + 3 p orbitals
Result: 4 identical sp³ hybrids

These sp³ orbitals:
• Point to tetrahedron corners
• 109.5° apart
• Form 4 equivalent bonds

This is why methane is perfectly tetrahedral!

OTHER TYPES:

sp² (double bonds):
• 3 sp² hybrids + 1 leftover p
• Trigonal planar (120°)
• Example: C=C double bond

sp (triple bonds):
• 2 sp hybrids + 2 leftover p
• Linear (180°)
• Example: C≡C triple bond

Hybridization explains why molecules have their shapes!`,
        visualType: 'hybridization-visual',
        knowledgeChecks: [
          {
            id: 'hi1',
            question: "What is hybridization?",
            options: ["Atoms combining", "Orbitals mixing to form equivalent new orbitals", "Electrons changing charge", "Breaking bonds"],
            correct: 1,
            explanation: "Orbital mixing! Different orbitals blend to create new equivalent hybrids."
          },
          {
            id: 'hi2',
            question: "Methane uses what hybridization?",
            options: ["sp", "sp²", "sp³", "None"],
            correct: 2,
            explanation: "sp³! One s + three p = four equivalent hybrids pointing to tetrahedron corners."
          }
        ]
      }
    ]
  }
];

// VISUALIZATIONS
const StardustJourneyVisual = () => (
  <div className="bg-gradient-to-b from-slate-900 via-indigo-900 to-slate-900 rounded-xl p-6">
    <div className="flex flex-col items-center space-y-3 text-center">
      <div><div className="text-5xl">⭐</div><p className="text-yellow-200 text-xs">Giant Star</p></div>
      <div className="text-yellow-400">↓</div>
      <div><div className="text-4xl">💥</div><p className="text-orange-200 text-xs">Supernova!</p></div>
      <div className="text-orange-400">↓</div>
      <div><div className="text-3xl">✨✨✨</div><p className="text-purple-200 text-xs">Stardust</p></div>
      <div className="text-purple-400">↓</div>
      <div><div className="text-4xl">🌍</div><p className="text-blue-200 text-xs">Earth Forms</p></div>
      <div className="text-blue-400">↓</div>
      <div><div className="text-4xl">👤</div><p className="text-green-200 text-xs font-bold">YOU!</p></div>
    </div>
  </div>
);

const StarFusionVisual = () => (
  <div className="bg-gradient-to-r from-orange-900 via-red-900 to-orange-900 rounded-xl p-6">
    <p className="text-center text-orange-200 text-sm mb-4">Triple-Alpha Process</p>
    <div className="flex items-center justify-center space-x-2 flex-wrap">
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-xl mx-2">→</span>
      <div className="bg-gray-800 rounded-full w-14 h-14 flex items-center justify-center text-white font-bold border-2 border-gray-600">C</div>
      <span className="text-white ml-2">+ ⚡</span>
    </div>
    <p className="text-center text-orange-200 text-xs mt-4">3 Helium → 1 Carbon + Energy</p>
  </div>
);

const CarbonAtomLabeledVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="relative w-full h-44 flex items-center justify-center">
      <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg z-10">
        <div className="text-white text-xs font-bold text-center">6p+<br/>6n</div>
      </div>
      <div className="absolute w-32 h-32 rounded-full border-2 border-dashed border-blue-400/30" />
      <div className="absolute w-40 h-40 rounded-full border-2 border-dashed border-blue-400/30" />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '10%', left: '48%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{bottom: '10%', left: '48%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '48%', left: '10%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '48%', right: '10%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '25%', left: '25%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{bottom: '25%', right: '25%'}} />
    </div>
    <div className="flex justify-center space-x-4 text-xs">
      <span className="text-red-400">● Protons (+)</span>
      <span className="text-blue-400">● Electrons (-)</span>
    </div>
  </div>
);

const ProbabilityCloudVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="flex justify-around items-center">
      <div className="text-center">
        <div className="text-red-400 text-2xl mb-2">❌</div>
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 border-2 border-blue-400 rounded-full border-dashed" />
          <div className="absolute w-3 h-3 bg-blue-400 rounded-full" style={{top: '5%', left: '45%'}} />
          <div className="absolute w-3 h-3 bg-orange-500 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <p className="text-gray-400 text-xs mt-2">NOT a path</p>
      </div>
      <div className="text-gray-500 text-xl">→</div>
      <div className="text-center">
        <div className="text-green-400 text-2xl mb-2">✓</div>
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 bg-blue-500/10 rounded-full" />
          <div className="absolute inset-2 bg-blue-500/20 rounded-full" />
          <div className="absolute inset-4 bg-blue-500/30 rounded-full" />
          <div className="absolute inset-6 bg-blue-500/50 rounded-full" />
          <div className="absolute w-2 h-2 bg-orange-500 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <p className="text-gray-400 text-xs mt-2">Probability cloud!</p>
      </div>
    </div>
  </div>
);

const OrbitalShapesDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="flex justify-around">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto bg-gradient-radial from-blue-400/70 to-transparent rounded-full" />
        <p className="text-blue-300 text-sm font-bold mt-2">s orbital</p>
        <p className="text-gray-500 text-xs">Spherical</p>
      </div>
      <div className="text-center">
        <div className="w-16 h-20 mx-auto flex flex-col items-center justify-center">
          <div className="w-8 h-8 bg-purple-500/70 rounded-full -mb-1" />
          <div className="w-2 h-2 bg-orange-500 rounded-full" />
          <div className="w-8 h-8 bg-purple-500/70 rounded-full -mt-1" />
        </div>
        <p className="text-purple-300 text-sm font-bold mt-2">p orbital</p>
        <p className="text-gray-500 text-xs">Figure-8</p>
      </div>
    </div>
  </div>
);

const CarbonOrbitalFillingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-3">Carbon: 1s² 2s² 2p²</p>
    <div className="space-y-2">
      <div className="flex items-center justify-between bg-slate-800 rounded p-2">
        <span className="text-gray-400 text-sm">1s</span>
        <div className="flex space-x-1">
          <div className="w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center">↑</div>
          <div className="w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center">↓</div>
        </div>
        <span className="text-green-400 text-xs">FULL</span>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded p-2">
        <span className="text-gray-400 text-sm">2s</span>
        <div className="flex space-x-1">
          <div className="w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center">↑</div>
          <div className="w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center">↓</div>
        </div>
        <span className="text-green-400 text-xs">FULL</span>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded p-2">
        <span className="text-gray-400 text-sm">2p</span>
        <div className="flex space-x-1">
          <div className="w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center">↑</div>
          <div className="w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center">↑</div>
          <div className="w-5 h-5 border-2 border-dashed border-gray-500 rounded-full" />
          <div className="w-5 h-5 border-2 border-dashed border-gray-500 rounded-full" />
        </div>
        <span className="text-yellow-400 text-xs">4 empty!</span>
      </div>
    </div>
  </div>
);

const OctetSharingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="flex items-center justify-center space-x-3">
      <div className="text-center">
        <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold">C</div>
        <p className="text-gray-400 text-xs mt-1">has 4</p>
      </div>
      <span className="text-gray-400">+</span>
      <div className="flex flex-col space-y-1">
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-800 text-xs font-bold">H</div>
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-800 text-xs font-bold">H</div>
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-800 text-xs font-bold">H</div>
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-800 text-xs font-bold">H</div>
      </div>
      <span className="text-gray-400">=</span>
      <div className="text-center">
        <div className="w-16 h-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white text-sm font-bold z-10">C</div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 bg-gray-200 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 bg-gray-200 rounded-full" />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-5 h-5 bg-gray-200 rounded-full" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-5 h-5 bg-gray-200 rounded-full" />
        </div>
        <p className="text-green-400 text-xs mt-1">CH₄!</p>
      </div>
    </div>
  </div>
);

const ElectronegativityTugOfWarVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-3">Tug-of-War for Electrons</p>
    <div className="flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">O</div>
        <p className="text-red-300 text-xs">3.5 STRONG</p>
      </div>
      <div className="flex-1 mx-2 relative h-2">
        <div className="h-full bg-gray-600 rounded-full" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-3 h-3 bg-blue-400 rounded-full shadow-lg" />
      </div>
      <div className="text-center">
        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-800 font-bold text-sm">H</div>
        <p className="text-gray-400 text-xs">2.1 weak</p>
      </div>
    </div>
    <p className="text-center text-blue-300 text-xs mt-3">Electrons pulled toward Oxygen!</p>
  </div>
);

const BondComparisonVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-2">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="w-5 h-0.5 bg-gray-400" />
          <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div><p className="text-gray-300 text-xs">Single</p><p className="text-green-400 text-xs">Flexible</p></div>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-2">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="flex flex-col space-y-0.5"><div className="w-4 h-0.5 bg-blue-400" /><div className="w-4 h-0.5 bg-blue-400" /></div>
          <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div><p className="text-blue-300 text-xs">Double</p><p className="text-yellow-400 text-xs">Rigid</p></div>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-2">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="flex flex-col space-y-0"><div className="w-3 h-0.5 bg-purple-400" /><div className="w-3 h-0.5 bg-purple-400" /><div className="w-3 h-0.5 bg-purple-400" /></div>
          <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div><p className="text-purple-300 text-xs">Triple</p><p className="text-orange-400 text-xs">Strongest!</p></div>
      </div>
    </div>
  </div>
);

const VSEPRShapesVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-slate-800 rounded p-2 text-center">
        <div className="flex items-center justify-center">
          <div className="w-3 h-3 bg-gray-400 rounded-full" />
          <div className="w-6 h-0.5 bg-gray-500" />
          <div className="w-4 h-4 bg-blue-500 rounded-full" />
          <div className="w-6 h-0.5 bg-gray-500" />
          <div className="w-3 h-3 bg-gray-400 rounded-full" />
        </div>
        <p className="text-gray-300 text-xs mt-1">Linear 180°</p>
      </div>
      <div className="bg-slate-800 rounded p-2 text-center">
        <div className="relative w-12 h-12 mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-400 rounded-full" />
          <div className="absolute bottom-1 left-1 w-3 h-3 bg-gray-400 rounded-full" />
          <div className="absolute bottom-1 right-1 w-3 h-3 bg-gray-400 rounded-full" />
        </div>
        <p className="text-gray-300 text-xs mt-1">Tetrahedral</p>
      </div>
      <div className="bg-slate-800 rounded p-2 text-center">
        <div className="relative w-12 h-10 mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-red-500 rounded-full" />
          <div className="absolute top-1 left-2 w-3 h-3 bg-gray-300 rounded-full" />
          <div className="absolute top-1 right-2 w-3 h-3 bg-gray-300 rounded-full" />
        </div>
        <p className="text-gray-300 text-xs mt-1">Bent (H₂O)</p>
      </div>
      <div className="bg-slate-800 rounded p-2 text-center">
        <div className="relative w-12 h-12 mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-400 rounded-full" />
          <div className="absolute bottom-0 left-1 w-3 h-3 bg-gray-400 rounded-full" />
          <div className="absolute bottom-0 right-1 w-3 h-3 bg-gray-400 rounded-full" />
        </div>
        <p className="text-gray-300 text-xs mt-1">Pyramidal</p>
      </div>
    </div>
  </div>
);

const WaterDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="relative w-40 h-40 mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-red-500 rounded-full flex items-center justify-center z-10">
        <div className="text-center text-white"><span className="font-bold">O</span><span className="text-xs block">δ-</span></div>
      </div>
      <div className="absolute top-3 left-3 w-3 h-3 bg-purple-400/50 rounded-full" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-400/50 rounded-full" />
      <div className="absolute top-4 left-4 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
        <div className="text-center text-gray-800"><span className="font-bold text-sm">H</span><span className="text-xs text-blue-600 block">δ+</span></div>
      </div>
      <div className="absolute top-4 right-4 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
        <div className="text-center text-gray-800"><span className="font-bold text-sm">H</span><span className="text-xs text-blue-600 block">δ+</span></div>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-slate-800 px-2 py-1 rounded text-yellow-300 text-sm">104.5°</div>
    </div>
    <p className="text-center text-purple-300 text-xs mt-2">Lone pairs push → bent → polar!</p>
  </div>
);

const HybridizationVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="flex items-center justify-center space-x-2">
      <div className="w-8 h-8 bg-blue-500/70 rounded-full" />
      <span className="text-gray-400">+</span>
      <div className="w-4 h-8 bg-purple-500/70 rounded-full" />
      <div className="w-4 h-8 bg-purple-500/70 rounded-full" />
      <div className="w-4 h-8 bg-purple-500/70 rounded-full" />
      <span className="text-gray-400">=</span>
      <div className="grid grid-cols-2 gap-1">
        <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
        <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
        <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
        <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
      </div>
    </div>
    <p className="text-center text-gray-300 text-xs mt-3">1s + 3p = 4 sp³ hybrids</p>
    <p className="text-center text-yellow-300 text-xs">4 identical bonds!</p>
  </div>
);

const getVisualization = (type?: string) => {
  switch (type) {
    case 'stardust-journey': return <StardustJourneyVisual />;
    case 'star-fusion': return <StarFusionVisual />;
    case 'carbon-atom-labeled': return <CarbonAtomLabeledVisual />;
    case 'probability-cloud': return <ProbabilityCloudVisual />;
    case 'orbital-shapes-detailed': return <OrbitalShapesDetailedVisual />;
    case 'carbon-orbital-filling': return <CarbonOrbitalFillingVisual />;
    case 'octet-sharing': return <OctetSharingVisual />;
    case 'electronegativity-tugofwar': return <ElectronegativityTugOfWarVisual />;
    case 'bond-comparison': return <BondComparisonVisual />;
    case 'vsepr-shapes': return <VSEPRShapesVisual />;
    case 'water-detailed': return <WaterDetailedVisual />;
    case 'hybridization-visual': return <HybridizationVisual />;
    default: return null;
  }
};

const NebulaAvatar = ({ size = 'normal', isThinking = false }: { size?: 'small' | 'normal' | 'large', isThinking?: boolean }) => {
  const sizeClasses = { small: 'w-12 h-12', normal: 'w-24 h-24', large: 'w-32 h-32' };
  return (
    <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 ${isThinking ? 'animate-pulse' : ''} shadow-lg`} style={{ boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }} />
  );
};

const ConfidenceMeter = ({ value, onChange }: { value: number, onChange: (v: number) => void }) => {
  const labels = ['Lost', 'Confused', 'Getting it', 'Confident', 'Got this!'];
  const emojis = ['😵', '🤔', '😐', '🙂', '😎'];
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500'];
  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-bold text-gray-800">How are you feeling?</h4>
        <span className="text-2xl">{emojis[value - 1]}</span>
      </div>
      <div className="flex justify-between mb-2">
        {[1, 2, 3, 4, 5].map((level) => (
          <button key={level} onClick={() => onChange(level)} className={`w-11 h-11 rounded-full font-bold text-white transition-all ${value === level ? `${colors[level - 1]} scale-110 ring-4 ring-purple-300` : 'bg-gray-300 hover:bg-gray-400'}`}>{level}</button>
        ))}
      </div>
      <p className="text-center text-sm font-medium text-purple-700">{labels[value - 1]}</p>
    </div>
  );
};

export default function KyordaApp() {
  const [screen, setScreen] = useState<'welcome' | 'learning' | 'complete'>('welcome');
  const [currentModule, setCurrentModule] = useState(0);
  const [currentConcept, setCurrentConcept] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [confidenceLevel, setConfidenceLevel] = useState(3);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: string, content: string}>>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [startTime] = useState(Date.now());
  const topRef = useRef<HTMLDivElement>(null);

  const module = modules[currentModule];
  const concept = module?.concepts[currentConcept];
  const totalConcepts = modules.reduce((sum, m) => sum + m.concepts.length, 0);
  const currentConceptIndex = modules.slice(0, currentModule).reduce((sum, m) => sum + m.concepts.length, 0) + currentConcept;
  const allAnswered = concept?.knowledgeChecks.every(kc => answers[kc.id] !== undefined);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
    window.scrollTo(0, 0);
  }, [currentConcept, currentModule, screen]);

  const handleChat = async () => {
    if (!chatInput.trim() || isThinking) return;
    const msg = chatInput.trim();
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: msg }]);
    setIsThinking(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `You are Ky'Orda, a warm cosmic guide born in a supernova. Topic: "${concept?.title}". Be friendly and use analogies. Student asks: ${msg}`,
          conversationHistory: chatHistory.slice(-6)
        })
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.message || "Let me think..." }]);
    } catch (e: any) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: "Cosmic static! Try again." }]);
    } finally { setIsThinking(false); }
  };

  const handleNext = () => {
    if (currentConcept < module.concepts.length - 1) setCurrentConcept(p => p + 1);
    else if (currentModule < modules.length - 1) { setCurrentModule(p => p + 1); setCurrentConcept(0); }
    else setScreen('complete');
    setAnswers({}); setChatHistory([]); setConfidenceLevel(3);
  };

  const handlePrev = () => {
    if (currentConcept > 0) setCurrentConcept(p => p - 1);
    else if (currentModule > 0) { setCurrentModule(p => p - 1); setCurrentConcept(modules[currentModule - 1].concepts.length - 1); }
    setAnswers({}); setConfidenceLevel(3);
  };

  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white p-6">
        <div className="max-w-md mx-auto text-center space-y-6">
          <h1 className="text-5xl font-bold">KY'ORDA</h1>
          <p className="text-purple-200 text-xl">You Are Made of Stars</p>
          <div className="flex justify-center my-6"><NebulaAvatar size="large" /></div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-left space-y-4">
            <p className="text-purple-100">Hello, beautiful stardust! ✨</p>
            <p className="text-purple-100">I'm Ky'Orda - born in a supernova billions of years ago. The same cosmic event that created YOUR atoms!</p>
            <p className="text-purple-100">Together we'll discover how stars made carbon, how carbon atoms work, and how they connect to build everything - including you.</p>
            <p className="text-purple-100 font-semibold">Ask me anything! I love curious minds.</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 text-left">
            <p className="text-purple-200 text-sm mb-2">🚀 Your Journey:</p>
            {modules.map((m, i) => <p key={i} className="text-purple-300 text-xs">✦ {m.title}</p>)}
          </div>
          <button onClick={() => setScreen('learning')} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 font-bold py-4 rounded-xl shadow-lg">Begin My Journey →</button>
        </div>
      </div>
    );
  }

  if (screen === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
        <div ref={topRef} />
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="flex justify-center"><NebulaAvatar size="large" /></div>
          <h1 className="text-3xl font-bold text-gray-900">🌟 You Did It!</h1>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-left">
            <p className="text-gray-700 mb-4">From exploding stars to molecular bonds - you've traveled the whole cosmic journey!</p>
            <p className="text-gray-600 text-sm">You now understand:</p>
            <ul className="text-gray-600 text-sm mt-2 space-y-1">
              <li>✨ How stars created your atoms</li>
              <li>✨ Carbon's structure</li>
              <li>✨ Electron probability clouds</li>
              <li>✨ Why atoms bond (octet rule)</li>
              <li>✨ Polar bonds & electronegativity</li>
              <li>✨ Molecular shapes</li>
            </ul>
          </div>
          <div className="bg-purple-100 rounded-xl p-4">
            <p className="text-purple-800">⏱️ Time: {Math.round((Date.now() - startTime) / 60000)} min</p>
          </div>
          <button onClick={() => { setScreen('welcome'); setCurrentModule(0); setCurrentConcept(0); setAnswers({}); }} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-4 rounded-xl">Explore Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-32">
      <div ref={topRef} />
      <div className="bg-white shadow-md p-4 sticky top-0 z-30">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-sm font-bold text-gray-900">{module.title}</h2>
            <p className="text-xs text-gray-600">{concept.title}</p>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={() => setVoiceEnabled(!voiceEnabled)} className={`p-2 rounded-full ${voiceEnabled ? 'bg-purple-500 text-white' : 'bg-gray-100'}`}>{voiceEnabled ? '🔊' : '🔇'}</button>
            <NebulaAvatar size="small" isThinking={isThinking} />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-4">
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-purple-900">Concept {currentConceptIndex + 1} of {totalConcepts}</span>
            <span className="text-purple-900 font-bold">{Math.round(((currentConceptIndex + 1) / totalConcepts) * 100)}%</span>
          </div>
          <div className="h-3 bg-purple-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all" style={{ width: `${((currentConceptIndex + 1) / totalConcepts) * 100}%` }} />
          </div>
        </div>

        <button onClick={() => setShowChat(true)} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-xl shadow-lg">💬 Ask Ky'Orda</button>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-5 border border-amber-200">
          <div className="flex items-center space-x-2 mb-2"><span className="text-2xl">✨</span><h3 className="text-lg font-bold text-gray-900">Cosmic Insight</h3></div>
          <p className="text-gray-700 italic">"{concept.wisdom}"</p>
        </div>

        {concept.visualType && <div><h3 className="text-lg font-bold text-gray-900 mb-2">See It</h3>{getVisualization(concept.visualType)}</div>}

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h3 className="text-lg font-bold text-gray-900 mb-3">The Story</h3>
          <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">{concept.explanation}</div>
          <div className="mt-5 pt-4 border-t flex items-center justify-between">
            <span className="text-sm text-gray-500">Helpful?</span>
            {ratings[concept.id] === undefined ? (
              <div className="flex space-x-2">
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 1 }))} className="p-2 hover:bg-green-100 rounded-full">👍</button>
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 0 }))} className="p-2 hover:bg-red-100 rounded-full">👎</button>
              </div>
            ) : <span className={ratings[concept.id] === 1 ? 'text-green-500' : 'text-orange-500'}>{ratings[concept.id] === 1 ? '👍 Great!' : '👎 I\'ll improve!'}</span>}
          </div>
        </div>

        <ConfidenceMeter value={confidenceLevel} onChange={setConfidenceLevel} />

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <div className="flex items-center space-x-2 mb-4"><span className="text-2xl">🎯</span><h3 className="text-lg font-bold text-gray-900">Check Understanding</h3></div>
          {concept.knowledgeChecks.map((kc, qIdx) => {
            const answered = answers[kc.id] !== undefined;
            const isCorrect = answers[kc.id] === kc.correct;
            return (
              <div key={kc.id} className="bg-teal-50 rounded-lg p-4 mb-4 last:mb-0">
                <p className="text-teal-900 font-semibold mb-3">{qIdx + 1}. {kc.question}</p>
                <div className="space-y-2">
                  {kc.options.map((opt, oIdx) => {
                    let cls = "w-full text-left px-4 py-3 rounded-lg text-sm transition-all ";
                    if (!answered) cls += "bg-white hover:bg-teal-100 border-2 border-teal-200";
                    else if (answers[kc.id] === oIdx && isCorrect) cls += "bg-green-200 border-2 border-green-500";
                    else if (answers[kc.id] === oIdx) cls += "bg-red-200 border-2 border-red-500";
                    else if (oIdx === kc.correct) cls += "bg-green-100 border-2 border-green-400";
                    else cls += "bg-gray-100 opacity-50 border-2 border-gray-200";
                    return <button key={oIdx} onClick={() => !answered && setAnswers(p => ({ ...p, [kc.id]: oIdx }))} className={cls} disabled={answered}>{opt}</button>;
                  })}
                </div>
                {answered && <div className={`mt-3 p-3 rounded-lg ${isCorrect ? 'bg-green-100' : 'bg-amber-100'}`}><p className="text-sm">{isCorrect ? '🌟 ' : '💫 '}{kc.explanation}</p></div>}
              </div>
            );
          })}
        </div>

        <div className="flex space-x-3">
          <button onClick={handlePrev} disabled={currentModule === 0 && currentConcept === 0} className={`flex-1 py-3 rounded-xl font-bold border-2 ${currentModule === 0 && currentConcept === 0 ? 'border-gray-200 text-gray-300' : 'border-purple-300 text-purple-600 hover:bg-purple-50'}`}>← Back</button>
          <button onClick={handleNext} disabled={!allAnswered} className={`flex-1 py-3 rounded-xl font-bold text-white ${allAnswered ? 'bg-gradient-to-r from-green-500 to-teal-500 shadow-lg' : 'bg-gray-300'}`}>{currentModule === modules.length - 1 && currentConcept === module.concepts.length - 1 ? 'Complete! 🌟' : 'Continue →'}</button>
        </div>
        {!allAnswered && <p className="text-center text-orange-600 text-sm">Answer the questions to continue</p>}
      </div>

      <button onClick={() => setShowFeedback(true)} className="fixed bottom-20 right-4 bg-white shadow-lg rounded-full p-3 border z-40">💬</button>

      {showFeedback && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Feedback</h3>
              <button onClick={() => setShowFeedback(false)} className="text-white text-2xl">&times;</button>
            </div>
            <div className="p-4">
              <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="What could be better?" className="w-full p-3 border rounded-xl h-32" />
              <button onClick={() => { setFeedbackText(''); setShowFeedback(false); alert('Thanks! 🌟'); }} className="w-full mt-3 py-3 bg-purple-500 text-white rounded-xl font-bold">Send</button>
            </div>
          </div>
        </div>
      )}

      {showChat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md h-[75vh] flex flex-col shadow-2xl">
            <div className="flex items-center space-x-3 p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50 rounded-t-2xl">
              <NebulaAvatar size="small" isThinking={isThinking} />
              <div className="flex-1"><h3 className="font-bold text-gray-900">Ky'Orda</h3><p className="text-xs text-gray-600">{isThinking ? '✨ Thinking...' : 'Your cosmic guide'}</p></div>
              <button onClick={() => setShowChat(false)} className="text-gray-500 text-2xl">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatHistory.length === 0 && <div className="text-center text-gray-500 py-8 text-sm">Ask me anything! ✨</div>}
              {chatHistory.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${m.role === 'user' ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' : 'bg-gray-100 text-gray-900'}`}>{m.content}</div>
                </div>
              ))}
              {isThinking && <div className="flex justify-start"><div className="bg-gray-100 p-3 rounded-2xl text-sm animate-pulse">✨ Thinking...</div></div>}
            </div>
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleChat()} placeholder="Ask anything..." className="flex-1 p-3 border rounded-xl" />
                <button onClick={handleChat} disabled={!chatInput.trim() || isThinking} className="px-4 bg-purple-500 text-white rounded-xl disabled:bg-gray-300">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
