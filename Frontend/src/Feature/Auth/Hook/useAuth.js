import { login, register, otpVerify } from "../services/api.service";
import { useDispatch } from "react-redux";
import { setUser, setError, setLoading } from "../auth.slice";

export function useAuth() {
  const dispatch = useDispatch();

  async function handleRegister({ username, email, password }) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const response = await register(username, email, password);
      const data = response.data ?? response;

      dispatch(setUser(data.user ?? data.newUser));

      return true;
    } catch (error) {
      dispatch(setError(error.response?.data?.msg || error.message));
      console.error("Register error:", error);
      return false;
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function handleLogin({ email, password }) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const response = await login(email, password);
      const data = response.data ?? response;

      dispatch(setUser(data.user));

      return true;
    } catch (error) {
      dispatch(setError(error.response?.data?.msg || error.message));
      console.error("Login error:", error);
      return false;
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function handleOTp({ otp }) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const response = await otpVerify(otp);
      const data = response.data ?? response;

      return data;
    } catch (error) {
      dispatch(setError(error.response?.data?.msg || error.message));
      console.error("Login error:", error);
      return false;
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    handleLogin,
    handleRegister,
    handleOTp,
  };
}
