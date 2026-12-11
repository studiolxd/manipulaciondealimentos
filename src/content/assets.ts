// Every game graphic (backgrounds, characters, cards) is listed here; interface
// graphics belong to the design system (src/design-system/icons.manifest.ts).
// Files live in public/ with stable names, so final artwork replaces a
// placeholder by overwriting the PNG with the same name and size.

export interface AssetSpec {
  path: string
  width: number
  height: number
}

export const assets = {
  addressFormBackground: { path: 'assets/backgrounds/address-form.png', width: 1920, height: 1080 },
  facadeBackground: { path: 'assets/backgrounds/facade.png', width: 1920, height: 1080 },
  diningRoomBackground: { path: 'assets/backgrounds/dining-room.png', width: 1920, height: 1080 },
  diningTableBackground: { path: 'assets/backgrounds/dining-table.png', width: 1920, height: 1080 },
  diningTableTopBackground: { path: 'assets/backgrounds/dining-table-top.png', width: 1920, height: 1080 },
  davidStanding: { path: 'assets/characters/david-standing.png', width: 640, height: 960 },
  // Welcome scene in the dining room: David from the waist up, cut out of its background.
  davidDiningRoom: { path: 'assets/characters/david-dining-room.png', width: 988, height: 1200 },
  davidSeated: { path: 'assets/characters/david-seated.png', width: 720, height: 640 },
  // Activity 2: portraits on the ID cards, head to chest, in work uniform.
  // The blank card the portraits and texts go on: the proportions of the card
  // in the activity (620 × 700) and corners that end up with its radius (32).
  cardPaper: { path: 'assets/cards/paper.png', width: 853, height: 963 },
  cardOscar: { path: 'assets/cards/oscar.png', width: 800, height: 800 },
  cardLaura: { path: 'assets/cards/laura.png', width: 800, height: 800 },
  cardPablo: { path: 'assets/cards/pablo.png', width: 800, height: 800 },
  cardMarta: { path: 'assets/cards/marta.png', width: 800, height: 800 },
  cardMiguel: { path: 'assets/cards/miguel.png', width: 800, height: 800 },
  cardJavier: { path: 'assets/cards/javier.png', width: 800, height: 800 },
  cardAna: { path: 'assets/cards/ana.png', width: 800, height: 800 },
  cardSonia: { path: 'assets/cards/sonia.png', width: 800, height: 800 },
  cardCarmen: { path: 'assets/cards/carmen.png', width: 800, height: 800 },
  cardSergio: { path: 'assets/cards/sergio.png', width: 800, height: 800 },
  cardElena: { path: 'assets/cards/elena.png', width: 800, height: 800 },
  // Scenes 7 to 27: reception, counter, changing room and David standing.
  receptionBackground: { path: 'assets/backgrounds/reception.png', width: 1920, height: 1080 },
  // The same reception with David standing, not pointing at the tablet: from scene 20 on, once the tablet is no longer used.
  receptionStandingBackground: { path: 'assets/backgrounds/reception-standing.png', width: 1920, height: 1080 },
  tabletFrameImage: { path: 'assets/backgrounds/tablet-frame.png', width: 1920, height: 1080 },
  counterTopBackground: { path: 'assets/backgrounds/counter-top.png', width: 1920, height: 1080 },
  // The changing room, with the health poster painted on the wall by the door.
  lockerRoomBackground: { path: 'assets/backgrounds/locker-room.png', width: 1920, height: 1080 },
  // The same room with David drawn in: standing on the right, by the door (scenes 24, 27 and 34)...
  lockerRoomDavidRightBackground: { path: 'assets/backgrounds/locker-room-david-right.png', width: 1920, height: 1080 },
  // ...on the left pointing at the poster (scene 25)...
  lockerRoomDavidPointingBackground: { path: 'assets/backgrounds/locker-room-david-pointing.png', width: 1920, height: 1080 },
  // ...and standing as in scene 24, but on the left (scene 26, dimmed behind the poster).
  lockerRoomDavidLeftBackground: { path: 'assets/backgrounds/locker-room-david-left.png', width: 1920, height: 1080 },
  // Activity 7: the poster in close-up, portrait like the one on the wall. Only its paper: the text is laid
  // over it (Poster), with an icon beside the symptoms and one beside the steps, transparent PNGs.
  healthPosterArtwork: { path: 'assets/objects/health-poster.png', width: 780, height: 1000 },
  healthPosterSymptomsIcon: { path: 'assets/objects/health-poster-symptoms.png', width: 256, height: 256 },
  healthPosterStepsIcon: { path: 'assets/objects/health-poster-steps.png', width: 256, height: 256 },
  davidHalfBody: { path: 'assets/characters/david-half-body.png', width: 720, height: 900 },
  // Activities 9 and 10 (scenes 35 to 40): the kitchen sink, the things on it and the pictograms.
  kitchenSinkBackground: { path: 'assets/backgrounds/kitchen-sink.png', width: 1920, height: 1080 },
  washingHands: { path: 'assets/objects/washing-hands.png', width: 740, height: 440 },
  soapDispenser: { path: 'assets/objects/soap-dispenser.png', width: 140, height: 220 },
  // Activity 9: each washing gesture in two layers, the hand underneath and the
  // one on top that follows the pointer. The same width as washingHands; the top
  // layer is taller, its forearm going on below the bottom edge so that it is
  // never seen cut when the hand moves up (120 px more than the hands).
  handsPalmsBase: { path: 'assets/objects/hands/palms-base.png', width: 740, height: 440 },
  handsPalmsTop: { path: 'assets/objects/hands/palms-top.png', width: 740, height: 560 },
  handsBackBase: { path: 'assets/objects/hands/back-base.png', width: 740, height: 440 },
  handsBackTop: { path: 'assets/objects/hands/back-top.png', width: 740, height: 560 },
  handsBetweenFingersBase: { path: 'assets/objects/hands/between-fingers-base.png', width: 740, height: 440 },
  handsBetweenFingersTop: { path: 'assets/objects/hands/between-fingers-top.png', width: 740, height: 560 },
  handsFingertipsBase: { path: 'assets/objects/hands/fingertips-base.png', width: 740, height: 440 },
  handsFingertipsTop: { path: 'assets/objects/hands/fingertips-top.png', width: 740, height: 560 },
  handsThumbsBase: { path: 'assets/objects/hands/thumbs-base.png', width: 740, height: 440 },
  handsThumbsTop: { path: 'assets/objects/hands/thumbs-top.png', width: 740, height: 560 },
  handsNailsBase: { path: 'assets/objects/hands/nails-base.png', width: 740, height: 440 },
  handsNailsTop: { path: 'assets/objects/hands/nails-top.png', width: 740, height: 560 },
  handsWristsBase: { path: 'assets/objects/hands/wrists-base.png', width: 740, height: 440 },
  handsWristsTop: { path: 'assets/objects/hands/wrists-top.png', width: 740, height: 560 },
  paperTowel: { path: 'assets/objects/paper-towel.png', width: 160, height: 200 },
  washSituation1: { path: 'assets/pictograms/wash-situation-1.png', width: 400, height: 400 },
  washSituation2: { path: 'assets/pictograms/wash-situation-2.png', width: 400, height: 400 },
  washSituation3: { path: 'assets/pictograms/wash-situation-3.png', width: 400, height: 400 },
  washSituation4: { path: 'assets/pictograms/wash-situation-4.png', width: 400, height: 400 },
  washSituation5: { path: 'assets/pictograms/wash-situation-5.png', width: 400, height: 400 },
  washSituation6: { path: 'assets/pictograms/wash-situation-6.png', width: 400, height: 400 },
  washSituation7: { path: 'assets/pictograms/wash-situation-7.png', width: 400, height: 400 },
  washSituation8: { path: 'assets/pictograms/wash-situation-8.png', width: 400, height: 400 },
  washSituation9: { path: 'assets/pictograms/wash-situation-9.png', width: 400, height: 400 },
  washSituation10: { path: 'assets/pictograms/wash-situation-10.png', width: 400, height: 400 },
  washSituation11: { path: 'assets/pictograms/wash-situation-11.png', width: 400, height: 400 },
  washSituation12: { path: 'assets/pictograms/wash-situation-12.png', width: 400, height: 400 },
  washSituation13: { path: 'assets/pictograms/wash-situation-13.png', width: 400, height: 400 },
  washSituation14: { path: 'assets/pictograms/wash-situation-14.png', width: 400, height: 400 },
  // Activities 11 and 12 (scenes 41 to 47): the kitchen counter with the first-aid kit and the wound-care pieces.
  kitchenCounterBackground: { path: 'assets/backgrounds/kitchen-counter.png', width: 1920, height: 1080 },
  woundedHands: { path: 'assets/objects/wounded-hands.png', width: 800, height: 460 },
  cottonPad: { path: 'assets/objects/cotton-pad.png', width: 160, height: 120 },
  woundDisinfectant: { path: 'assets/objects/wound-disinfectant.png', width: 140, height: 200 },
  bandage: { path: 'assets/objects/bandage.png', width: 180, height: 120 },
  scissors: { path: 'assets/objects/scissors.png', width: 200, height: 140 },
  disposableGlove: { path: 'assets/objects/disposable-glove.png', width: 160, height: 160 },
  // Activity 3: thumbnails of the security camera videos (videos.ts).
  cameraThumbnail1: { path: 'assets/cameras/thumbnail-1.png', width: 480, height: 270 },
  cameraThumbnail2: { path: 'assets/cameras/thumbnail-2.png', width: 480, height: 270 },
  cameraThumbnail3: { path: 'assets/cameras/thumbnail-3.png', width: 480, height: 270 },
  cameraThumbnail4: { path: 'assets/cameras/thumbnail-4.png', width: 480, height: 270 },
  cameraThumbnail5: { path: 'assets/cameras/thumbnail-5.png', width: 480, height: 270 },
  cameraThumbnail6: { path: 'assets/cameras/thumbnail-6.png', width: 480, height: 270 },
  cameraThumbnail7: { path: 'assets/cameras/thumbnail-7.png', width: 480, height: 270 },
  cameraThumbnail8: { path: 'assets/cameras/thumbnail-8.png', width: 480, height: 270 },
  // Activity 4: the kitchen with the 8 broken rules (points in kitchenDetectives.ts).
  kitchenScene: { path: 'assets/kitchen/kitchen.png', width: 1600, height: 1000 },
  // The same kitchen with the 8 rules kept: each point shows its part of it once its rule is placed.
  kitchenSceneFixed: { path: 'assets/kitchen/kitchen-fixed.png', width: 1600, height: 1000 },
  // Activity 8: workers, their hands and a layer for each state of each element (uniformCheck.ts).
  worker1: { path: 'assets/uniform/worker1.png', width: 420, height: 1000 },
  worker1Hands: { path: 'assets/uniform/worker1-hands.png', width: 1200, height: 600 },
  worker1EarringProblem: { path: 'assets/uniform/worker1-earring-problem.png', width: 62, height: 62 },
  worker1EarringCorrected: { path: 'assets/uniform/worker1-earring-corrected.png', width: 62, height: 62 },
  worker1BeardProblem: { path: 'assets/uniform/worker1-beard-problem.png', width: 100, height: 90 },
  worker1BeardCorrected: { path: 'assets/uniform/worker1-beard-corrected.png', width: 100, height: 90 },
  worker1PhoneProblem: { path: 'assets/uniform/worker1-phone-problem.png', width: 60, height: 60 },
  worker1PhoneCorrected: { path: 'assets/uniform/worker1-phone-corrected.png', width: 60, height: 60 },
  worker1NailsProblem: { path: 'assets/uniform/worker1-nails-problem.png', width: 380, height: 170 },
  worker1NailsCorrected: { path: 'assets/uniform/worker1-nails-corrected.png', width: 380, height: 170 },
  worker2: { path: 'assets/uniform/worker2.png', width: 420, height: 1000 },
  worker2Hands: { path: 'assets/uniform/worker2-hands.png', width: 1200, height: 600 },
  worker2WatchProblem: { path: 'assets/uniform/worker2-watch-problem.png', width: 60, height: 62 },
  worker2WatchCorrected: { path: 'assets/uniform/worker2-watch-corrected.png', width: 60, height: 62 },
  worker2StainProblem: { path: 'assets/uniform/worker2-stain-problem.png', width: 60, height: 114 },
  worker2StainCorrected: { path: 'assets/uniform/worker2-stain-corrected.png', width: 60, height: 114 },
  worker2CapProblem: { path: 'assets/uniform/worker2-cap-problem.png', width: 160, height: 152 },
  worker2CapCorrected: { path: 'assets/uniform/worker2-cap-corrected.png', width: 160, height: 152 },
  worker2ShirtProblem: { path: 'assets/uniform/worker2-shirt-problem.png', width: 336, height: 410 },
  worker2ShirtCorrected: { path: 'assets/uniform/worker2-shirt-corrected.png', width: 336, height: 410 },
  worker3: { path: 'assets/uniform/worker3.png', width: 420, height: 1000 },
  worker3Hands: { path: 'assets/uniform/worker3-hands.png', width: 1200, height: 600 },
  worker3Earrings1Problem: { path: 'assets/uniform/worker3-earrings-1-problem.png', width: 62, height: 62 },
  worker3Earrings1Corrected: { path: 'assets/uniform/worker3-earrings-1-corrected.png', width: 62, height: 62 },
  worker3Earrings2Problem: { path: 'assets/uniform/worker3-earrings-2-problem.png', width: 62, height: 62 },
  worker3Earrings2Corrected: { path: 'assets/uniform/worker3-earrings-2-corrected.png', width: 62, height: 62 },
  worker3BraceletProblem: { path: 'assets/uniform/worker3-bracelet-problem.png', width: 62, height: 74 },
  worker3BraceletCorrected: { path: 'assets/uniform/worker3-bracelet-corrected.png', width: 62, height: 74 },
  worker3CapProblem: { path: 'assets/uniform/worker3-cap-problem.png', width: 174, height: 160 },
  worker3CapCorrected: { path: 'assets/uniform/worker3-cap-corrected.png', width: 174, height: 160 },
  worker3NailsProblem: { path: 'assets/uniform/worker3-nails-problem.png', width: 380, height: 170 },
  worker3NailsCorrected: { path: 'assets/uniform/worker3-nails-corrected.png', width: 380, height: 170 },
  worker4: { path: 'assets/uniform/worker4.png', width: 420, height: 1000 },
  worker4Hands: { path: 'assets/uniform/worker4-hands.png', width: 1200, height: 600 },
  worker4Armpits1Problem: { path: 'assets/uniform/worker4-armpits-1-problem.png', width: 60, height: 98 },
  worker4Armpits1Corrected: { path: 'assets/uniform/worker4-armpits-1-corrected.png', width: 60, height: 98 },
  worker4Armpits2Problem: { path: 'assets/uniform/worker4-armpits-2-problem.png', width: 62, height: 96 },
  worker4Armpits2Corrected: { path: 'assets/uniform/worker4-armpits-2-corrected.png', width: 62, height: 96 },
  worker4Hair1Problem: { path: 'assets/uniform/worker4-hair-1-problem.png', width: 74, height: 186 },
  worker4Hair1Corrected: { path: 'assets/uniform/worker4-hair-1-corrected.png', width: 74, height: 186 },
  worker4Hair2Problem: { path: 'assets/uniform/worker4-hair-2-problem.png', width: 82, height: 180 },
  worker4Hair2Corrected: { path: 'assets/uniform/worker4-hair-2-corrected.png', width: 82, height: 180 },
  worker4ShoesProblem: { path: 'assets/uniform/worker4-shoes-problem.png', width: 212, height: 96 },
  worker4ShoesCorrected: { path: 'assets/uniform/worker4-shoes-corrected.png', width: 212, height: 96 },
  worker4NailsProblem: { path: 'assets/uniform/worker4-nails-problem.png', width: 380, height: 170 },
  worker4NailsCorrected: { path: 'assets/uniform/worker4-nails-corrected.png', width: 380, height: 170 },
} as const satisfies Record<string, AssetSpec>

export type AssetId = keyof typeof assets
