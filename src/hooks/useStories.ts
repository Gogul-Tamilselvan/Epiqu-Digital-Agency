import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { ClientStory } from "@/types/story";

export const useStories = (publishedOnly = true) => {
  const [stories, setStories] = useState<ClientStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storiesRef = collection(db, "stories");
    
    // Fetch all stories and filter client-side to avoid needing a composite index
    const q = query(storiesRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        console.log("Firestore snapshot received:", snapshot.docs.length, "documents");
        
        let storiesData = snapshot.docs.map((doc) => {
          const data = doc.data();
          console.log("Story document:", doc.id, data);
          return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate() || new Date(),
            updatedAt: data.updatedAt?.toDate() || new Date(),
          };
        }) as ClientStory[];
        
        // Filter client-side if publishedOnly is true
        if (publishedOnly) {
          storiesData = storiesData.filter(story => story.published === true);
          console.log("After filtering for published:", storiesData.length, "stories");
        }
        
        setStories(storiesData);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching stories:", err);
        setError("Failed to load stories: " + err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [publishedOnly]);

  return { stories, loading, error };
};
