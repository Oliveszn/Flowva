import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { loginSchema, type LoginSchema } from "../../utils/validationSchema";
import { useFormik } from "formik";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { Link } from "react-router-dom";

const INITIAL_VALUES: LoginSchema = {
  email: "",
  password: "",
};

const Login = () => {
  const [loginError, setLoginError] = useState<string | null>(null);
  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    });
  };

  const [showPassword, setShowPassword] = useState(false);
  const formik = useFormik<LoginSchema>({
    initialValues: INITIAL_VALUES,
    validationSchema: toFormikValidationSchema(loginSchema),

    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (data: LoginSchema) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      setLoginError(error.message);
      return;
    }

    setLoginError(null);
  };

  const getFieldError = (field: keyof LoginSchema) => {
    return formik.touched[field] && formik.errors[field]
      ? formik.errors[field]
      : null;
  };

  return (
    <div className="w-full max-w-[420px] flex justify-center">
      <div className="w-full py-7 px-5 lg:p-10 bg-white rounded-lg shadow-md">
        <div className="mb-7">
          <h1 className="text-2xl font-semibold text-center mb-2 text-[#6D28D9] text-center">
            Log in to flowva
          </h1>
          <p className="text-sm text-center text-[#687280]">
            Log in to receive personalized recommendations
          </p>
        </div>

        <div className="w-full">
          <form
            onSubmit={formik.handleSubmit}
            className="w-full text-[#111827]"
          >
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-2 text-[#111827]"
            >
              Email
            </label>
            <div className="relative group w-full mb-5">
              <input
                type="email"
                id="email"
                placeholder="user@example.com"
                className="peer w-full border text-base py-2 px-3 border-[#EDE9FE] transition-all ease-linear duration-[.2s] rounded-md outline-none focus:border-[#9013fe]"
                onChange={formik.handleChange}
                value={formik.values.email}
                onBlur={formik.handleBlur}
              />
              <div className="pointer-events-none absolute inset-0 rounded-md peer-focus:shadow-[0_0_0_3px_rgba(124,58,237,0.1)]"></div>
              {getFieldError("email") && (
                <p className="text-red-500 text-sm">{getFieldError("email")}</p>
              )}
            </div>

            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2 text-[#111827]"
            >
              Password
            </label>
            <div className="relative">
              <div className="relative group w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="••••••••"
                  className="peer w-full border py-2 text-base px-3 border-[#EDE9FE] transition-all ease-linear duration-[.2s] rounded-md outline-none focus:border-[#9013fe]"
                  onChange={formik.handleChange}
                  value={formik.values.password}
                  onBlur={formik.handleBlur}
                />
                <div className="pointer-events-none absolute inset-0 rounded-md peer-focus:shadow-[0_0_0_3px_rgba(124,58,237,0.1)]"></div>
                {getFieldError("password") && (
                  <p className="text-red-500 text-sm">
                    {getFieldError("password")}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 border-none text-[#A78BFA] h-fit font-medium text-xs top-0 bottom-0 m-auto"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <div className="flex justify-end items-center w-full mb-2">
              <a
                className="mt-2 text-[#9013fe] no-underline text-sm font-medium hover:underline"
                href="/forgot-password"
              >
                Forgot Password?
              </a>
            </div>
            <button
              type="submit"
              className="w-full h-[55px] gap-2 flex justify-center text-base items-center p-[11px] text-center bg-[#9013FE] text-white  font-medium border-none transition-colors ease-linear duration-[.2s] rounded-[100px] hover:bg-[#6D28D9]"
            >
              {" "}
              Sign in
            </button>
          </form>
          <div className="relative flex items-center w-full my-[20px]">
            <div className="flex-grow h-px bg-[#EDE9FE]"></div>
            <span className=" text-[13px] text-[#A78BFA] font-medium bg-white px-3">
              or
            </span>
            <div className="flex-grow h-px bg-[#EDE9FE]"></div>
          </div>
          <button
            onClick={signInWithGoogle}
            className="border py-3 px-[14px] text-sm w-full gap-2 text-[#111827] border-[#EDE9FE] rounded-md hover:bg-[#F5F3FF] transition-colors flex items-center justify-center relative"
          >
            <img
              src="data:image/svg+xml,%3csvg%20width='29'%20height='29'%20viewBox='0%200%2029%2029'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M27.1888%2014.7814C27.1888%2013.7382%2027.1024%2012.9769%2026.9155%2012.1875H14.7603V16.8959H21.8951C21.7513%2018.066%2020.9745%2019.8282%2019.2483%2021.0123L19.2241%2021.1699L23.0674%2024.0877L23.3336%2024.1137C25.779%2021.9005%2027.1888%2018.644%2027.1888%2014.7814Z'%20fill='%234285F4'/%3e%3cpath%20d='M14.7593%2027.1871C18.2548%2027.1871%2021.1893%2026.0592%2023.3327%2024.1139L19.2474%2021.0124C18.1541%2021.7595%2016.6868%2022.2811%2014.7593%2022.2811C11.3357%2022.2811%208.43002%2020.0679%207.39421%2017.0088L7.24238%2017.0214L3.24611%2020.0524L3.19385%2020.1947C5.32279%2024.3393%209.69579%2027.1871%2014.7593%2027.1871Z'%20fill='%2334A853'/%3e%3cpath%20d='M7.39501%2017.0095C7.1217%2016.2201%206.96353%2015.3742%206.96353%2014.5002C6.96353%2013.6261%207.1217%2012.7803%207.38063%2011.9909L7.37339%2011.8228L3.32703%208.74316L3.19464%208.80488C2.3172%2010.5248%201.81372%2012.4561%201.81372%2014.5002C1.81372%2016.5443%202.3172%2018.4756%203.19464%2020.1954L7.39501%2017.0095Z'%20fill='%23FBBC05'/%3e%3cpath%20d='M14.7594%206.7183C17.1904%206.7183%2018.8302%207.74739%2019.7653%208.60738L23.4191%205.11125C21.1751%203.06716%2018.2549%201.8125%2014.7594%201.8125C9.69583%201.8125%205.3228%204.66012%203.19385%208.80467L7.37985%2011.9907C8.43004%208.93159%2011.3358%206.7183%2014.7594%206.7183Z'%20fill='%23EB4335'/%3e%3c/svg%3e"
              alt="Google"
              className="w-5 sm:w-6 h-5 sm:h-6"
            />
            <span>Sign in with Google</span>
          </button>
          <div className="text-center mt-5 text-sm">
            <p className="text-[#6B7280]">
              Don't have an account?{" "}
              <Link
                to="/auth/register"
                className="text-[#9013fe] font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
          {loginError && (
            <p className="text-red-500 text-sm mb-3">{loginError}</p>
          )}
        </div>

        {/* <button
          onClick={signInWithGoogle}
          className="w-full py-3 rounded-md bg-black text-white hover:opacity-90 transition"
        >
          Sign in with google
        </button> */}
      </div>
    </div>
  );
};

export default Login;
