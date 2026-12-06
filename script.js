
/* ==========================================
   GOOGLE APPS SCRIPT URL
========================================== */

// Replace with your actual deployed Google Apps Script URL.

const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycby1d0n9YFLROFcwvTUeLk9LAqOaJM0lk3HW7vD5fJwm9QivvJ_1TlKoqHruyuVgpyHX/exec";


/* ==========================================
   VIDEO AUTOPLAY AND LOOP
========================================== */

const video = document.getElementById("unisphereVideo");

if (video) {

    video.loop = true;
    video.muted = true;
    video.playsInline = true;

    video.play().catch(error => {

        console.log("Video autoplay issue:", error);

    });

}


/* ==========================================
   STAR RATING
========================================== */

const stars = document.querySelectorAll(".star");

const ratingValue = document.getElementById("ratingValue");

const ratingText = document.getElementById("ratingText");

let selectedRating = 0;


stars.forEach((star) => {

    star.addEventListener("click", () => {

        selectedRating = Number(star.dataset.value);

        ratingValue.value = selectedRating;

        stars.forEach((item) => {

            const value = Number(item.dataset.value);

            item.classList.toggle(
                "active",
                value <= selectedRating
            );

            item.setAttribute(
                "aria-pressed",
                String(value === selectedRating)
            );

        });


        const descriptions = [
            "",
            "Poor",
            "Fair",
            "Good",
            "Very Good",
            "Excellent"
        ];

        ratingText.textContent =
            selectedRating + " / 5 - " +
            descriptions[selectedRating];

    });

});


/* ==========================================
   FEEDBACK FORM SUBMISSION
========================================== */

const feedbackForm = document.getElementById("feedbackForm");

const submitBtn = document.getElementById("submitBtn");

const statusMessage = document.getElementById("statusMessage");


feedbackForm.addEventListener("submit", async (event) => {

    event.preventDefault();


    // CHECK STAR RATING

    if (selectedRating === 0) {

        statusMessage.textContent =
            "Please select a star rating.";

        statusMessage.className = "error";

        return;

    }


    // CHECK SCRIPT URL

    if (
        !SCRIPT_URL ||
        SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL"
    ) {

        statusMessage.textContent =
            "Please configure your Google Apps Script URL.";

        statusMessage.className = "error";

        return;

    }


    // DISABLE BUTTON

    submitBtn.disabled = true;

    submitBtn.textContent = "Submitting...";

    statusMessage.textContent = "";

    statusMessage.className = "";


    // COLLECT FORM DATA

    const formData = new FormData(feedbackForm);

    const data = new URLSearchParams();

    data.append("name", formData.get("name"));
    data.append("email", formData.get("email"));
    data.append("studentId", formData.get("studentId"));
    data.append("rating", selectedRating);
    data.append("feedback", formData.get("feedback"));


    try {

        await fetch(SCRIPT_URL, {

            method: "POST",
            mode: "no-cors",
            body: data

        });


        // no-cors cannot confirm the actual
        // Google Sheets server response.

        statusMessage.textContent =
            "Your submission was sent. Please check the spreadsheet.";

        statusMessage.className = "success";


        // RESET FORM

        feedbackForm.reset();

        selectedRating = 0;

        ratingValue.value = "";


        stars.forEach((star) => {

            star.classList.remove("active");

            star.setAttribute("aria-pressed", "false");

        });


        ratingText.textContent = "Select your rating";


    } catch (error) {

        console.error("Submission error:", error);

        statusMessage.textContent =
            "Unable to submit. Please try again.";

        statusMessage.className = "error";

    } finally {

        submitBtn.disabled = false;

        submitBtn.textContent = "Submit Feedback";

    }

});
