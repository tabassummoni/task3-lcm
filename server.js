const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Helper function to calculate Greatest Common Divisor (GCD) using BigInt
const gcd = (a, b) => b === 0n ? a : gcd(b, a % b);

// Helper function to calculate Lowest Common Multiple (LCM)
const lcm = (a, b) => (a * b) / gcd(a, b);

// Check if string is a strictly positive integer (Natural Number: 1, 2, 3...)
const isNaturalNumber = (str) => {
    if (!str || !/^\d+$/.test(str)) return false;
    return BigInt(str) > 0n;
};

// URL Endpoint tailored exactly to your email address: tabas.fouzia@gmail.com
// Non-alphanumeric characters replaced with underscores -> tabas_fouzia_gmail_com
app.get('/tabas_fouzia_gmail_com', (req, res) => {
    const { x, y } = req.query;

    // Force response to be plain text string as required
    res.setHeader('Content-Type', 'text/plain');

    // 1. Input Validation
    if (!isNaturalNumber(x) || !isNaturalNumber(y)) {
        return res.send("NaN");
    }

    try {
        // 2. BigInt Math Calculations
        const numX = BigInt(x);
        const numY = BigInt(y);
        const result = lcm(numX, numY);

        // 3. Return the result as a raw digit string
        return res.send(result.toString());
    } catch (error) {
        return res.send("NaN");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Endpoint live at: /tabas_fouzia_gmail_com`);
});