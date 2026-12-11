const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const result = document.getElementById("result");
const rateText = document.getElementById("rate");
const message = document.getElementById("message");

// Convert currency
async function convertCurrency() {

    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!Number.isFinite(amount) || amount <= 0) {
        result.textContent = "---";
        message.textContent = "Please enter a valid amount!";
        return;
    }

    convertBtn.disabled = true;
    convertBtn.textContent = "Converting...";
    message.textContent = "Fetching latest available exchange rate...";

    try {

        let exchangeRate = 1;
        let rateDate = "Same currency";

        if (from !== to) {

            const url =
                `https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Exchange rate unavailable");
            }

            const data = await response.json();

            exchangeRate = data.rates[to];
            rateDate = data.date;

        }

        const convertedAmount = amount * exchangeRate;

        result.textContent = new Intl.NumberFormat("en-IN", {
            maximumFractionDigits: 2
        }).format(convertedAmount) + " " + to;

        rateText.textContent =
            `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;

        message.textContent =
            `Exchange rate date: ${rateDate}`;

    } catch (error) {

        result.textContent = "Unable to convert";
        rateText.textContent = "Please try again.";
        message.textContent =
            "Check your internet connection or try another currency.";

    } finally {

        convertBtn.disabled = false;
        convertBtn.textContent = "Convert Currency →";

    }
}

// Convert button
convertBtn.addEventListener("click", convertCurrency);

// Swap currencies
swapBtn.addEventListener("click", function() {

    const oldFrom = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = oldFrom;

    convertCurrency();

});

// Automatically convert when amount or currency changes
amountInput.addEventListener("input", convertCurrency);
fromCurrency.addEventListener("change", convertCurrency);
toCurrency.addEventListener("change", convertCurrency);

// Initial conversion
convertCurrency();
