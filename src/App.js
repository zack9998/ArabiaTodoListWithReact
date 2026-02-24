import { useState } from "react";
import "./App.css";
import TodoList from "./component/TodoList";
import { v4 as uuidv4 } from "uuid";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/TodosContext";
import MySnackBar from "./component/MySnackBar";
import { ToastContext, ToastProvider } from "./contexts/ToastContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: { primary: { main: "#1565c0" } },
});

const initialTodos = [
  { id: uuidv4(), task: "Task1", details: "subTask1", isCompleted: false },
  { id: uuidv4(), task: "Task2", details: "subTask2", isCompleted: false },
  { id: uuidv4(), task: "Task3", details: "subTask3", isCompleted: false },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <div
          className="App"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            background: "#191b1f",
            direction: "rtl",
            fontFamily: "Alexandria",
          }}
        >
          <TodosContext.Provider value={{ todos, setTodos }}>
            <TodoList />
          </TodosContext.Provider>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
