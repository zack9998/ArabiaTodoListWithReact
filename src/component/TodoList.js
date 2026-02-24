import Container from "@mui/material/Container";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { v4 as uuidv4 } from "uuid";
import { useContext, useState, useEffect, useMemo } from "react";
import { TodosContext } from "../contexts/TodosContext";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import { ToastContext, useToast } from "../contexts/ToastContext";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [taskInput, setTaskInput] = useState("");
  const [displayTodosType, setDisplayTodosType] = useState("all");
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);
  const { showHideToast } = useToast();

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("calling not completed todos");
      return !t.isCompleted;
    });
  }, [todos]);

  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("calling completed todos");
      return t.isCompleted;
    });
  }, [todos]);

  let todosRendered = todos;

  if (displayTodosType === "completed") {
    todosRendered = completedTodos;
  } else if (displayTodosType === "nonCompleted") {
    todosRendered = notCompletedTodos;
  } else if (displayTodosType === "all") {
    todosRendered = todos;
  }

  const displayTodosTypeHandler = (e) => {
    setDisplayTodosType(e.target.value);
  };

  const buttonHandler = () => {
    const newTodo = {
      id: uuidv4(),
      task: taskInput,
      details: "",
      isCompleted: false,
    };

    const updatedTodos = [...todos, newTodo];
    setTodos([...todos, newTodo]);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTaskInput("");
    showHideToast("تمت الإضافة بنجاح");
  };

  const showDeleteDialog = (todo) => {
    setTodoToDelete(todo);
    setOpenDeleteDialog(true);
  };

  const handleDeleteDialogClose = () => {
    setOpenDeleteDialog(false);
  };

  const handleDeleteConfirm = () => {
    const updatedTodos = todos.filter((t) => {
      return t.id !== todoToDelete.id;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    showHideToast("تم الحذف بنجاح");
  };

  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);

  const todosJsx = todosRendered.map((t) => {
    return <Todo key={t.id} todo={t} showDelete={showDeleteDialog} />;
  });

  return (
    <>
      {/* Delete Dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClick={handleDeleteDialogClose}
        open={openDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title"></DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            هل أنت متأكد من حذف المهمة ؟
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button>لا</Button>
          <Button onClick={handleDeleteConfirm} autoFocus>
            نعم متأكد
          </Button>
        </DialogActions>
      </Dialog>
      {/*====Delete Dialog====*/}

      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275 }}
          style={{ maxHeight: "80vh", overflow: "scroll" }}
        >
          <CardContent sx={{ textAlign: "center" }}>
            <Typography variant="h1" component="div">
              مهامي
            </Typography>
            <Divider component="li" />
          </CardContent>
          <CardActions sx={{ justifyContent: "center" }}>
            <ToggleButtonGroup
              color="primary"
              value={displayTodosType}
              exclusive
              onChange={displayTodosTypeHandler}
              aria-label="Platform"
              style={{ direction: "ltr" }}
            >
              <ToggleButton value="nonCompleted">غير منجز</ToggleButton>
              <ToggleButton value="completed">المنجر</ToggleButton>
              <ToggleButton value="all">الكل </ToggleButton>
            </ToggleButtonGroup>
          </CardActions>

          {todosJsx}

          <Grid container sx={{ margin: "20px 10px" }} spacing={2}>
            <Grid
              size={8}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <TextField
                style={{ width: "100%" }}
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                className="taskInput"
                value={taskInput}
                onChange={(e) => {
                  setTaskInput(e.target.value);
                }}
              />
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <Button
                style={{ width: "100%", height: "100%" }}
                variant="contained"
                onClick={buttonHandler}
                disabled={taskInput.length <= 0 ? true : false}
              >
                إضافة
              </Button>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </>
  );
}
