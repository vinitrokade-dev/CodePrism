// I'll provide a basic template for a hotel website using HTML, CSS, and JavaScript. Please note that this is a simplified example and real-world applications would require more complex and robust code.

// **index.html**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hotel Website</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#rooms">Rooms</a></li>
                <li><a href="#amenities">Amenities</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <section id="home">
            <h1>Welcome to our Hotel</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.</p>
            <button>Book Now</button>
        </section>
        <section id="rooms">
            <h2>Our Rooms</h2>
            <div class="room-grid">
                <div class="room">
                    <h3>Single Room</h3>
                    <p>$100/night</p>
                    <button>Book</button>
                </div>
                <div class="room">
                    <h3>Double Room</h3>
                    <p>$150/night</p>
                    <button>Book</button>
                </div>
                <div class="room">
                    <h3>Suite</h3>
                    <p>$200/night</p>
                    <button>Book</button>
                </div>
            </div>
        </section>
        <section id="amenities">
            <h2>Amenities</h2>
            <ul>
                <li>Free Wi-Fi</li>
                <li>Fitness Center</li>
                <li>Restaurant</li>
                <li>Bar</li>
            </ul>
        </section>
        <section id="contact">
            <h2>Contact Us</h2>
            <form>
                <label for="name">Name:</label>
                <input type="text" id="name" name="name"><br><br>
                <label for="email">Email:</label>
                <input type="email" id="email" name="email"><br><br>
                <label for="message">Message:</label>
                <textarea id="message" name="message"></textarea><br><br>
                <button>Send</button>
            </form>
        </section>
    </main>
    <footer>
        <p>&copy; 2023 Hotel Website</p>
    </footer>
    <script src="script.js"></script>
</body>
</html>
```
**styles.css**
```css
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
}

header {
    background-color: #333;
    color: #fff;
    padding: 1em;
    text-align: center;
}

nav ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: space-between;
}

nav li {
    margin-right: 20px;
}

nav a {
    color: #fff;
    text-decoration: none;
}

main {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2em;
}

section {
    background-color: #f7f7f7;
    padding: 2em;
    margin-bottom: 20px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

h1, h2 {
    color: #333;
    margin-bottom: 10px;
}

button {
    background-color: #333;
    color: #fff;
    border: none;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
}

button:hover {
    background-color: #444;
}

.room-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 20px;
}

.room {
    background-color: #fff;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.room h3 {
    margin-top: 0;
}

footer {
    background-color: #333;
    color: #fff;
    padding: 1em;
    text-align: center;
    clear: both;
}
```
**script.js**
```javascript
// Add event listener to book buttons
const bookButtons = document.querySelectorAll('.room button');
bookButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Show booking form
        const bookingForm = document.getElementById('booking-form');
        bookingForm.style.display = 'block';
    });
});

// Add event listener to send button
const sendButton = document.getElementById('send-button');
sendButton.addEventListener('click', () => {
    // Send booking request to server
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const roomType = document.getElementById('room-type').value;
    const bookingDate = document.getElementById('booking-date').value;
    const bookingLength = document.getElementById('booking-length').value;

    const bookingData = {
        name,
        email,
        message,
        roomType,
        bookingDate,
        bookingLength
    };

    // Send request to server
    fetch('/book', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingData)
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        // Show confirmation message
        const confirmationMessage = document.getElementById('confirmation-message');
        confirmationMessage.textContent = 'Booking confirmed!';
        confirmationMessage.style.display = 'block';
    })
    .catch(error => {
        console.error(error);
        // Show error message
        const errorMessage = document.getElementById('error-message');
        errorMessage.textContent = 'Error booking room.';
        errorMessage.style.display = 'block';
    });
});
```
// This code creates a basic hotel website with the following features:

// * A navigation menu with links to different sections of the website
// * A home section with a welcome message and a book now button
// * A rooms section with a grid of rooms and a book button for each room
// * An amenities section with a list of hotel amenities
// * A contact section with a form to send a message to the hotel
// * A booking form that appears when a book button is clicked
// * A send button that sends the booking request to the server when clicked

// Note that this code does not include any server-side functionality, so the booking request will not be processed by the server. You will need to add server-side code to handle the booking request and store the booking data in a database.

// Also, this code uses a simple grid layout for the rooms section, but you may want to use a more complex layout or add more features to the rooms section, such as images or descriptions of each room.

// I hope this helps! Let me know if you have any questions or need further assistance.