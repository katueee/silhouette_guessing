import { useGame } from "./hooks/useGame";
import { TitleScreen } from "./components/TitleScreen";
import { GameScreen } from "./components/GameScreen";
import { initAudio } from "./utils/sound";

function App() {
  const game = useGame();

  const handleStart = () => {
    initAudio();
    game.startGame();
  };

  if (game.screen === "title") {
    return (
      <TitleScreen
        difficulty={game.difficulty}
        soundEnabled={game.soundEnabled}
        onStart={handleStart}
        onDifficultyChange={game.setDifficulty}
        onToggleSound={game.toggleSound}
      />
    );
  }

  if (game.screen === "game" && game.question) {
    return (
      <GameScreen
        question={game.question}
        feedback={game.feedback}
        score={game.score}
        questionCount={game.questionCount}
        soundEnabled={game.soundEnabled}
        onAnswer={game.answerQuestion}
        onNext={game.nextQuestion}
        onClearFeedback={game.clearFeedback}
        onGoToTitle={game.goToTitle}
      />
    );
  }

  return null;
}

export default App;
