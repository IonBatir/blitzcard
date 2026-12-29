# BlitzCard

[![CI](https://github.com/IonBatir/blitzcard/actions/workflows/ci.yml/badge.svg)](https://github.com/IonBatir/blitzcard/actions/workflows/ci.yml)

A flashcard game for learning German words. You see a picture and a sentence with a gap, and type the missing word.

**[Open the live app](https://blitzcard-383f6.web.app)**: create an account with an email address or Google.

![A card with a picture, a hint and a field for the answer](docs/screenshots/play.png)

| Answer | Library | Phone |
|---|---|---|
| ![The back of the card after a wrong answer](docs/screenshots/answer.png) | ![All cards with their gender and difficulty](docs/screenshots/library.png) | ![A card on a phone](docs/screenshots/mobile.png) |

## What it does

- Cards with a German word, its gender, a translation, an example sentence and a picture or GIF
- Three hints: the gender, the number of letters and the first letter
- Words you get wrong come back more often, and words you know come back less
- A library to search and delete cards

## How it works

Next.js builds the app as static files for Firebase Hosting. There is no server of my own: the browser talks to Firebase Authentication, Cloud Firestore and Cloud Storage, and security rules keep each user's cards and pictures private.

**Choosing the next card.** Every card has a priority from 0 to 10 and starts at 10. A right answer takes away 3 and a wrong one adds 2. The next card is picked at random from the five with the highest priority, never the same card twice in a row. When priorities are equal, the card you have not seen for longest comes first.

**Checking an answer.** Capital letters and articles do not matter. `ae` and `ss` count as `ä` and `ß`, so an English keyboard is enough. Words with five letters or more may have one typo, measured with the Levenshtein distance.

**Hiding the answer.** The word is replaced in the example sentence. JavaScript's `\b` word boundary only knows English letters, so words such as "Fuß" and "Äpfel" need a pattern that understands Unicode.

| Folder | Contents |
|---|---|
| `src/app` | Pages: play, create and library |
| `src/components` | Interface parts, grouped by page |
| `src/hooks` | State for sign-in, a game, a new card and the library |
| `src/lib` | Card choice, answer checking, hints and Firebase access |
| `firestore.rules`, `storage.rules` | Who can read and write what |
| `tests` | Unit, security rule and browser tests |

**Built with:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Firebase.

## Run it locally

You need Node.js 22 and a Firebase project with Authentication (email and Google), Firestore and Storage.

```bash
npm install
cp .env.example .env.local   # then fill in your Firebase web app settings
npm run dev
```

To work without a Firebase project, start the emulators (they need Java 25) and set these values in `.env.local`:

```bash
NEXT_PUBLIC_USE_EMULATORS=true
NEXT_PUBLIC_FIREBASE_API_KEY=demo
NEXT_PUBLIC_FIREBASE_PROJECT_ID=demo-blitzcard
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=demo-blitzcard.appspot.com
```

```bash
npx firebase-tools emulators:start --project demo-blitzcard --only auth,firestore,storage
```

## Tests

| Command | What it checks |
|---|---|
| `npm test` | Card choice, scoring, answer checking, hints and the game screen |
| `npm run test:rules` | Firestore and Storage security rules |
| `npm run test:e2e` | The built app in a browser, from sign-up to playing and deleting a card |
| `npm run screenshots` | Recreates the images above |

The last three need Java 25. GitHub Actions runs all of them, with linting and type checks, on every pull request.

## Known limits

- Cards cannot be edited yet.
- You can flip a card before you answer, and a right answer afterwards still counts.
- Other forms of the word stay visible in the sentence, such as "Hunde" for "Hund".
- Deleting a card does not delete its uploaded picture.
- There is no way to reset a forgotten password yet.
