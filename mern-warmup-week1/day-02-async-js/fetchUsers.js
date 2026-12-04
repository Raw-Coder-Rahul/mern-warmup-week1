const fs = require("fs/promises");

async function fetchAndSaveUsers() {
    const url = "https://jsonplaceholder.typicode.com/users";
    try {
        console.log("Fetching users...");

        // 1. Fetch data
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        // 2. Convert response to JSON
        const users = await response.json();

        // Filter users by company name
        const targetCompany = "Romaguera-Crona";

        const filteredUsers = users.filter(
            user => user.company.name === targetCompany
        );

        const cleanUsers = filteredUsers.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email,
            city: user.address.city
        }));

        // 3. Save data to JSON file
        await fs.writeFile(
            "filteredUsers.json",
            JSON.stringify(cleanUsers, null, 2)
        );

        console.log("Success! Saved to filteredUsers.json");
        console.log("Filtered users:", cleanUsers.length);
    } catch (error) {
        console.error("Failed to fetch or save users:", error.message);
    }
}

fetchAndSaveUsers();