// src/services/addUsers.js
export const addUsers = async (newUser) => {
    try {
        const response = await fetch('http://localhost:5000/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        });

        if (response.ok) {
            // It worked! Let App.js know it was successful
            return true;
        } else {
            console.error("Server rejected the data");
            return false;
        }

    } catch (error) {
        console.error("Could not connect to the server:", error);
        return false;
    }
}