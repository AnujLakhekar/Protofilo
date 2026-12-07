import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";


export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  images: string[];
}



export async function getServices(): Promise<ServiceItem[]> {
  const snapshot = await getDoc(doc(db, "services", "main"));
  if (!snapshot.exists()) return [];
  return (snapshot.data().items as ServiceItem[]) ?? [];
}
