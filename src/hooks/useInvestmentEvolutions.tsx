import { collection, doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { InvestmentEvolution } from "../types/InvestmentTypes";
import { firestoreDb } from "../firebaseConfig";

const COLLECTION_NAME = "investmentEvolutions";
const USER_ID = "user1";

const useInvestmentEvolution = () => {
  const [data, setData] = useState<InvestmentEvolution>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const investmentEvolutionsRef = collection(firestoreDb, COLLECTION_NAME);
    const userDocRef = doc(investmentEvolutionsRef, USER_ID);

    const unsubscribe = onSnapshot(
      userDocRef,
      (snapshot) => {
        setLoading(false);

        if (!snapshot.exists()) {
          return;
        }

        const data = snapshot.data();
        setData((data?.array as InvestmentEvolution) || []);
      },
      (error) => {
        console.error("Error al escuchar Firestore", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { data, loading };
};

export default useInvestmentEvolution;
