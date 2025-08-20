'use client'
import { supabase } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import type { restaurant } from "@/types/restaurant";
import RestaurantCard from "@/components/restaurantCard";

const PAGE_SIZE = 8;

export default function Home() {

  const [restaurants, setRestaurants] = useState<restaurant[]>([]);

  //페이징
  const [offset, setOffset] = useState(0);

  //로딩중
  const [isLoading, setIsLoading] = useState(false);

  //더보기
  const [hasMore, setHasMore] = useState(true);

  //첫로딩 시 데이터
  const initData = async () => {
    if (!hasMore) return;
    setIsLoading(true);

    const { data } = await supabase
      .from('restaurants')
      .select('*')
      //정렬기준 오름차순
      .order('main_title', { ascending: true })
      //8개만 랜더링
      .range(0, PAGE_SIZE -1)

      console.log(data)

      if(data) {
       setRestaurants(data)
       setOffset(PAGE_SIZE)
       if(data.length < PAGE_SIZE){
        setHasMore(false);
       }
      } else {
        setHasMore(false);
      } 
      setIsLoading(false);
    };

  //더보기 클릭시 데이터
  const getData = async () => {
    if(!hasMore) return;
    setIsLoading(true);

    const {data} = await supabase
      .from('restaurants')
      .select('*')
      .order('main_title', { ascending: true })
      .range(offset, offset + PAGE_SIZE -1);

    if(data) {
      setRestaurants(prev => [...prev, ...data]);
      setOffset(prev => prev + PAGE_SIZE);
      if(data.length < PAGE_SIZE) {
        setHasMore(false);
      } 
    }else {
        setHasMore(false);
      }
      setIsLoading(false);
  };

  useEffect(()=>{
    initData();
  },[]);

  return (
    <div className="items-center justify-center flex flex-col w-full h-full">
      <div className="justify-center items-center w-9/10 grid grid-cols-4 mt-15 gap-4 mb-15">
      {
        restaurants && restaurants.map((place:restaurant)=>(<RestaurantCard key={place.uc_seq} restaurant={place}/>))
      }
      </div>

      {
        hasMore && (
          <div className="justify-center mt-2">
            <button className="rounded-xl bg-blue-400 hover:bg-blue-600 text-white font-bold p-2 mb-2"
                    onClick={getData}
                    //로딩시 버튼 비활성화
                    disabled={isLoading}>
                    {isLoading ? '로딩중~~' : '더보기'}
            </button>
          </div>)
      }

      {
        !hasMore && restaurants.length > 0 && (
          <p className="text-center text-gray-600 mt-2">텅~~</p>)
      }

    </div>
  );
}