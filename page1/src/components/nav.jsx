import { GoSearch } from "react-icons/go";
function Navbar() {
  return (
    <section className=''>
    <div className='  flex justify-between '>
    <div className='flex'>
<img src='../public/Frame.png'/><span className='knewave text-[#690073]
'> pure <br/>juice</span>

     </div>

      <div className="flex space-x-10  items-center ">
        <a className=" cursor-pointer">home</a>
        <a className=" cursor-pointer">about </a>
        <a className=" cursor-pointer">contact</a>
        <div className="  border rounded-full flex bg-white  ">
          <input type="text" placeholder="search" className="rounded-full bg-transparent text-black " />
          <GoSearch className=" relative right-2 top-1 "/>
        </div>
        <img src="/Vector.svg" className="w-5 " />
        <img src="/v1.svg" className="w-5 "/>
      </div>
      </div>
      
    </section>
  );
}
export default Navbar;