import React from "react";

interface Props {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: Props) => {
  return (
    <div className="flex ">
      <div>
        <aside className="w-64 bg-gray-200 p-4 mt-1">Admin layout</aside>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default AdminLayout;
