export const getUsers = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/users');

        // Always a good idea to check if the server actually sent a success response
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // 👇 RETURN the data instead of trying to set state here
        return data;

    } catch (error) {
        console.error("Failed to fetch users from service:", error);
        return []; // Return an empty array so our app doesn't crash if the server is down
    }
};