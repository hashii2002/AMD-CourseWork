import {
  DocumentData, QueryDocumentSnapshot, Timestamp, collection, doc, getDocs,
  limit, orderBy, query, serverTimestamp, setDoc, where,
} from 'firebase/firestore';
import { db } from './firebase';
import { Difficulty } from '../types/memoryMatch';
import { GameId, NewScore, ScoreRecord } from '../types/score';

const scoresCollection = collection(db, 'scores');

const LEADERBOARD_FETCH_LIMIT = 50;

function toScoreRecord(item: QueryDocumentSnapshot<DocumentData>): ScoreRecord {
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
  };
}

export function createScoreId(): string {
  return doc(scoresCollection).id;
}

export async function writeScore(id: string, data: NewScore): Promise<void> {
  await setDoc(doc(scoresCollection, id), { ...data, createdAt: serverTimestamp() });
}

export async function fetchUserScores(uid: string): Promise<ScoreRecord[]> {
  const snapshot = await getDocs(query(scoresCollection, where('uid', '==', uid), limit(500)));

  return snapshot.docs
    .map(toScoreRecord)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function fetchLeaderboard(
  game: GameId,
  difficulty: Difficulty
): Promise<ScoreRecord[]> {
  const snapshot = await getDocs(
    query(
      scoresCollection,
      where('game', '==', game),
      where('difficulty', '==', difficulty),
      orderBy('score', 'desc'),
      limit(LEADERBOARD_FETCH_LIMIT)
    )
  );

  return snapshot.docs.map(toScoreRecord);
}