/* eslint-disable react/prop-types */
import { ListItem, TextField, InputAdornment, IconButton } from "@mui/material";
import { useState } from "react";
import CreateIcon from '@mui/icons-material/Create';

export default function TodoForm({ addTodo }) {
    const [text, setText] = useState("");

    const handleChange = (evt) => {
        setText(evt.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        addTodo(text);
        setText("");
    }

    return (
        <ListItem>
            <form onSubmit={handleSubmit}>
                <TextField
                    id="outlined-basic"
                    value={text}
                    label="Add Todo"
                    variant="outlined"
                    onChange={handleChange}
                    slotProps={{
                        input: {
                            endAdornment: <InputAdornment position="end">
                                <IconButton
                                    aria-label='Create Todo'
                                    edge="end"
                                    type='submit'
                                >
                                    <CreateIcon />
                                </IconButton>
                            </InputAdornment>,
                        },
                    }}
                />
            </form>
        </ListItem>
    )
}