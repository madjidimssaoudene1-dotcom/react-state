import React, { Component } from "react";

// Create a class-based component by extending React.Component
class App extends Component {
  constructor(props) {
    super(props); // חובה: calls the parent constructor

    // Initial state of the component
    this.state = {
      // Person object containing profile information
      person: {
        fullName: "Lionel Messi",
        bio: "Argentinian football legend widely regarded as one of the greatest players of all time.",
        imgSrc:
          "../src/assets/messi.jpg",
        profession: "Professional Footballer",
      },

      // Boolean to toggle profile visibility
      shows: false,

      // Timer to track seconds since component mounted
      timeSinceMount: 0,
    };
  }

  // Lifecycle method: runs after the component is mounted to the DOM
  componentDidMount() {
    // Start a timer that updates every 1 second
    this.interval = setInterval(() => {
      this.setState({
        // Increment time by 1 second
        timeSinceMount: this.state.timeSinceMount + 1,
      });
    }, 1000);
  }

  // Lifecycle method: runs before the component is removed
  componentWillUnmount() {
    // Clear the interval to prevent memory leaks
    clearInterval(this.interval);
  }

  // Method to toggle the "shows" state
  toggleShow = () => {
    this.setState({
      shows: !this.state.shows, // switch between true/false
    });
  };

  // Render method: returns the UI
  render() {
    // Destructure state for easier use
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={styles.container}>
        <h1>React Class Component Checkpoint</h1>

        {/* Button to toggle profile display */}
        <button onClick={this.toggleShow} style={styles.button}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Conditional rendering: show profile only if "shows" is true */}
        {shows && (
          <div style={styles.card}>
            {/* Profile Image */}
            <img src={person.imgSrc} alt="profile" style={styles.image} />

            {/* Profile Info */}
            <h2>{person.fullName}</h2>
            <p>
              <strong>Profession:</strong> {person.profession}
            </p>
            <p>{person.bio}</p>
          </div>
        )}

        {/* Display timer */}
        <p style={styles.timer}>
          ⏱ Time since component mounted: {timeSinceMount} seconds
        </p>
      </div>
    );
  }
}

// Simple inline styling object
const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    fontFamily: "Arial",
  },
  button: {
    padding: "10px 20px",
    margin: "20px",
    fontSize: "16px",
    cursor: "pointer",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    width: "300px",
    margin: "20px auto",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
  },
  timer: {
    marginTop: "20px",
    fontWeight: "bold",
  },
};

// Export the component so it can be used in main.jsx
export default App;