const quizTitle = "Campus Carnival Quiz";

console.log(quizTitle);


// Test Scores
const scores = [-1, 0, 49, 50, 74, 75, 100, 101];

function checkResult(score) {

    if (score < 0 || score > 100) {
        return "Invalid score";
    }

    else if (score >= 0 && score <= 49) {
        return "Try again";
    }

    else if (score >= 50 && score <= 74) {
        return "Pass";
    }

    else if (score >= 75 && score <= 100) {
        return "Distinction";
    }

    else {
        return "Invalid score";
    }
}

for (const score of scores) {

    const result = checkResult(score);

    console.log(score + " → " + result);

}
