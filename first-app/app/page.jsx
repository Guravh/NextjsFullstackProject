import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <section className="hero hero flex items-center pl-50">
        <div className="hero-text flex flex-col gap-8 w-fit p-12">
          <span className="text-2xl w-fit bg-red-500 text-white">
            Best Prices
          </span>
          <span className="text-5xl tracking-[1px] font-bold">
            Incredible Prices <br />
            on All Your <br />
            Favorite Items
          </span>
          <span className="text-[1.2rem]">
            Get more for less on selected brands
          </span>

          <Link
            className="w-fit bg-[#751FE1] py-[0.7rem] px-16 text-white text-[20px] rounded-[32px]"
            href={"/shop"}
          >
            Shop Now
          </Link>
        </div>
      </section>
      <section className="deals flex p-12 justify-center gap-16">
        <div className="mobile-deals">
          <div className="mobile-text flex flex-col p-24">
            <span className="text-white text-3xl">Holiday Deals</span>
            <br />
            <span className="text-white text-5xl">
              Up to <br />
              30% off
            </span>
            <br />
            <span className="text-white text-xl">
              Selected Smartphone Brands{" "}
            </span>
            <br />
            <Link
              className="w-fit bg-[white] py-[0.7rem] px-12 text-black text-[20px] rounded-[32px]"
              href={"/shop"}
            >
              Shop
            </Link>
          </div>
        </div>
        <div className="headphones-deals">
          <div className="headphones-text flex flex-col p-24">
            <span className="text-white text-3xl">Just In</span>
            <br />
            <span className="text-white text-5xl">
              Take Your Sound <br />
              Anywhere
            </span>
            <br />
            <span className="text-white text-xl">Top Headphone Brands</span>
            <br />
            <Link
              className="w-fit bg-[white] py-[0.7rem] px-12 text-black text-[20px] rounded-[32px]"
              href={"/shop"}
            >
              Shop
            </Link>
          </div>
        </div>
      </section>
      <section className=" bg-white features-main flex items-center justify-center p-5">
        <div className="features p-10 shadow-2xl shadow-[0_0px_10px_rgba(0,0,0,0.3)] flex justify-center gap-[15rem]">
          <div className="ft flex gap-4 items-center">
            <Image
              src={"/assets/Scooter.png"}
              alt="Scooter icon"
              width={100}
              height={100}
            />
            <span className="text-xl font-medium">
              Curb-side <br />
              pickup
            </span>
          </div>
          <div className="ft flex gap-4 items-center">
            <Image
              src={"/assets/Package.png"}
              alt="Scooter icon"
              width={100}
              height={100}
            />
            <span className="text-xl font-medium">
              Free shipping on
              <br />
              orders over $50
            </span>
          </div>
          <div className="ft flex gap-4 items-center">
            <Image
              src={"/assets/LowPrice.png"}
              alt="Scooter icon"
              width={100}
              height={100}
            />
            <span className="text-xl font-medium">
              Low prices <br />
              guaranteed
            </span>
          </div>
          <div className="ft flex gap-4 items-center">
            <Image
              src={"/assets/Clock.png"}
              alt="Scooter icon"
              width={70}
              height={70}
            />
            <span className="text-xl font-medium">
              Available to <br />
              you 24/7
            </span>
          </div>
        </div>
      </section>
      <section className="best-sellers">
        <h3>Best Sellers</h3>
        {/* crousel */}
        <Link href={"/shop"}>View All</Link>
      </section>
      <section className="categories py-8 px-28 bg-white">
        <div className="cat-main shadow-2xl shadow-[0_0px_10px_rgba(0,0,0,0.3)] flex flex-col text-center">
          <h2 className="pt-15 text-4xl font-semibold">Shop by Categories</h2>
        <div className="cat-container grid grid-cols-5 p-15 gap-15">
          <div className="card w-full flex flex-col items-center justify-center gap-5">
            <div className="cat-image-1 rounded-full"></div>
            <p>Computers</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-2 rounded-full"></div>
            <p>Mobile</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-3 rounded-full"></div>
            <p>Drones & Cameras</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-4 rounded-full"></div>
            <p>Sale</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-5 rounded-full"></div>
            <p>Tablets</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-6 rounded-full"></div>
            <p>Best Sellers</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-7 rounded-full"></div>
            <p>T.V and Home Cinema</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-8 rounded-full"></div>
            <p>Wearable Tech</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-9 rounded-full"></div>
            <p>Speakers</p>
          </div>
          <div className="card w-full flex flex-col items-center justify-center gap-5 ">
            <div className="cat-image-10 rounded-full"></div>
            <p>HeadPhones</p>
          </div>
        </div>
        </div>
      </section>
      <section className="best-price py-12 px-28">
        <div className="best-price-container shadow-2xl shadow-[0_0px_10px_rgba(0,0,0,0.3)] flex justify-center gap-10 items-center p-8">
        <div className="best-price-image"></div>
        <div className="best-price-text flex flex-col gap-4">
          <span className="text-2xl font-medium">Save Up to</span>
          <span className="text-7xl font-bold">$150</span>
          <span className="text-2xl font-medium">
            on selected laptop <br />& tablets brands
          </span>
          <span className="pt-2 pb-8">Terms and conditions apply</span>

          <Link className="w-fit bg-[#751FE1] py-[0.7rem] px-12 text-white text-[20px] rounded-[32px]" href={"/shop"}>Shop</Link>
        </div>
        </div>
      </section>
      <section className="brands py-12 px-28 text-center">
        <div className="brands-container flex flex-col shadow-2xl shadow-[0_0px_10px_rgba(0,0,0,0.3)] gap-20 p-10 pb-20">
        <h2 className="text-4xl font-semibold">Brands</h2>
        <div className="brand flex items-center justify-center">
          <Image className='h-[150px] w-full border border-[#959393]' src={'/assets/Brands-1.avif'}
          height={100}
          width={100}
          alt="brand"
          />
           <Image className='h-[150px] w-full border border-[#959393]' src={'/assets/Brands-2.avif'}
          height={100}
          width={100}
          alt="brand"
          />
        
           <Image className='h-[150px] w-full border border-[#959393]' src={'/assets/Brands-3.avif'}
          height={100}
          width={100}
          alt="brand"
          />
        
           <Image className='h-[150px] w-full border border-[#959393]' src={'/assets/Brands-4.avif'}
          height={100}
          width={100}
          alt="brand"
          />
        
           <Image className='h-[150px] w-full border border-[#959393]' src={'/assets/Brands-5.avif'}
          height={100}
          width={100}
          alt="brand"
          />
        
        </div>
        </div>
      </section>
      <section className="News-letter py-12 px-28">
        <div className="letter-container p-3">
        <div className="Newsletter-title flex flex-col items-center bg-[#751fff] p-8">
        <h3 className="text-white text-2xl font-semibold tracking-[1px]">Newsletter</h3>
        <p className="text-white">Sign up to receive updates on new arrivals and special offers</p>
        </div>
        <form className="bg-[#751fff] px-[20rem] py-[2rem]">
          <label className="text-white" htmlFor="">Email*</label><br />
          <input type="text" className="mt-2 w-[80%] h-[2.5rem] border border-white rounded-4xl"/>&nbsp; &nbsp;&nbsp; <button className="cursor-pointer w-fit bg-[black] py-[0.7rem] px-12 text-white text-[15px] rounded-[32px]">Subscribe</button><br /><br />
          <input type="checkbox" />
          &nbsp;&nbsp;
          <label className="text-white" htmlFor="">&nbsp; Yes, subscribe me to your newsletter.</label>
        </form>
        </div>
      </section>
    </>
  );
}
