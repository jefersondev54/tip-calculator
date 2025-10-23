document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("tipForm");
    const total = document.getElementById("total");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const bill = parseFloat(document.getElementById("Bill").value);
        const tipPercent = parseFloat(document.getElementById("Tip").value);

        if (isNaN(bill) || isNaN(tipPercent) || bill <= 0 || tipPercent < 0) {
            total.textContent = "Please enter valid numbers.";
            return;
        }

        const tipAmount = bill * (tipPercent / 100);
        const tipTotal = bill + tipAmount;

        total.textContent = `Total: $${tipTotal.toFixed(2)} (Tip: $${tipAmount.toFixed(2)})`;
    });
});
