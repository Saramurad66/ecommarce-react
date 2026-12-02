import Image from "next/image";
import FeaturdProducts from "./_components/FeaturdProducts/FeaturdProducts";
import Slider from "./_components/Slidder/Slider";
import img1 from "../assets/images/19b048dcec278f9d9c89514b670e0d9f8909f6dc.png";
import img2 from "../assets/images/19b048dcec278f9d9c89514b670e0d9f8909f6dc - Copy.png";
import img3 from "../assets/images/19b048dcec278f9d9c89514b670e0d9f8909f6dc (1).png";

import { lazy, Suspense } from "react";

const LazyHomeCategory = lazy(
  () => import("./_components/HomeCategory/HomeCategory"),
);
export default function Home() {
  return (
    <>
      <Slider listOfImages={[img1.src, img2.src, img3.src]} />
{/* call api categories */}
      <Suspense>
        <LazyHomeCategory />
      </Suspense>
      {/* call api products */}
      <FeaturdProducts />
    </>
  );
}
