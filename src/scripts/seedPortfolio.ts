import { doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import portfolioData from "../dummy/user.json";

export async function seedPortfolio() {
  const ref = doc(db, "portfolio", "main");
  await setDoc(ref, portfolioData, { merge: true });
  console.log("Portfolio seeded to portfolio/main");
}
