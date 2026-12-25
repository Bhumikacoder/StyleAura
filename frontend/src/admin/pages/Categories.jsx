
import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import CategoriesOverview from "../components/CategoriesOverview";

function Categories() {
  const [categories, setCategories] = useState([]);

  
const fetchCategories = async () => {
    const defaultCategories = [
        {
            name: "Ethnic Wear",
            description: "Explore our ethnic wear collection",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85"
        },
        {
            name: "Western Wear",
            description: "Explore our western wear collection",
            image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85"
        },
        {
            name: "Casual Wear",
            description: "Explore our casual wear collection",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85"
        },
        {
            name: "Accessories",
            description: "Explore our accessories collection",
            image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85"
        }
    ];

    try {
        let res = await fetch("https://styleaura-backend-flqa.onrender.com/api/categories", {
            credentials: "include"
        });

        let data = await res.json();
        let existingCategories = data.categories || [];

        for (const item of defaultCategories) {
            const exists = existingCategories.some(
                (category) =>
                    category.name.toLowerCase() === item.name.toLowerCase()
            );

            if (!exists) {
                await fetch("https://styleaura-backend-flqa.onrender.com/api/categories/add", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(item)
                });
            }
        }

        res = await fetch("https://styleaura-backend-flqa.onrender.com/api/categories", {
            credentials: "include"
        });

        data = await res.json();
        setCategories(data.categories || []);

    } catch (error) {
        console.log(error);
    }
};


  useEffect(() => {
    fetchCategories();
  }, []);

  const saveCategory = async (category, editId) => {
    try {
      const url = editId
        ? `https://styleaura-backend-flqa.onrender.com/api/categories/${editId}`
        : "https://styleaura-backend-flqa.onrender.com/api/categories/add";

      const res = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(category)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong");
        return false;
      }

      alert(data.message);
      fetchCategories();
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      const res = await fetch(`https://styleaura-backend-flqa.onrender.com/api/categories/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      alert(data.message);
      fetchCategories();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="d-flex">
      <AdminSidebar />

      <div className="flex-grow-1">
        <CategoriesOverview
          categories={categories}
          onSaveCategory={saveCategory}
          onDeleteCategory={deleteCategory}
        />
      </div>
    </div>
  );
}

export default Categories;
