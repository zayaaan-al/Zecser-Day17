import { NavLink, useLocation } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {
  const location = useLocation();
  const isEmployer = location.pathname.startsWith("/employer");

  const employerMenu = [
    { name: "Overview", path: "/employer" },
    { name: "Post Job", path: "/employer/post-job" },
    { name: "Applicants", path: "/employer/applicants" },
  ];

  const candidateMenu = [
    { name: "Overview", path: "/candidate" },
    { name: "Applied Jobs", path: "/candidate/applied" },
    { name: "Profile", path: "/candidate/profile" },
  ];

  const menu = isEmployer ? employerMenu : candidateMenu;

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static z-50 top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="p-6 text-xl font-bold border-b">
          JobPortal
        </div>

        <nav className="p-4 space-y-2">
          {menu.map((item) => (
            <NavLink
  key={item.name}
  to={item.path}
  end={item.path === "/employer" || item.path === "/candidate"}
  className={({ isActive }) =>
    `block px-4 py-2 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "hover:bg-gray-100"
    }`
  }
>
  {item.name}
</NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}