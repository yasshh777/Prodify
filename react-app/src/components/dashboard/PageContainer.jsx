import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PageContainer() {
  const [pages, setPages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPages = localStorage.getItem("pages");
    if (storedPages) {
      setPages(JSON.parse(storedPages));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("pages", JSON.stringify(pages));
  }, [pages]);

  const onButton = () => {
    const newPage = {
      id: Date.now(),
      text: `Page ${pages.length + 1}`,
    };
    setPages((prev) => [newPage, ...prev]);
  };

  const goToPage = (id) => {
    navigate(`/dashboard/page/${id}`);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation(); // prevents triggering `goToPage`
    const updatedPages = pages.filter((page) => page.id !== id);
    setPages(updatedPages);
  };

  return (
    <div className="shadow-xl rounded-lg mt-5 min-w-fit p-5">
      <div className="flex justify-center">
        <h1 className="text-primary-700 font-brand font-bold text-2xl">Plan & Rate Dashboard</h1>
      </div>

      <div className="flex justify-between">
        <h1 className="text-primary-700 font-brand font-bold text-lg">
          Your Pages
        </h1>
        <button
          className="bg-primary-700 text-white font-brand text-lg px-4 rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
          onClick={onButton}
        >
          Add
        </button>
      </div>

      <div className="mt-5 h-[70vh] overflow-y-auto">
        {pages.map((page) => (
          <div
            key={page.id}
            onClick={() => goToPage(page.id)}
            className="group cursor-pointer relative text-primary-700 font-brand font-semibold bg-gradient-to-r from-primary-bgFrom to-primary-bgTo rounded-lg p-3 pl-7 mt-5 hover:scale-100 transition-transform duration-300"
          >
            {page.text}
            {/* Delete Button on Hover */}
            <button
              onClick={(e) => handleDelete(page.id, e)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-600 hover:text-primary-800 hidden group-hover:block font-brand text-xl"
              title="Delete Page"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
