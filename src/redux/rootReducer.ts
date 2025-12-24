import { combineReducers } from "redux";
import todoReducer from "./slices/todoSlice";
import loginReducer from "./slices/loginSlice";

const rootReducer = combineReducers({
  todo: todoReducer,
  login: loginReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
