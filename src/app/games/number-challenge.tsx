import { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useNumberGame, useNumberGameActions } from '../../context/NumberGameContext';
import { useScores } from '../../context/ScoresContext';
import { GameTheme } from '../../constants/gameTheme';
import { getNextDifficulty } from '../../utils/memoryMatch';
import { NUMBER_LEVELS } from '../../utils/numberChallenge';
import NumberLevelSelect from '../../components/number/NumberLevelSelect';
import NumberHeader from '../../components/number/NumberHeader';
import TimerBar from '../../components/number/TimerBar';
import SequenceView from '../../components/number/SequenceView';
import OptionButton, { OptionState } from '../../components/number/OptionButton';
import FeedbackBanner from '../../components/number/FeedbackBanner';
import NumberResultModal from '../../components/number/NumberResultModal';
import { useHaptics } from '../../hooks/useHaptics';

const { colors } = GameTheme;

export default function NumberChallengeScreen() {
  const router = useRouter();
  const game = useNumberGame();
  const { startGame, answer, resetGame } = useNumberGameActions();
  const { saveScore, retrySave, resetSaveState, saveState, saveError } = useScores();
  const haptics = useHaptics();
  
  useEffect(() => {
    return () => resetGame();
  }, [resetGame]);

  useEffect(() => {
    if (game.status === 'finished') {
      saveScore({
        game: 'number-challenge',
        difficulty: game.difficulty,
        score: game.score,
        moves: game.correctCount, 
        seconds: game.seconds,
      });
    } else {
      resetSaveState();
    }
  }, [game.status]);

  // haptic feedback
  useEffect(() => {
    if (game.result === 'correct') haptics.success();
    else if (game.result === 'wrong') haptics.error();
    else if (game.result === 'timeout') haptics.warning();
  }, [game.result, haptics]);

  useEffect(() => {
    if (game.status === 'finished') haptics.success();
    else if (game.status === 'failed') haptics.error();
  }, [game.status, haptics]);

  const config = NUMBER_LEVELS[game.difficulty];
  const question = game.questions[game.currentIndex];
  const nextDifficulty = getNextDifficulty(game.difficulty);
  const isOver = game.status === 'finished' || game.status === 'failed';
  const answered = game.result !== null;

  const getOptionState = (value: number): OptionState => {
    if (!answered || !question) return 'idle';
    if (value === question.answer) return 'correct';
    if (value === game.selectedOption) return 'wrong';
    return 'dimmed';
  };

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
        {game.status === 'idle' || !question ? (
          <NumberLevelSelect onSelect={startGame} />
        ) : (
          <>
            <NumberHeader
              levelLabel={config.label}
              current={game.currentIndex + 1}
              total={config.questions}
              lives={game.lives}
              maxLives={config.lives}
              score={game.score}
              streak={game.streak}
            />

            <View style={styles.timer}>
              <TimerBar timeLeft={game.timeLeft} total={config.secondsPerQuestion} />
            </View>

            <Text style={styles.prompt}>Find the missing number</Text>
            <SequenceView
              numbers={question.numbers}
              missingIndex={question.missingIndex}
              answer={question.answer}
              revealed={answered}
            />

            <FeedbackBanner result={game.result} points={game.lastPoints} rule={question.rule} />

            <View style={styles.options}>
              {question.options.map((value) => (
                <OptionButton
                  key={value}
                  value={value}
                  state={getOptionState(value)}
                  disabled={answered}
                  onPress={answer}
                />
              ))}
            </View>

            <TouchableOpacity style={styles.quit} onPress={resetGame}>
              <Text style={styles.quitText}>Quit level</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      <NumberResultModal
        visible={isOver}
        won={game.status === 'finished'}
        score={game.score}
        correct={game.correctCount}
        total={config.questions}
        bestStreak={game.bestStreak}
        seconds={game.seconds}
        hasNext={nextDifficulty !== null}
        saveState={saveState}
        saveError={saveError}
        onRetrySave={retrySave}
        onNext={() => nextDifficulty && startGame(nextDifficulty)}
        onRetry={() => startGame(game.difficulty)}
        onHome={handleHome}
        difficulty={game.difficulty}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  timer: { marginTop: 18 },
  prompt: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 14,
  },
  options: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  quit: { alignItems: 'center', marginTop: 8, padding: 8 },
  quitText: { color: colors.textMuted, fontSize: 14 },
});