import React from "react";
import styles from "./Videos.module.css";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const Videos = () => {
  const { keyword } = useParams();
  const {
    isLoading,
    error,
    data: videos,
  } = useQuery(
    // 캐시 키, 어떻게 사용할건지 사용할 함수 매개변수
    ["videos", keyword],
    async () => {
      return fetch(`/videos/${keyword ? "search" : "popular"}.json`).then(
        (res) => res.json().then((data) => data.items)
      );
    }
  );
  return (
    <section>
      Videos {keyword}
      {isLoading && <p>Loadign...</p>}
      {error && <p>Wrong</p>}
      <ul>
        {videos &&
          videos.map((data) => <VideoCard key={data.id} video={data} />)}
      </ul>
    </section>
  );
};

export default Videos;
