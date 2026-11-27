// Unit tests for the memory game

// Test 1 is to Check wheather two identical cards match
test("Two identical cards should match", () =>{

    // Create two cards with the same type and colour
    const card1 = { type: "circle", colour: "red"};
    const card2 = { type: "circle", colour: "red"};

    // Compare the type and colour of both cards
    const isMatch = card1.type === card2.type && card1.colour === card2.colour;

    // Check that the matching condition return true
    expect(isMatch).toBe(true);
});

// Test 2 is to check wheather cards with different colour do not match
test("Different coloured cards should not match",() =>{

    // Create two cards with the same type but different colours
    const card1 = { type: "circle", colour: "red"};
    const card2 = { type: "circle", colour: "blue"};

    // Compare the type and colour of both cards
    const isMatch = card1.type === card2.type && card1.colour === card2.colour;

    // Check that the matching condition returns false
    expect(isMatch).toBe(false);
});

// Test 3 is to check that the correct number of pairs is calculated
test("A 3x4 board should contain 6 pairs", () => {

    // Define the number of rows and coloums
    const rows = 3;
    const coloums = 4;

    // Calculate the total number of cards
    const totalCards = rows * coloums;

    // Calculate the number of pairs
    const pairs = totalCards / 2;

    // Check that the board contains 6 pairs
    expect(pairs).toBe(6);
});