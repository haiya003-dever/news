import { useEffect, useState } from "react";

function News() {
  // console.log(API_KEY)
  const [news, setNews] = useState([]);
  // const [search, setSearch] = useState("");
  const [color, setColor] = useState("general");
  // const getNews = async (category) => {
  //   const response = await fetch(
  //     `https://gnews.io/api/v4/top-headlines?category=${category}&lang=ko&apikey=${API_KEY}`,
  //   );

  //   const data = await response.json();
  //   console.log(data);
  //   // setNewsList(data.articles);
  //   if (response.ok) {
  //     setNews(data.articles || []);
  //   } else {
  //     console.log("API 오류:", data.errors);
  //   }
  // };
  const getNews = async (category) => {
    const response = await fetch(`/api/news?category=${category}`);

    const data = await response.json();

    if (response.ok) {
      setNews(data.articles || []);
    } else {
      console.log(data);
    }
  };
  // const getNews2 = async (search) => {
  //   let response = await fetch(
  //     `https://gnews.io/api/v4/search?q=${search}&lang=ko&apikey=${API_KEY}`,
  //   );
  //   let data = await response.json();

  //   console.log("검색 응답:", data);
  //   console.log("상태 코드:", response.status);
  //   setNews(data.articles || []);
  // };

  useEffect(() => {
    getNews(`general`);
  }, []);

  return (
    <>
      <h2 className="title">오늘의 주요 뉴스</h2>
      <div className="buttonall">
        <button
          className={color == "general" ? "on" : "off"}
          onClick={() => {
            getNews("general");
            setColor("general");
          }}
        >
          전체
        </button>
        <button
          className={color == "business" ? "on" : "off"}
          onClick={() => {
            getNews("business");
            setColor("business");
          }}
        >
          경제
        </button>
        <button
          className={color == "technology" ? "on" : "off"}
          onClick={() => {
            getNews("technology");
            setColor("technology");
          }}
        >
          기술
        </button>
        <button
          className={color == "entertainment" ? "on" : "off"}
          onClick={() => {
            getNews("entertainment");
            setColor("entertainment");
          }}
        >
          연예
        </button>
        <button
          className={color == "sports" ? "on" : "off"}
          onClick={() => {
            getNews("sports");
            setColor("sports");
          }}
        >
          스포츠
        </button>
      </div>
      {/* <div className="search">
        <input
          type="text"
          placeholder="검색어를 입력해주세요"
          value={search}
          onChange={(e) => {
            return setSearch(e.target.value);
          }}
        ></input>
        <button
          onClick={() => {
            getNews2(search);
          }}
        >
          검색
        </button>
      </div> */}
      <div>
        <div className="newsList">
          {news.map((item, index) => (
            <div key={index} className="card">
              <a href={item.url} target="_blank">
                <img src={item.image} alt="" />
                <p>{item.source.name}</p>
                <h3>{item.title}</h3>
                <p>
                  {item.description.length > 100
                    ? item.description.slice(0, 100) + "..."
                    : item.description}
                </p>
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default News;
