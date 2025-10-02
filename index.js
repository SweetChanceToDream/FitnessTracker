// Setup & Variables
let name = "Zech";
let age = 17;
let membership = true;

let calorieGoal = 10000;
let exercisesDone = 0;
let caloriesBurned = 0;

let today = "Friday"; // Choose days Monday - Friday to get a daily suggestion

console.log(`
User Information:
Name: ${name}
Age: ${age}
Membership: ${membership}

Fitness Details:
Calorie Goal: ${calorieGoal}
Exercises Done: ${exercisesDone}
Calories Burned: ${caloriesBurned}
`);

// Exercise Object & Methods
const exercise = {
    pushups: 0.5,
    squats: 0.7,
    jogging: 0.12,
    situps: 0.4,
    starjumps: 0.6,
    calculateCalories: (exerciseName, amount) => {
        return exercise[exerciseName] * amount;
    }
};

// Functions & Parameters
const workoutLogger = (exerciseName, amount) => {
    if (exerciseName in exercise) {
        let burnedCalories = Math.round(exercise.calculateCalories(exerciseName, amount));

        caloriesBurned += burnedCalories;
        exercisesDone += 1;

        console.log(`Calories burned this session: ${burnedCalories}`);
        console.log(`Total exercises done: ${exercisesDone}`);
        console.log(`Total calories burned: ${caloriesBurned}`);
    } else {
        console.log("This exercise cannot be logged.");
    }
};

// Conditionals & Motivation Messages
if (caloriesBurned === 2000) {
    console.log('You are 1/5 away from your weekly goal!');
} else if (caloriesBurned === 4000) {
    console.log('You are 2/5 away from your weekly goal!');
} else if (caloriesBurned === 6000) {
    console.log('You are 3/5 away from your weekly goal!');
} else if (caloriesBurned === 8000) {
    console.log('You are 4/5 away from your weekly goal!');
} else if (caloriesBurned === 10000) {
    console.log('Congratulations! You reached your weekly goal!');
}

if (caloriesBurned === calorieGoal) {
    caloriesBurned = 0;
    console.log('You have reached your weekly goal so calories burned has been reset.');
}

// Daily suggestions
if (today === 'Monday') {
    console.log('Your chest should always touch the ground when doing pushups.');
} else {
    switch (today) {
        case "Tuesday":
            console.log('Always squat as far down as you can go.');
            break;
        case "Wednesday":
            console.log('Jog making sure to breathe in and out slowly.');
            break;
        case "Thursday":
            console.log('Consistency is key.');
            break;
        case "Friday":
            console.log('The real training starts when you get tired.');
            break;
        default:
            console.log('Rest or do any exercise you like!');
    }
}

// Logging workouts
workoutLogger("pushups", 100);
workoutLogger("squats", 75);
workoutLogger("jogging", 94);
workoutLogger("situps", 85);
workoutLogger("starjumps", 150);
