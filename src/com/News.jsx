import { useEffect, useState } from "react";

function News() {
  const API_KEY = import.meta.env.VITE_APIKEY;
  const [news, setNews] = useState([]);

  const getNews = async (category) => {
    let response = await fetch(
      `https://gnews.io/api/v4/top-headlines?category=${category}&lang=ko&apikey=${API_KEY}`,
    );
    let data = await response.json();
    // console.log(data.articles);
    setNews(data.articles || []);
  };

  useEffect(() => {
    getNews(`general`);
  }, []);

  const getNews2 = async (search) => {
    let response = await fetch(
      `https://gnews.io/api/v4/search?q=${search}&lang=ko&apikey=${API_KEY}`,
    );
    let data = await response.json();
    setNews(data.articles || []);
  };

  return (
    <>
      <h2>오늘의 뉴스</h2>
      <div>
        <button
          onClick={() => {
            getNews(`general`);
          }}
        >
          전체
        </button>
        <button
          onClick={() => {
            getNews(`business`);
          }}
        >
          경제
        </button>
        <button
          onClick={() => {
            getNews(`technology`);
          }}
        >
          기술
        </button>
        <button
          onClick={() => {
            getNews(`entertainment`);
          }}
        >
          연예
        </button>
        <button
          onClick={() => {
            getNews(`sports`);
          }}
        >
          스포츠
        </button>
      </div>
      <ul>
        {news.map((item) => {
          return (
            <li>
              <p>{item.title}</p>

              <p>{item.description}</p>

              <img src={item.image} />
              <p>{item.source.name}</p>
              <a href={item.url} target="_blank">
                자세히보기
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default News;
