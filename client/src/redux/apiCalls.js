import { loginFailure, loginStart, loginSuccess } from "./userRedux";
import { publicRequest } from "../requestMethods";

export const login = async (dispatch, user) => {
  //loginStart();
  dispatch(loginStart());
  try {
    const res = await publicRequest.post("/auth/login", user);
    //loginSuccess(res.data);
    dispatch(loginSuccess(res.data));
  } catch (err) {
    //loginFailure();
    dispatch(loginFailure());
  }
};