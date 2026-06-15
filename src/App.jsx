import "./App.css";
import UserTable from "./components/UserTable";
import useFetchData from "./hooks/useFetchData";

function App() {
  const {
    data: users,
    loading,
    error,
  } = useFetchData("https://jsonplaceholder.typicode.com/users");

  if (loading) {
    return <h2 className="status">Loading...</h2>;
  }

  if (error) {
    return <h2 className="status">{error}</h2>;
  }

  return (
    <div className="container">
      <h1>User Details</h1>

      <UserTable users={users} />
    </div>
  );
}

export default App;