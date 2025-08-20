import Link from 'next/link';

type CardProps = {
  place: {
    uc_seq: number;
    main_title?: string;
    main_img_thumb: string;
    addr1?: string;
    cntct_tel?: string;
    itemcntnts?: string;
  };
}

export default function RestaurantCard({ place }: CardProps) {
  const title = place.main_title || '이름 없음';
  const description = place.itemcntnts || '설명이 없습니다.';
  // const address = place.ADDR1 || '주소 정보 없음';

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
          <img
          src={place.main_img_thumb}
          alt={place.main_title}
          className="w-full h-full object-cover rounded-md mb-4"/>
      <h2 className="text-lg font-semibold text-gray-800 mb-2">
        <Link href={`/restaurant/${place.uc_seq}`}>{title}</Link>
      </h2>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      {/* <p className="text-md font-bold text-gray-600">{address}</p> */}
    </div>
  );
}
