var numbers = [10, 20, 30, 40, 50];
for (var i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}


var colors = ["red", "blue", "green", "yellow"];
for (var i = colors.length - 1; i >= 0; i--) {
    console.log(colors[i]);
}


var marks = [50, 60, 70, 80];
var sum = 0;
for (var i = 0; i < marks.length; i++) {
    sum += marks[i];
}
console.log("Sum:", sum);


var fruits = ["apple", "banana", "mango", "orange"];
var count = 0;
for (var i = 0; i < fruits.length; i++) {
    count++;
}
console.log("Total elements:", count);


var nums = [45, 22, 89, 14, 77];
var largest = nums[0];
for (var i = 1; i < nums.length; i++) {
    if (nums[i] > largest) {
        largest = nums[i];
    }
}
console.log("Largest number:", largest);


var values = [9, 3, 15, 1, 6];
var smallest = values[0];
for (var i = 1; i < values.length; i++) {
    if (values[i] < smallest) {
        smallest = values[i];
    }
}
console.log("Smallest number:", smallest);


var numbers = [1, 2, 3, 4, 5, 6, 7, 8];
var evenCount = 0;
for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        evenCount++;
    }
}
console.log("Even numbers count:", evenCount);


var nums = [11, 22, 33, 44, 55];
for (var i = 0; i < nums.length; i++) {
    if (nums[i] % 2 !== 0) {
        console.log(nums[i]);
    }
}


var numbers = [2, 4, 6, 8];
var multiplied = [];
for (var i = 0; i < numbers.length; i++) {
    multiplied[i] = numbers[i] * 2;
}
console.log("Multiplied array:", multiplied);

var arr = [10, 20, 30, 40, 50];
var found = false;
for (var i = 0; i < arr.length; i++) {
    if (arr[i] === 30) {
        found = true;
        break;
    }
}
console.log("Is 30 present?", found);

var marks = [45, 67, 32, 90, 50, 41];
var pass = 0;
var fail = 0;
for (var i = 0; i < marks.length; i++) {
    if (marks[i] >= 50) {
        pass++;
    } else {
        fail++;
    }
}
console.log("Pass:", pass, "Fail:", fail);

var fruits = ["apple", "banana", "cherry"];
for (var i = 0; i < fruits.length; i++) {
    console.log("Index:", i, "Value:", fruits[i]);
}

var scores = [80, 70, 90, 100];
var total = 0;
for (var i = 0; i < scores.length; i++) {
    total += scores[i];
}
var average = total / scores.length;
console.log("Average:", average);


var nums = [-5, 10, -3, 7, -1, 8];
for (var i = 0; i < nums.length; i++) {
    if (nums[i] > 0) {
        console.log(nums[i]);
    }
}


var original = [1, 2, 3, 4];
var copy = [];
for (var i = 0; i < original.length; i++) {
    copy[i] = original[i];
}

