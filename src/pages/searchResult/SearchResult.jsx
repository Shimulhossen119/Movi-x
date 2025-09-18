import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import "./style.scss";
//import { InfiniteScroll  } from "react-infinite-scroll-component";
import { fetchDataFromApi } from '../../utils/api';
//import MovieCard from "../../components/movieCard/MovieCard";
//import noResults from "../../assets/no-results.png";
//import ContentWrapper from '../../components/contentWrapper/ContentWrapper';
//import Spinner from '../../components/spinner/Spinner';


const SearchResult = () => {
  const [data, setData] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [loading, setLoading] = useState(false);
  const {query} = useParams();

  const fetchInitialData = () =>{
    setLoading(true)
    fetchDataFromApi(`/search/multi?query=${query}&page=${pageNum}`).then((res)=>{
      setData(res)
      setPageNum((prev)=> prev + 1);
      setLoading(false)
    })
  }
  
  const fetchNextPageData = () =>{
    fetchDataFromApi(`/search/multi?query=${query}&page=${pageNum}`).then((res)=>{
      if(data?.results){
        setData({
          ...data, results: [...data?.results, ...res.results]
        })
      }else{
        setData(res)
      }
      setPageNum((prev)=> prev + 1);
    })
  }
  useEffect(()=>{
    fetchInitialData()
  },[query])
  return (
    <div className="searchResultsPage">
      
    </div>
  )
}

export default SearchResult
