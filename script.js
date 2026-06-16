// =========================
// Loader
// =========================
window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.style.display = "none";
        }, 1000);
    }

    startCounters();
    createCharts();
});

// =========================
// Fault Diagnosis
// =========================
function analyzeFault() {

    const code = document
        .getElementById("faultCode")
        .value
        .toUpperCase();

    const result = document.getElementById("result");

    let output = "";

    if (code === "E101") {

        output =
            "<h3>Diagnosis Result</h3>" +
            "<p><strong>Possible Cause:</strong> Motor Overheating</p>" +
            "<p><strong>Severity:</strong> High</p>" +
            "<p><strong>Recommended Action:</strong> Inspect cooling system immediately.</p>" +
            "<p><strong>Maintenance Suggestion:</strong> Check fan and ventilation.</p>";

    }

    else if (code === "E102") {

        output =
            "<h3>Diagnosis Result</h3>" +
            "<p><strong>Possible Cause:</strong> Bearing Failure</p>" +
            "<p><strong>Severity:</strong> Medium</p>" +
            "<p><strong>Recommended Action:</strong> Inspect bearings.</p>" +
            "<p><strong>Maintenance Suggestion:</strong> Lubricate or replace damaged bearings.</p>";

    }

    else if (code === "E103") {

        output =
            "<h3>Diagnosis Result</h3>" +
            "<p><strong>Possible Cause:</strong> Sensor Malfunction</p>" +
            "<p><strong>Severity:</strong> Low</p>" +
            "<p><strong>Recommended Action:</strong> Check sensor wiring.</p>" +
            "<p><strong>Maintenance Suggestion:</strong> Calibrate sensor if required.</p>";

    }

    else {

        output =
            "<h3>Diagnosis Result</h3>" +
            "<p>No matching fault code found.</p>" +
            "<p>Please verify the entered code.</p>";

    }

    result.innerHTML = output;
}

// =========================
// Animated Counters
// =========================
function animateValue(id, start, end, duration) {

    let current = start;

    const range = end - start;

    const increment = end > start ? 1 : -1;

    const stepTime = Math.abs(
        Math.floor(duration / range)
    );

    const timer = setInterval(function () {

        current += increment;

        if (id === "health") {
            document.getElementById(id).innerHTML =
                current + "%";
        } else {
            document.getElementById(id).innerHTML =
                current;
        }

        if (current === end) {
            clearInterval(timer);
        }

    }, stepTime);
}

function startCounters() {

    if (document.getElementById("machines")) {
        animateValue("machines", 0, 150, 2000);
    }

    if (document.getElementById("faults")) {
        animateValue("faults", 0, 42, 2000);
    }

    if (document.getElementById("resolved")) {
        animateValue("resolved", 0, 38, 2000);
    }

    if (document.getElementById("health")) {
        animateValue("health", 0, 92, 2000);
    }
}

// =========================
// Back To Top Button
// =========================
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (!topBtn) return;

    if (
        document.documentElement.scrollTop > 200
    ) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

if (topBtn) {

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// =========================
// Charts
// =========================
function createCharts() {

    const faultCanvas =
        document.getElementById("faultChart");

    if (faultCanvas) {

        new Chart(faultCanvas, {

            type: "line",

            data: {

                labels: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun"
                ],

                datasets: [{

                    label: "Fault Trend",

                    data: [
                        12,
                        19,
                        8,
                        15,
                        10,
                        6
                    ],

                    borderColor: "#14B8A6",

                    backgroundColor:
                        "rgba(20,184,166,0.2)",

                    fill: true,

                    tension: 0.4
                }]
            },

            options: {
                responsive: true
            }

        });

    }

    const healthCanvas =
        document.getElementById("healthChart");

    if (healthCanvas) {

        new Chart(healthCanvas, {

            type: "doughnut",

            data: {

                labels: [
                    "Healthy",
                    "Warning",
                    "Critical"
                ],

                datasets: [{

                    data: [
                        70,
                        20,
                        10
                    ],

                    backgroundColor: [
                        "#14B8A6",
                        "#F97316",
                        "#EF4444"
                    ]
                }]
            },

            options: {
                responsive: true
            }

        });

    }
}

// =========================
// Scroll Reveal Animation
// =========================
const revealItems =
    document.querySelectorAll(
        ".card, .stat-card, .step"
    );

revealItems.forEach(function (item) {

    item.style.opacity = "0";
    item.style.transform =
        "translateY(50px)";
    item.style.transition =
        "all 0.6s ease";

});

function reveal() {

    revealItems.forEach(function (item) {

        const itemTop =
            item.getBoundingClientRect().top;

        const screenHeight =
            window.innerHeight - 100;

        if (itemTop < screenHeight) {

            item.style.opacity = "1";
            item.style.transform =
                "translateY(0)";

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();
// =========================
// Login Function
// =========================
function login() {

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();

    const users = [
        {
            username: "admin",
            password: "admin123"
        },
        {
            username: "engineer",
            password: "eng123"
        },
        {
            username: "operator",
            password: "op123"
        }
    ];

    const validUser = users.find(function(user) {

        return (
            user.username === username &&
            user.password === password
        );

    });

    if (validUser) {

        alert("Login Successful!");

        window.location.href = "index.html";

    } else {

        alert("Invalid Username or Password!");

    }
}