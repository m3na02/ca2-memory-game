import {ShapeCard} from './shapecard.js';
import {db} from "./firebase.js";
import { collection, addDoc, getDocs } from 'firebase/firestore';


console.log("Firestore connection:", db);

class MemoryGame extends HTMLElement {

    connectedCallback(){
        console.log("Memory game loaded!!");

        const size = this.getAttribute('size');

        const [rows, columns] = size.split('x').map(Number);

        console.log("Rows:", rows);
        console.log("Columns:", columns);

        const totalCards = rows * columns;
        const pairs = totalCards / 2;

        this.innerHTML = ShapeCard.getUniqueRandomCardsAsHTML(pairs, true)

        this.style.display = 'grid';
        this.style.gridTemplateColumns = `repeat(${columns}, 100px)`;
        this.style.gap = '10px';

        const cards = this.querySelectorAll('shape-card');

        let firstCard = null;
        let secondCard = null;
        let matchedPairs = 0;
        let clickCount = 0;
       

        cards.forEach(card => {
            card.addEventListener('click', async () => {

                // Don't flip a card that is already face up
                if (card.isFaceUp()){
                    return;
                }

                // Don't allow a third card to be selected
                if(secondCard !== null){
                    return;
                }
                 // Count each valid card click
                clickCount++;
                console.log("Clicks:", clickCount);
                // Flip the selected card
                card.flip();

                if (firstCard === null){
                    // This is the first card
                    firstCard = card;
                }else {

                    // This is the second card
                    secondCard = card;

                    if(
                        firstCard.getAttribute('type') === secondCard.getAttribute('type') &&
                        firstCard.getAttribute('colour') === secondCard.getAttribute('colour')
                    ){
                        console.log("Match!!");

                        // Increase the number of matched pairs
                        matchedPairs++

                        console.log("Matched pairs:", matchedPairs);

                        // Reset the selected cards
                        firstCard = null;
                        secondCard = null;
                        

                        // Check if all pairs have been matched
                        if(matchedPairs === pairs){
                            alert("Nice!! You have matched all the cards!");

                            try {
                                await addDoc(collection(db, 'gameResults'),{
                                    clicks: clickCount,
                                    finishedAt: new Date()
                                });

                                console.log("Game result is saved!!");
                            } catch (error) {
                                console.error("Error saving game results:", error);
                            }
                        }

                    } else {
                        console.log("Not a match!!");

                        // Remember the two cards
                        const card1 = firstCard;
                        const card2 = secondCard;

                        // Wait one second before flipping them back
                        setTimeout(() => {
                            card1.flip();
                            card2.flip();

                            //Reset the selected cards
                            firstCard = null;
                            secondCard = null;
                        }, 1000);
                    }
                }
            });
        });
    }
}
async function showAverageClicks() {
    
    // Find where we want to display the average
    const averageResults = document.getElementById('averageResults');

    try {

        // Get all the saved game results from Firestore
        const snapshot = await getDocs(collection(db, 'gameResults'));

        // Variables to store the total clicks and games
        let totalClick = 0;
        let totalGames = 0;

        // Loop through each saved game
        snapshot.forEach(doc => {
            totalClick += doc.data().clicks;
            totalGames++;
        });

        // It calculate the average if there are saved games
        if(totalGames > 0){
            const average = totalClick / totalGames;

            // Display the average rounded to 2 decimal places
            averageResults.textContent = `Average clicks: ${average.toFixed(2)}`;
        } else{
            averageResults.textContent = 'No game results found.';
        }

    } catch (error){
        // Show an error if Firestore cannot load the results
        console.error("Error loading game results:", error);
        averageResults.textContent = 'Could not load average click.';
    }
}

// All the HTML button to call this function
window.showAverageClicks = showAverageClicks;

 customElements.define('memory-game', MemoryGame);



// /************************ BEGINNING OF EXAMPLES *******************************/
// /* example of generating several random unique cards
//    with the use of static method getUniqueRandomCardsAsHTML  */
// document.body.innerHTML += `
//     <h1>Generated unique cards</h1>
//     <p>
//         ${ShapeCard.getUniqueRandomCardsAsHTML(5, false)}
//     </p>
// `;

// /* example of generating several random unique cards, each with a duplicate,
//    also with the use of static method getUniqueRandomCardsAsHTML */
// document.body.innerHTML += `
//     <h1>Generated unique cards with duplicates (use this in your application)</h1>
//     <p>  
//         ${ShapeCard.getUniqueRandomCardsAsHTML(3, true)}
//     </p>
// `;

// /* example of flipping the cards:
//    when clicked, the card is flipped and a message is sent to the console using
//    the shape-card methods flip() and isFaceUp() */
// document.querySelectorAll('shape-card').forEach(sc => sc.addEventListener('click', e => {
//     e.target.flip();
//     console.log("Shape card is face up:", e.target.isFaceUp());
// }));
// /************************ END OF EXAMPLES *******************************/
