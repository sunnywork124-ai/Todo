import React, { useContext } from "react";

export const TodoContext = React.createContext({
    todos:[
        {
            id:1,
            todo: "hello",
            completed:false
        },
    ],
    addTodo :(todo)=>{},
    deleteTodo:(id)=>{},
    updateTodo : (id,todo)=>{},
    toggleComplete:(id)=>{}

});

export const TodoContextProvider = TodoContext.Provider;

export const useTodo = ()=>{
    return useContext(TodoContext);
}