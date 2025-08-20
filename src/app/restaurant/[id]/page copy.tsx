// 서버 컴포넌트 버전
import Link from "next/link";
import type { restaurant } from "@/types/restaurant";
import { supabase } from "@/lib/supabase/client";


export default async function PlaceDetails({
    params,
}: {
    params: { uc_seq: string };
}) {

    const {uc_seq} = await params;
    // data 에서 tm 한번 더 읽기
   const{data:details, error} = await supabase
    .from('restaurants')
    .select('*')
    .eq('uc_seq', uc_seq)
    .single<restaurant>();
    
console.log(uc_seq,details)
    return (
        <div className="w-[90%] h-screen relative overflow-x-auto flex flex-col justify-center items-center">
            <div className="w-full flex justify-between items-center mb-5">
                <h1 className="text-xl text-gray-700 font-bold">상세정보</h1>
            </div>
            { details &&
            <div className="w-full  flex flex-col justify-center items-center">
            <img src={details?.main_img_thumb}
                         alt={details?.main_title}
                         className="w-7/10 object-cover rounded-md mb-4 justify-center "
                         layout="responsive" />
            <table className="w-[70%] text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    
                    <tr>
                        <th scope="col" className="px-6 py-3 text-xl whitespace-nowrap">
                            {details.main_title}
                        </th>
                        <th scope="col" className="px-6 py-3">
                        
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            주소
                        </th>
                    
                        <td className="px-6 py-4">
                            {details.addr1}
                        </td>
                    </tr>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            전화번호
                        </th>
                        <td className="px-6 py-4">
                            {details.cntct_tel}
                        </td>
                    </tr>
                    <tr className="bg-white dark:bg-gray-800">
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            대표메뉴
                        </th>
                        <td className="px-6 py-4">
                            {details.rprsntv_menu}
                        </td>
                    </tr>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            영업시간
                        </th>
                        <td className="px-6 py-4">
                            {details.usage_day_week_and_time}
                        </td>
                    </tr>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            상세설명
                        </th>
                        <td className="px-6 py-4">
                            {details.itemcntnts}
                        </td>
                    </tr>
                </tbody>
            </table>
            </div>
}
        </div>
    );
}