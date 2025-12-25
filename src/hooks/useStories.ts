import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { ClientStory } from "@/types/story";

export const useStories = (publishedOnly = true) => {
  const [stories, setStories] = useState<ClientStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storiesRef = collection(db, "stories");
    
    let q = query(storiesRef, orderBy("createdAt", "desc"));
    
    if (publishedOnly) {
      q = query(storiesRef, where("published", "==", true), orderBy("createdAt", "desc"));
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const storiesData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate() || new Date(),
          updatedAt: doc.data().updatedAt?.toDate() || new Date(),
        })) as ClientStory[];
        
        setStories(storiesData);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching stories:", err);
        setError("Failed to load stories");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [publishedOnly]);

  return { stories, loading, error };
};
