import { SidebarTrigger } from "../ui/sidebar";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-4 py-3 shadow-md bg-white">
      <SidebarTrigger />
      <div className="flex flex-1 justify-end items-center gap-8">
        Good afternoon
      </div>
    </header>
  );
};

export default Header;
