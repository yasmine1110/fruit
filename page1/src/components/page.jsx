import {useEffect,useRef  } from "react";
import gsap from "gsap";


function Page(){

const textRef = useRef(null);
const yesRef = useRef(null);
const gridRef = useRef(null);
const butRef = useRef(null);

  useEffect(() => {
  
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 150 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 2, 
        ease: "power3.out", 
        delay: 1 
      }
    );
    gsap.fromTo(
      yesRef.current,{opacity:0, x:150

      },{ opacity:1,
        x:50,
        duration: 2, 
       
        ease: "bounce", 
        delay: 2 //  délai d'1 seconde avant de démarrer
      })
       gsap.fromTo(
      gridRef.current,{opacity:0, x:50

      },{ opacity:1,
        rotation:360,
        duration: 2, 
        repeat:0,
        ease: "power2.out", 
        delay: 
        3
      }
    )
    gsap.fromTo(
      butRef.current,{

      },{ 
       

      }
    )
  }, []);




    return(
        <section className='flex mx-[10%] ' >


    
    <div className='w-1/2' ref={textRef}>

        <img src='/juice.png ' className='w-55'/>
         
       <div className=' '>
       <p className='inspiration absolute top-0 text-[] text-3xl'> plumb</p>
<img src='/pngwing.com (33) 1.png' className='absolute top-45 left-[10rem] w-40'/>
<img src='/pngwing.com (27) 1.png'  className=' absolute bottom-0 -left-[8rem]'/>
        <img src='/fl1.png ' className='absolute top-55 left-[-5rem] '/>
          <img src='/fl2.png ' className='absolute bottom-55 right-[20rem] '/>
        </div>
    </div>

    
    
    
    
    <div className='flex flex-col  w-1/2 justify-center mt-7' ref={yesRef}>
    
    <h1 className='text-xl font-inter font-bold '>Refresh Your Day with</h1>
<p className='mt-5 text-5xl another'>Nature's Best Juices</p>
  <img src='/V3.png' className='w-20'/>
<p  className='mt-5'>Made with fresh, organic ingredients to fuel your body and nourish your soul. Taste the difference of pure, cold-pressed goodness.</p>

<div className='flex space-x-5 mt-8' ref={gridRef}>
  <img src='/Component1.png' />
    <img src='/Component2.png' />
    <img src='/Component3.png'/>
    <img src='/Component4.png'/>

</div>
<div className='text-center'>
<button className=' mt-8 bg-[#690073] px-4 py-2 text-white border rounded-full'>Browse Our Juices</button>
</div>
</div>


</section>
    )}
export default Page
