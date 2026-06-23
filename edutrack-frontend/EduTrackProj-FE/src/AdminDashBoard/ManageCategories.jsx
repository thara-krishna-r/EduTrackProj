import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ApiService from "../services/ApiService";
import "../styles/Dashboard.css";

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);

  const [newCategory, setNewCategory] = useState({
    categoryName: "",
    categoryDescription: "",
  });

  const [editingId, setEditingId] = useState(null);

  const loadCategories = async () => {
    try {
      const res = await ApiService.getAllCategories();
      setCategories(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load categories");
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleChange = (e) => {
    setNewCategory({
      ...newCategory,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (
      !newCategory.categoryName ||
      !newCategory.categoryDescription
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editingId) {
        await ApiService.updateCategory(
          editingId,
          newCategory
        );

        alert("Category updated successfully");
      } else {
        await ApiService.addCategory(
          newCategory
        );

        alert("Category added successfully");
      }

      setNewCategory({
        categoryName: "",
        categoryDescription: "",
      });

      setEditingId(null);

      loadCategories();
    } catch (error) {
      console.error(error);
      alert("Operation failed");
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.categoryId);

    setNewCategory({
      categoryName: category.categoryName,
      categoryDescription:
        category.categoryDescription,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await ApiService.deleteCategory(id);

      alert("Category deleted");

      loadCategories();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  const handleCancel = () => {
    setEditingId(null);

    setNewCategory({
      categoryName: "",
      categoryDescription: "",
    });
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="admin-dashboard-content">
        <Header title="Manage Categories" />

        <div className="dashboard-body">
          <h2 className="dashboard-title">
            Project Categories
          </h2>

          <form
            className="edit-user-form"
            onSubmit={handleSave}
          >
            <label>Category Name</label>

            <input
              type="text"
              name="categoryName"
              value={newCategory.categoryName}
              onChange={handleChange}
              required
            />

            <label>Description</label>

            <textarea
              rows="4"
              name="categoryDescription"
              value={
                newCategory.categoryDescription
              }
              onChange={handleChange}
              required
            />

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px",
              }}
            >
              <button
                type="submit"
                className="save-btn"
              >
                {editingId
                  ? "Update Category"
                  : "Add Category"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="delete-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <br />

          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Created</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <tr key={cat.categoryId}>
                      <td>{cat.categoryId}</td>

                      <td>
                        {cat.categoryName}
                      </td>

                      <td>
                        {cat.categoryDescription}
                      </td>

                      <td>
                        {cat.createdAt
                          ? new Date(
                              cat.createdAt
                            ).toLocaleString()
                          : "-"}
                      </td>

                      <td>
                        {cat.updatedAt
                          ? new Date(
                              cat.updatedAt
                            ).toLocaleString()
                          : "-"}
                      </td>

                      <td>
                        <button
                          className="edit-btn"
                          onClick={() =>
                            handleEdit(cat)
                          }
                        >
                          Edit
                        </button>

                        {" "}

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(
                              cat.categoryId
                            )
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      style={{
                        textAlign: "center",
                      }}
                    >
                      No categories found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;