import React, { useEffect, useState } from "react";
import { FaYoutube } from "react-icons/fa6";
import { IoSearchOutline } from "react-icons/io5";
import { FaMoon } from "react-icons/fa";
import styles from "./SearchHeader.module.css";
import { useNavigate, useParams } from "react-router-dom";

const SearchHeader = () => {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const { keyword } = useParams();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/videos/${text}`);
  };

  useEffect(() => {
    keyword ? setText(keyword) : setText("");
  }, [keyword]);
  return (
    <header className={styles.header}>
      <div className={styles.header_inner}>
        <button onClick={() => navigate("/")} className={styles.logo}>
          <FaYoutube className={styles.ico} />
          <span>Youtube</span>
        </button>
        <div className={styles.search_box}>
          <input
            type="text"
            placeholder="Search"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <form onSubmit={handleSubmit}>
            <button className={styles.searchBtn}>
              <IoSearchOutline />
            </button>
          </form>
        </div>
        <button className={styles.modeBtn}>
          <FaMoon />
        </button>
      </div>
    </header>
  );
};

export default SearchHeader;
