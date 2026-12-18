
const toggleButtons = document.querySelectorAll(".toggle-btn");
const prices = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");

// Change billing period
toggleButtons.forEach(button => {
    button.addEventListener("click", function() {

        const selectedPeriod = button.dataset.period;

        // Update button appearance
        toggleButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Update all plan prices
        prices.forEach(price => {
            if (selectedPeriod === "yearly") {
                price.textContent = "$" + price.dataset.yearly;
            } else {
                price.textContent = "$" + price.dataset.monthly;
            }
        });

        // Update billing labels
        periods.forEach(period => {
            period.textContent =
                selectedPeriod === "yearly" ? "/ year" : "/ month";
        });
    });
});

// Plan selection buttons
document.querySelectorAll(".plan-btn").forEach(button => {
    button.addEventListener("click", function() {
        const plan = button.closest(".pricing-card").querySelector("h2").textContent;
        alert("You selected the " + plan + " plan!");
    });
});
