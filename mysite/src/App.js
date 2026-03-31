import { useEffect, useState } from 'react';
import './App.css'
import Card from './Card';
import { getUsers } from './services/getUsers';
import { addUsers } from './services/addUsers';
import { Link } from 'react-router-dom';
import { updateUser } from './services/updateUser';


function App() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    // We still need a quick async wrapper function because useEffect itself cannot be async
    const loadData = async () => {
      // Call your service file and wait for the data to come back
      const fetchedUsers = await getUsers();

      // Update the React screen with the returned data
      setUsers(fetchedUsers);
    };

    loadData();
  }, []);


  const handleEditUser = async (id, newName, newAge) => {
    const updatedData = {
      UserId: newName,
      UserAge: newAge
    };

    try {
      // 🔥 CALL BACKEND
      const response = await updateUser(id, updatedData);

      // 🔥 UPDATE FRONTEND AFTER SUCCESS
      const updatedUsers = users.map(user =>
        user.id === id
          ? { ...user, ...response.user }
          : user
      );

      setUsers(updatedUsers);

    } catch (error) {
      console.error("Update failed:", error);
    }
  };
  const [name, setName] = useState("");
  const [age, setAge] = useState('');

  const handleAddUser = async (e) => {
    e.preventDefault();

    if (name === "" || age === 0 || age === "") return;

    // The data we want to send
    const newUser = { UserId: name, UserAge: age };

    // 3. Hand the data to your service file and wait for it to finish
    const isSuccess = await addUsers(newUser);

    // 4. If the service file says it worked, THEN update the screen!
    if (isSuccess) {
      setUsers([...users, newUser]); // Update the list on screen
      setName('');                   // Clear the name box
      setAge('');                    // Clear the age box
    }
  }

  return (
    <div className="App">
      <div className="form-container">
        <Link
          to={"/secondpage"}
          state={{ users }}
        >
          <button>Navigate To next page</button>
        </Link>
        <h2>Adaugă un utilizator nou</h2>
        <form onSubmit={handleAddUser}>
          <input
            type="text"
            placeholder="Numele..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Vârsta..."
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <button type="submit">Adaugă în listă</button>
        </form>
      </div>

      {/*
      Card component
      */}
      <div className='cards-component'>
        {users.map((user) => (
          <Card
            key={user.id}
            id={user.id}
            UserId={user.UserId}
            UserAge={user.UserAge}
            onEdit={handleEditUser}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
