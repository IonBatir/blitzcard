import { readFileSync } from "node:fs";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { deleteObject, getBytes, ref, uploadBytes } from "firebase/storage";
import { afterAll, beforeAll, beforeEach, describe, it } from "vitest";

let env: RulesTestEnvironment;

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-blitzcard",
    firestore: {
      host: "127.0.0.1",
      port: 8080,
      rules: readFileSync("firestore.rules", "utf8"),
    },
    storage: {
      host: "127.0.0.1",
      port: 9199,
      rules: readFileSync("storage.rules", "utf8"),
    },
  });
});

afterAll(() => env.cleanup());

const card = { word: "Hund", priorityScore: 10 };

describe("Firestore rules", () => {
  beforeEach(() => env.clearFirestore());

  it("lets users manage their own profile and cards", async () => {
    const db = env.authenticatedContext("ana").firestore();
    await assertSucceeds(setDoc(doc(db, "users/ana"), { email: "a@b.ch" }));
    await assertSucceeds(setDoc(doc(db, "users/ana/cards/1"), card));
    await assertSucceeds(getDocs(collection(db, "users/ana/cards")));
    await assertSucceeds(deleteDoc(doc(db, "users/ana/cards/1")));
  });

  it("keeps everyone else out", async () => {
    for (const context of [
      env.authenticatedContext("ben"),
      env.unauthenticatedContext(),
    ]) {
      const db = context.firestore();
      await assertFails(getDoc(doc(db, "users/ana")));
      await assertFails(getDocs(collection(db, "users/ana/cards")));
      await assertFails(setDoc(doc(db, "users/ana/cards/1"), card));
    }
  });

  it("denies every other path", async () => {
    const db = env.authenticatedContext("ana").firestore();
    await assertFails(getDoc(doc(db, "settings/app")));
  });
});

describe("Storage rules", () => {
  const image = { contentType: "image/png" };
  const path = "users/ana/images/dog.png";
  const small = new Uint8Array(10);

  it("lets users manage their own images", async () => {
    const file = ref(env.authenticatedContext("ana").storage(), path);
    await assertSucceeds(uploadBytes(file, small, image));
    await assertSucceeds(getBytes(file));
    await assertSucceeds(deleteObject(file));
  });

  it("keeps everyone else out", async () => {
    await uploadBytes(
      ref(env.authenticatedContext("ana").storage(), path),
      small,
      image,
    );
    for (const context of [
      env.authenticatedContext("ben"),
      env.unauthenticatedContext(),
    ]) {
      const file = ref(context.storage(), path);
      await assertFails(getBytes(file));
      await assertFails(uploadBytes(file, small, image));
    }
  });

  it("refuses files that are too large or not images", async () => {
    const file = ref(env.authenticatedContext("ana").storage(), path);
    await assertFails(uploadBytes(file, small, { contentType: "text/html" }));
    await assertFails(
      uploadBytes(file, new Uint8Array(5 * 1024 * 1024), image),
    );
  });
});
