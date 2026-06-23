import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StudentService from "../services/StudentService";
import ApiService from "../services/ApiService";
import "../styles/SubmitProject.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const SubmitProject = () => {
const navigate = useNavigate();

const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [file, setFile] = useState(null);

const [tags, setTags] = useState([]);
const [selectedTags, setSelectedTags] = useState([]);

const [categories, setCategories] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("");

const [isTeamProject, setIsTeamProject] = useState(false);
const [teamMembers, setTeamMembers] = useState([""]);

useEffect(() => {
loadTags();
loadCategories();
}, []);

const loadTags = async () => {
try {
const res = await ApiService.getAllTags();
setTags(res.data);
} catch (error) {
console.error("Failed to load tags", error);
}
};

const loadCategories = async () => {
try {
const res = await StudentService.getAllCategories();
setCategories(res.data);
} catch (error) {
console.error("Failed to load categories", error);
setCategories([]);
}
};

const handleTagChange = (e) => {
const values = Array.from(
e.target.selectedOptions,
(option) => option.value
);


setSelectedTags(values);


};

const handleTeamChange = (index, value) => {
const updated = [...teamMembers];
updated[index] = value;
setTeamMembers(updated);
};

const addTeamMember = () => {
setTeamMembers([...teamMembers, ""]);
};

const removeTeamMember = (index) => {
setTeamMembers(teamMembers.filter((_, i) => i !== index));
};

const handleSubmit = async (e) => {
e.preventDefault();


const studentId = localStorage.getItem("studentId");

if (!studentId) {
  alert("Student not logged in");
  navigate("/login");
  return;
}

if (!selectedCategory) {
  alert("Please select a category");
  return;
}

const selectedCategoryObj = categories.find(
  (c) => String(c.categoryId) === String(selectedCategory)
);

const formData = new FormData();

formData.append("projectTitle", title);
formData.append("description", description);

formData.append(
  "categoryName",
  selectedCategoryObj?.categoryName || ""
);

formData.append(
  "categoryDes",
  selectedCategoryObj?.categoryDescription || ""
);

formData.append(
  "tagIds",
  JSON.stringify(selectedTags.map(Number))
);

formData.append(
  "isTeamProject",
  isTeamProject
);

formData.append(
  "teamMembers",
  JSON.stringify(
    teamMembers.filter(
      (member) => member.trim() !== ""
    )
  )
);

if (file) {
  formData.append("file", file);
}

try {
  await StudentService.submitProject(
    studentId,
    formData
  );

  alert("Project submitted successfully");

  navigate("/studentDashboard");
} catch (error) {
  console.error("Submit failed", error);

  alert(
    error?.response?.data?.message ||
    "Failed to submit project"
  );
}


};

const currentCategory = categories.find(
(c) => String(c.categoryId) === String(selectedCategory)
);

return (
   <div className="student-dashboard">
    <Sidebar />

    <div className="student-dashboard-content">
      <Header title="Submit Project Proposal" />
 

<div className="submit-project-container"> <div className="submit-project-card">


    <h2 className="submit-title">
      Submit Project Proposal
    </h2>

    <form
      onSubmit={handleSubmit}
      className="submit-form-grid"
    >
      <div className="form-column">

        <label>Project Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          required
        />

        <label>Project Category</label>
        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
          required
        >
          <option value="">
            Select Category
          </option>

          {categories.map((category) => (
            <option
              key={category.categoryId}
              value={category.categoryId}
            >
              {category.categoryName}
            </option>
          ))}
        </select>

        <label>Select Tags</label>
        <select
          multiple
          value={selectedTags}
          onChange={handleTagChange}
          className="tag-select"
        >
          {tags.map((tag) => (
            <option
              key={tag.tagId}
              value={tag.tagId}
            >
              {tag.tagName}
            </option>
          ))}
        </select>

        <div className="team-option">
          <input
            type="checkbox"
            id="teamProject"
            checked={isTeamProject}
            onChange={(e) =>
              setIsTeamProject(
                e.target.checked
              )
            }
          />

          <label htmlFor="teamProject">
            This is a Team Project
          </label>
        </div>

        {isTeamProject && (
          <div className="team-members-section">

            <h4>Team Members</h4>

            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="team-member-row"
              >
                <input
                  type="email"
                  placeholder="Enter teammate email"
                  value={member}
                  onChange={(e) =>
                    handleTeamChange(
                      index,
                      e.target.value
                    )
                  }
                />

                {index > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeTeamMember(index)
                    }
                  >
                    ❌
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addTeamMember}
            >
              ➕ Add Member
            </button>

          </div>
        )}
      </div>

      <div className="form-column">

        <label>Description</label>

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          required
        />

        <label>Category Description</label>

        <textarea
          readOnly
          value={
            currentCategory
              ?.categoryDescription || ""
          }
        />

        <label>Upload File</label>

        <input
          type="file"
          accept=".pdf,.zip,.rar"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

      </div>
      <button
  type="button"
  className="submit-btn"
  onClick={handleSubmit}
>
  🚀 Submit Project
</button>
    </form>

    
    </div>

  </div>
 </div>
      </div>


);
};

export default SubmitProject;
