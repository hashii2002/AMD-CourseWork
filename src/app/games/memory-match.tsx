import { useEffect, useMemo, useRef} from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemoryGame, useMemoryGameActions } from '../../context/MemoryGameContext';
import { useScores } from '../../context/ScoresContext';
import { DIFFICULTY_CONFIG, getNextStep, getStageConfig  } from '../../utils/memoryMatch';
import { GameTheme } from '../../constants/gameTheme';
import MemoryCard from '../../components/memory/MemoryCard';
import GameHeader from '../../components/memory/GameHeader';
import DifficultySelect from '../../components/memory/DifficultySelect';
import PreviewBanner from '../../components/memory/PreviewBanner';
import ResultModal, { Outcome } from '../../components/memory/ResultModal';
import { useGameFeedback } from '../../hooks/useGameFeedback';

const { colors } = GameTheme;

const SCREEN_PADDING = 20;
const CARD_MARGIN = 5;
const MAX_CARD_SIZE = 110;

export default function MemoryMatchScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const game = useMemoryGame();
  const { startGame, flipCard, resetGame } = useMemoryGameActions();
  const { saveScore, retrySave, resetSaveState, saveState, saveError } = useScores();
  const feedback = useGameFeedback();

  useEffect(() => {
    return () => resetGame();
  }, [resetGame]);

  useEffect(() => {
    if (game.status === 'finished') {
      saveScore({
        game: 'memory-match',
        difficulty: game.difficulty,
        score: game.score,
        moves: game.moves,
        seconds: game.seconds,
      });
    } else {
      resetSaveState();
    }
   
  }, [game.status]);

  const config = DIFFICULTY_CONFIG[game.difficulty];
  const stageConfig = getStageConfig(game.difficulty, game.stage);
  const stageCount = config.stages.length;
  const levelLabel = stageCount > 1 ? `${config.label} · Stage ${game.stage}/${stageCount}` : config.label;

  const nextStep = getNextStep(game.difficulty, game.stage);
  const isNextStage = nextStep !== null && nextStep.difficulty === game.difficulty;
  const winTitle = nextStep === null ? 'You Mastered It!' : isNextStage ? 'Stage Complete!' : 'Level Complete!';
  const nextLabel = isNextStage ? 'NEXT STAGE' : 'NEXT LEVEL';

  const cardSize = Math.min(MAX_CARD_SIZE, Math.floor((width - SCREEN_PADDING * 2) / config.columns) - CARD_MARGIN * 2);
  const gridWidth = config.columns * (cardSize + CARD_MARGIN * 2);
  const pairsFound = useMemo(() => game.cards.filter((card) => card.isMatched).length / 2,[game.cards]);

  // Haptic feedback
  const previousFlipped = useRef(0);
  const previousPairs = useRef(0);
  const previousMistakes = useRef(0);

  useEffect(() => {
    if (game.flippedIds.length > previousFlipped.current) feedback.flip();
    previousFlipped.current = game.flippedIds.length;
  }, [game.flippedIds.length, feedback]);

  useEffect(() => {
    if (pairsFound > previousPairs.current && game.status === 'playing') feedback.match();
    previousPairs.current = pairsFound;
  }, [pairsFound, game.status, feedback]);

  useEffect(() => {
    if (game.mistakes > previousMistakes.current && game.status === 'playing') feedback.mismatch();
    previousMistakes.current = game.mistakes;
  }, [game.mistakes, game.status, feedback]);

  useEffect(() => {
    if (game.status === 'finished') feedback.win();
    else if (game.status === 'failed') feedback.lose();
  }, [game.status, feedback]);

  const isOver = game.status === 'finished' || game.status === 'failed';
  const outcome: Outcome = game.status === 'finished' ? 'won' : game.failReason ?? 'time';

  const handleHome = () => {
    resetGame();
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <LinearGradient colors={[colors.bgDark, colors.bgMid, colors.bgDark]} style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {game.status === 'idle' ? (
          <DifficultySelect onSelect={startGame} />
        ) : (
          <>
            <GameHeader
              moves={game.moves}
              seconds={game.seconds}
              pairsFound={pairsFound}
              totalPairs={config.pairs}
              mistakes={game.mistakes}
              levelLabel={levelLabel}
              timeLimit={stageConfig.timeLimit}
              maxMistakes={stageConfig.maxMistakes}
            />

            {game.status === 'previewing' ? (
              <PreviewBanner seconds={config.previewSeconds} />
            ) : null}

            <View style={[styles.grid, { width: gridWidth }]}>
              {game.cards.map((card) => (
                <MemoryCard
                  key={card.id}
                  id={card.id}
                  symbol={card.symbol}
                  faceUp={card.isFlipped || card.isMatched}
                  matched={card.isMatched}
                  size={cardSize}
                  onPress={flipCard}
                />
              ))}
            </View>

            {game.status !== 'previewing' ? (
              <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton} onPress={() => startGame(game.difficulty, game.stage)}>
                  <Ionicons name="refresh" size={18} color={colors.text} />
                  <Text style={styles.actionText}>Restart</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={resetGame}>
                  <Ionicons name="list" size={18} color={colors.text} />
                  <Text style={styles.actionText}>Change level</Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </>
        )}
      </ScrollView>

      <ResultModal
        visible={isOver}
        outcome={outcome}
        score={game.score}
        moves={game.moves}
        seconds={game.seconds}
        pairsFound={pairsFound}
        totalPairs={config.pairs}
        saveState={saveState}
        saveError={saveError}
        onRetrySave={retrySave}
        onHome={handleHome}
        difficulty={game.difficulty}
        hasNext={nextStep !== null}
        winTitle={winTitle}
        nextLabel={nextLabel}
        onNext={() => nextStep && startGame(nextStep.difficulty, nextStep.stage)}
        onRetry={() => startGame(game.difficulty, game.stage)}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: SCREEN_PADDING },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'center',
    marginTop: 20,
  },
  actions: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 20 },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  actionText: { color: colors.text, fontWeight: '700', marginLeft: 6 },
});