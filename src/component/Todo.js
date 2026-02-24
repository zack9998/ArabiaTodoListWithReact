import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import { useContext, useState } from "react";
import { TodosContext } from "../contexts/TodosContext";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import { useToast } from "../contexts/ToastContext";

export default function Todo({ todo, handleCheckClick, showDelete }) {
  const { todos, setTodos } = useContext(TodosContext);
  const [openUpdateDialog, setOpenUpdateDialog] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({
    task: todo.task,
    details: todo.details,
  });

  const { showHideToast } = useToast();

  const handleDeleteClick = () => {
    showDelete(todo);
  };

  const handleUpdateClick = () => {
    setOpenUpdateDialog(true);
  };

  const handleUpdateClose = () => {
    setOpenUpdateDialog(false);
  };

  const handleUpdateConfirm = () => {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, task: updatedTodo.task, details: updatedTodo.details };
      } else return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setOpenUpdateDialog(false);
    showHideToast("تم التعديل بنجاح");
  };

  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });

    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    showHideToast("تم التعديل بنجاح");
  }

  return (
    <>
      {/* Update Dialog*/}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleUpdateClose}
        open={openUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title"></DialogTitle>

        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
            value={updatedTodo.task}
            onChange={(e) =>
              setUpdatedTodo({ ...updatedTodo, task: e.target.value })
            }
          />

          <TextField
            autoFocus
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={updatedTodo.details}
            onChange={(e) =>
              setUpdatedTodo({ ...updatedTodo, details: e.target.value })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleUpdateClose}>إغلاق</Button>
          <Button onClick={handleUpdateConfirm} autoFocus>
            تعديل المهمة
          </Button>
        </DialogActions>
      </Dialog>
      {/*====== Update Dialog =====*/}

      <Card
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: 5,
          margin: 1,
          padding: 2,
        }}
        className="todoCard"
      >
        <Grid container spacing={2} alignItems="center">
          <Grid size={8}>
            <Typography
              variant="h5"
              sx={{
                textAlign: "right",
                textDecoration:
                  todo.isCompleted === true ? "line-through" : "none",
              }}
            >
              {todo.task}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                textAlign: "right",
                textDecoration:
                  todo.isCompleted === true ? "line-through" : "none",
              }}
            >
              {todo.details}
            </Typography>
          </Grid>

          <Grid
            size={4}
            display="flex"
            justifyContent="space-around"
            alignItems="center"
          >
            {/* Check Button */}
            <IconButton
              aria-label="check"
              style={{
                color: todo.isCompleted ? "white" : "#8bc34a",
                background: todo.isCompleted ? "#8bc34a" : "white",
                border: "solid #8bc34a 3px",
              }}
              className="iconButton"
              onClick={() => handleCheckClick()}
            >
              <CheckIcon />
            </IconButton>
            {/*==== Check Button==== */}

            {/* Update Button */}
            <IconButton
              aria-label="check"
              style={{
                color: "#1769aa",
                background: "white",
                border: "solid #1769aa 3px",
              }}
              className="iconButton"
              onClick={handleUpdateClick}
            >
              <EditIcon />
            </IconButton>
            {/*==== Update Button==== */}

            {/* Update Button */}
            <IconButton
              aria-label="delete"
              style={{
                color: "#b23c17",
                background: "white",
                border: "solid #b23c17 3px",
              }}
              className="iconButton"
              onClick={handleDeleteClick}
            >
              <DeleteIcon />
            </IconButton>
            {/*==== Delete Button==== */}
          </Grid>
        </Grid>
      </Card>
    </>
  );
}
