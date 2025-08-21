    let countdown;
    let remainingTime = 0;

    function startClock() {
      const input = document.getElementById("timeInput").value;

      // If new value entered, reset timer
      if (input && remainingTime === 0) {
        remainingTime = parseInt(input);
      }

      // Prevent multiple intervals
      clearInterval(countdown);

      countdown = setInterval(() => {
        if (remainingTime <= 0) {
          clearInterval(countdown);
          document.getElementById("clockDisplay").innerText = "00:00";
          alert("⏰ Time's up!");
          return;
        }

        remainingTime--;

        // Format time as MM:SS
        let minutes = Math.floor(remainingTime / 60);
        let seconds = remainingTime % 60;
        document.getElementById("clockDisplay").innerText =
          `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
      }, 1000);
    }

    function stopClock() {
      clearInterval(countdown);
    }