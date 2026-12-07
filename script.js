
const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycby1d0n9YFLROFcwvTUeLk9LAqOaJM0lk3HW7vD5fJwm9QivvJ_1TlKoqHruyuVgpyHX/exec";

// Video autoplay
const video = document.getElementById("unisphereVideo");

if (video) {
    video.play().catch((error) => {
        console.log("Video autoplay was prevented:", error);
    });
}

// Star Rating
const stars = document.querySelectorAll(".star");
const ratingValue = document.getElementById("ratingValue");
const ratingText = document.getElementById("ratingText");

const ratingDescriptions = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Very Good",
    5: "Excellent"
};

let selectedRating = 0;

stars.forEach((star) => {
    star.addEventListener("click", () => {
        selectedRating = Number(star.dataset.value);

        ratingValue.value = selectedRating;
        ratingText.textContent = ratingDescriptions[selectedRating];

        stars.forEach((item) => {
            const value = Number(item.dataset.value);
            const isActive = value <= selectedRating;

            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(value === selectedRating));
        });
    });
});

// Form Submission
const feedbackForm = document.getElementById("feedbackForm");
const submitBtn = document.getElementById("submitBtn");
const statusMessage = document.getElementById("statusMessage");

feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!selectedRating) {
        statusMessage.textContent = "Please select a star rating.";
        statusMessage.className = "status-message error";
        return;
    }

    const formData = new FormData(feedbackForm);

    const data = new URLSearchParams();

    data.append("name", formData.get("name"));
    data.append("email", formData.get("email"));
    data.append("studentId", formData.get("studentId"));
    data.append("rating", selectedRating);
    data.append("feedback", formData.get("feedback"));

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    statusMessage.textContent = "";
    statusMessage.className = "status-message";

    try {
        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: data
        });

        statusMessage.textContent =
            "Thank you! Your feedback has been submitted.";

        statusMessage.className = "status-message success";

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
            "Something went wrong. Please try again.";

        statusMessage.className = "status-message error";

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Feedback";
    }
});
