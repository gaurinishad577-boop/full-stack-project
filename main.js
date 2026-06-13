document.addEventListener("DOMContentLoaded", () => {
    const reportBtn = document.querySelector(".report-btn");
    if (!reportBtn) return;

    reportBtn.addEventListener("click", () => {
        window.location.href = "report.html";
    });
});