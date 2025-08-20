'use client'

import {supabase} from '@/lib/supabase/client'
import type { restaurant } from '@/type/restaurant';
import {useState, useEffect} from 'react';
import RestaurantCard from '@/components/restaurantCard';

const PAGE_SIZE = 8;

export default function Home() {
  const [restaurants, setRestaurants] = useState<restaurant[]>([]);

  //offset, isloading, hasmore
  const [offset, setOffset] = useState(0);
  const [isloading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const initData = async () =>{
    if(!hasMore) return;

    //데이터 가져올때까지 true
    setIsLoading(true);

    const {data} = await supabase
    .from('restaurants')
    .select('*')
    .order('main_title',{ ascending: true })
    .range(0, PAGE_SIZE -1);
    console.log(data)
    if (data){
      // 이전데이터 = prev
      setRestaurants(data);  
      setOffset(PAGE_SIZE);
      if(data.length < PAGE_SIZE){
        setHasMore(false);
      }
  } else {
    setHasMore(false);
  }
  setIsLoading(false);
  };

  useEffect(()=>{
    initData();
  },[])

  return (
   <div className="w-9/10 h-screen flex flex-col items-center justify-center">
      <div className="w-full h-screen grid grid-cols-4 gap-3">
        {
          restaurants && restaurants.map((place) =>(
            <RestaurantCard key={place.uc_seq} place={place}/>))
        }
      </div>
        {/* 로딩중 */}
        {/* {
          hasMore && (
            <div>
            </div>
          )
        }

        {
          !hasMore && restaurants.length > 0 && {
            <p></p>
          }
        } */}

    </div>
  );
}
