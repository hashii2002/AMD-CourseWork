import {
  Timestamp, collection, doc, getDocs, limit, query, serverTimestamp, setDoc, where,
} from 'firebase/firestore';
import { db } from './firebase';
import { NewScore, ScoreRecord } from '../types/score';

const scoresCollection = collection(db, 'scores');

export function createScoreId(): string {
  return doc(scoresCollection).id;
}

export async function writeScore(id: string, data: NewScore): Promise<void> {
  await setDoc(doc(scoresCollection, id), { ...data, createdAt: serverTimestamp() });
}

export async function fetchUserScores(uid: string): Promise<ScoreRecord[]> {
  const snapshot = await getDocs(query(scoresCollection, where('uid', '==', uid), limit(500)));

  return snapshot.docs
    .map((item) => {
      const data = item.data();
      return {
        id: item.id,
        uid: data.uid,
        playerName: data.playerName,
        game: data.game,
        difficulty: data.difficulty,
        score: data.score,
        moves: data.moves,
        seconds: data.seconds,
        createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate() : new Date(),
      } as ScoreRecord;
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}