import { Link, Outlet } from "react-router";

export function Layout() {
  return (
    <div className="flex-col h-screen items-center justify-center bg-slate-900">
      <nav className="text-white p-4">
        <Link className="m-4 hover:text-sky-400 transition-colors" to='/'>Home</Link>
        <Link className="m-4 hover:text-sky-400 transition-colors" to='/exec-dashboard'>Exec Dashboard</Link>
        <Link className="m-4 hover:text-sky-400 transition-colors" to='/cust-dashboard'>Cust Dashboard</Link>
        <Link className="m-4 hover:text-sky-400 transition-colors" to='/sign-up'>Sign Up</Link>
        <Link className="m-4 hover:text-sky-400 transition-colors" to='/login'>Login</Link>
        {/* TODO: Predefined tailwind classes css file? */}
      </nav>

      <main className="text-white m-4 p-4">
            <Outlet />
      </main>

      {/* <footer className="text-4xl font-bold text-sky-400">Footer</footer> */}
    </div>
  );
}
