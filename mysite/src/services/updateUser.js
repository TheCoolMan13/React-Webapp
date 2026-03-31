export const updateUser = async (id, data) => {
    const response = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return await response.json();
};