import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import AuthLayout from "./components/auth/Layout";
import Login from "./pages/auth/Login";
import DashboardLayout from "./pages/Dashboard/Layout";
import Register from "./pages/auth/Register";
import Rewards from "./pages/Dashboard/Rewards";

function App() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);

      if (!session?.user) return;

      const user = session.user;

      const { error } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", user.id)
        .single();

      if (error?.code === "PGRST116") {
        await supabase.from("profiles").insert({
          id: user.id,
          email: user.email,
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  console.log(session?.user);

  // if (!session) {
  //   return (
  //     <>
  //       {/* <Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />; */}
  //       {/* <button onClick={signUp}>Sign in with Google</button>
  //        */}
  //       <Routes>
  //         <Route path="/" element={<Navigate to="/auth/login" replace />} />

  //         <Route path="/auth" element={<AuthLayout />}>
  //           <Route path="register" element={<Register />} />
  //           <Route path="login" element={<Login />} />
  //         </Route>
  //       </Routes>
  //     </>
  //   );
  // }

  return (
    <>
      {/* <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route
          path="/dashboard"
          element={<DashboardLayout session={session} />}
        />
      </Routes> */}
      <Routes>
        {/* Redirect root */}
        <Route
          path="/"
          element={
            session ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/auth/login" replace />
            )
          }
        />

        {/* Auth routes */}
        <Route
          path="/auth"
          element={
            session ? <Navigate to="/dashboard" replace /> : <AuthLayout />
          }
        >
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            session ? (
              <DashboardLayout session={session}>
                <Outlet />
              </DashboardLayout>
            ) : (
              <Navigate to="/auth/login" replace />
            )
          }
        >
          <Route path="rewards" element={<Rewards />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
