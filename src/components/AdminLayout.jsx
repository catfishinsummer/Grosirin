import AdminSidebar from '../components/AdminSidebar';

const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content bg-light">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
