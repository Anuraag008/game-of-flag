import nations from "./nations";
import "flag-icons/css/flag-icons.min.css";
import "./App.css";
import { useEffect, useState } from "react";
function App() {
  const [country, setCountry] = useState([]);
  const [flagCountry, setFlagCountry] = useState("");
  const [score, setScore] = useState({ total: 0, correct: 0, incorrect: 0 });
  const [showAnswer, setShowAnswer] = useState(false);
  const [selected, setSelected] = useState({});

  const generateRandomCountry = () => {
    let ct = [];
    for (let i = 0; i < 4; i++) {
      const randomIndex = Math.floor(Math.random() * nations.length);
      ct.push(nations[randomIndex]);
    }
    setCountry(ct);
    const index = Math.floor(Math.random() * ct.length);
    setFlagCountry(ct[index]);
    console.log(ct, ct[index]);
  };

  const checkAnswer = (country) => {
    setSelected(country);
    if (country.name === flagCountry.name) {
      setScore({
        ...score,
        correct: score.correct + 1,
        total: score.total + 1,
      });
    } else {
      setScore({
        ...score,
        incorrect: score.incorrect + 1,
        total: score.total + 1,
      });
    }
    setShowAnswer(true);
    setTimeout(() => {
      setShowAnswer(false);
      nextQuestion();
    }, 2000);
  };
  const nextQuestion = () => {
    generateRandomCountry();
  };

  useEffect(() => {
    generateRandomCountry();
  }, []);

  return (
    <div className="App">
      <div>
        <h2>
          Total:{score.total} / correct:{score.correct} / incorrect:
          {score.incorrect}{" "}
        </h2>
      </div>
      {flagCountry.name ? (
        <span
          className={`fi fi-${flagCountry["alpha-2"].toLowerCase()}`}
        ></span>
      ) : null}

      <div>
        {country.map((c) => (
          <button onClick={(e) => checkAnswer(c)}>{c.name}</button>
        ))}
      </div>
      <div>
        {showAnswer ? (
          <h2
            className={
              flagCountry.name === selected.name ? "correct" : "incorrect"
            }
          >
            Correct : {flagCountry.name}
          </h2>
        ) : null}
      </div>
    </div>
  );
}

export default App;
