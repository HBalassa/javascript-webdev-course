// Remember, we're gonna use strict mode in all scripts now!
'use strict';

/*
////////////////////////
// Using google. stackowerflow, mdn
// PROBLEM 1:
// We work for a company building a smart home thermometer. Our most recent task is this: "Given an array of temperatures of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error."

const temperatures = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];

// temperature amplitude: difference between the max and min value

function calcTempAmplitude(temps) {
  let maxT = -999;
  let minT = 999;

  for (let i = 0; i < temps.length; i++) {
    if (typeof temps[i] !== 'number') continue;

    maxT = Math.max(maxT, temps[i]);
    minT = Math.min(minT, temps[i]);
  }

  return Math.abs(maxT - minT);
}

console.log(calcTempAmplitude(temperatures));

// PROBLEM 2:
// Function should now receive 2 arrays of temps

function calcTempAmplitude2(temps1, temps2) {
  const mergedTemps = temps1.concat(temps2);
  let maxT = mergedTemps[0];
  let minT = mergedTemps[0];

  for (let i = 0; i < mergedTemps.length; i++) {
    if (typeof mergedTemps[i] !== 'number') continue;

    maxT = mergedTemps[i] > maxT ? mergedTemps[i] : maxT;
    minT = mergedTemps[i] < minT ? mergedTemps[i] : minT;
  }

  return maxT - minT;
}

console.log(calcTempAmplitude2(temperatures, [1, 2, -10]));


////////////////////////
// Debugging with Console and Breakpoints
const measureKelvin = function () {
  const measurement = {
    type: 'temp',
    unit: 'celsius',
    //value: Number(prompt('Degrees celsius')),
    value: 10,
  };

  console.table(measurement);

  console.log(measurement.value);
  const kelvin = measurement.value + 273;
  return kelvin;
};

console.log(measureKelvin());

// using the debugger
function calcTempAmplitudeBug(temps1, temps2) {
  const mergedTemps = temps1.concat(temps2);
  let maxT = 0;
  let minT = 0;

  for (let i = 0; i < mergedTemps.length; i++) {
    if (typeof mergedTemps[i] !== 'number') continue;

    maxT = mergedTemps[i] > maxT ? mergedTemps[i] : maxT;
    minT = mergedTemps[i] < minT ? mergedTemps[i] : minT;
  }

  return maxT - minT;
}

const amplitudeBug = calcTempAmplitudeBug([3, 5, 1], [9, 4, 5]);
console.log(amplitudeBug);


////////////////////////
// Challenge #1
// Given an array of forecasted maximum temperatures, the thermometer displays a string with these temperatures.
// Example: [17, 21, 23] will print "... 17ºC in 1 days ... 21ºC in 2 days ... 23ºC in 3 days ..."
// Create a function 'printForecast' which takes in an array 'arr' and logs a string like the above to the console.
// Use the problem-solving framework: Understand the problem and break it up into sub-problems!
// TEST DATA 1: [17, 21, 23]
// TEST DATA 2: [12, 5, -5, 0, 4]

const data1 = [17, 21, 23];
const data2 = [12, 5, -5, 0, 4];

function printForecast(arr) {
  let outputString = '';
  for (let i = 0; i < arr.length; i++) {
    outputString += `... ${arr[i]}°C in ${i + 1} days `;
  }
  outputString += '...';

  console.log(outputString);
}

printForecast(data1);
printForecast(data2);


////////////////////////
// Challenge #2
// Let's say you're building a time tracking application for freelancers. At some point in building this app, you need a function that receives daily work hours for a certain week, and returns:
// 1. Total hours worked
// 2. Average daily hours
// 3. The day with the most hours worked
// 4. Number of days worked
// 5. Whether the week was full-time (worked 35 hours or more)

// TEST DATA: [7.5, 8, 6.5, 0, 8.5, 4, 0]

const data = [7.5, 8, 6.5, 0, 8.5, 4, 0];

function analyzeWorkWeek(arr) {
  if (arr.length !== 7) {
    console.error('The input array does not contain 7 numbers!');
    return {
      totalHoursWorked: NaN,
      averageDailyHours: NaN,
      dayWithMostHoursWorked: undefined,
      daysWorked: NaN,
      wasfullTime: undefined,
    };
  }

  let total = 0;
  let dayNumber = 0;
  let maxHours = -1;
  let workedDays = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];

    if (arr[i] > maxHours) {
      maxHours = arr[i];
      dayNumber = i;
    }

    if (arr[i] !== 0) workedDays++;
  }

  const listOfDays = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ];

  const dayName = listOfDays[dayNumber];

  const wasfullTime = total >= 35;

  const avg = Math.round((total / arr.length) * 10) / 10;

  return {
    totalHoursWorked: total,
    averageDailyHours: avg,
    dayWithMostHoursWorked: dayName,
    daysWorked: workedDays,
    wasfullTime: wasfullTime,
  };
}

console.table(analyzeWorkWeek(data));
*/
