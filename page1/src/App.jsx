

import Navbar from './components/nav.jsx'
import Page from './components/page.jsx'
import {React} from "react";


function App() {

  
  return (
    <div  className=' bg-[#F2B4C8] relative -z-20    '>
    <div className='absolute bottom-0 -z-30 left-[2rem] '>
<img src='/public/img.png.png ' className='object-center'/>
</div>

    <div  className="absolute right-0 -z-10 boder">
       <img src="/public/vt.png" />
    </div>
<Navbar/>
<Page/>
    </div>
  );
}

export default App;
    