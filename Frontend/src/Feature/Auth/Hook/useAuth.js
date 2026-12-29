import { login, register } from "../services/api.service";
import { useDispatch } from "react-redux";
import { setUser, setError, setLoading } from "../auth.slice";

export function useAuth() {
  const dispatch = useDispatch();

  async function handleRegister(username, email, password) {
    try {
      dispatch(setLoading(true));
      const data = await register(username, email, password);
    } catch (error) {
      dispatch(setError(error));
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function handleLogin(email, password) {
    try {
      dispatch(setLoading(true));
      const data = await login(email, password);
      dispatch(setUser(data.user));
    } catch (error) {
      dispatch(setError(error));
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    handleLogin,
    handleRegister,
  };
}
