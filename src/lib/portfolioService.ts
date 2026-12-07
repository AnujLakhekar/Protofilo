import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import type { PortfolioData } from "../types/portfolio";
import type { ServiceItem } from "../scripts/seedServices";

const portfolioDocRef = doc(db, "portfolio", "main");

// One-time fetch (1 read)
export async function getPortfolio(): Promise<PortfolioData | null> {
  const snapshot = await getDoc(portfolioDocRef);
  if (!snapshot.exists()) return null;
  return snapshot.data() as PortfolioData;
}

// Real-time listener (updates UI live when you edit Firestore)
export function subscribeToPortfolio(
  callback: (data: PortfolioData | null) => void
) {
  return onSnapshot(portfolioDocRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback(null);
      return;
    }
    callback(snapshot.data() as PortfolioData);
  });
}

export async function updatePortfolio(data: PortfolioData) {
  await setDoc(doc(db, "portfolio", "main"), data, { merge: true });
}

export async function updateServices(items: ServiceItem[]) {
  await setDoc(doc(db, "services", "main"), { items }, { merge: true });
}