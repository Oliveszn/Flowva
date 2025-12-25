import type { Session } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabaseClient";

type LayoutProps = {
  session: Session;
};

const DashboardLayout = ({ session }: LayoutProps) => {
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
  };
  return (
    <div>
      <h2>Welcome {session?.user?.email}</h2>

      <button className="bg-red-500 text-black" onClick={signOut}>
        Sign out
      </button>
    </div>
  );
};

export default DashboardLayout;
