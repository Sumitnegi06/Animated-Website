import React from "react";
import Cards from "./components/Cards";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
const App = () => {
  const detail=[
    {img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQquHa7SKvYrRS0XeVLEtaiMUeBWQjyrzSc7A&s',
      name:'Boy Deon',
      job:'Product Manager'
    },
    {img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdBya8vG6oCgvTfqMqJ55sfSDZL1iCXKe3hg&s',
      name:'Riya',
      job:'Software Enginner'
    },
    {img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8o9i11xrifI0zckG-l-G2ox06jpQOrLtkMA&s',
      name:'Demmy Joy',
      job:'Builder'
    },
    {img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjsEpk1WoxOR5krSQ7DmU_Y0jXEodUCX8ovQ&s',
      name:'Heon Weel',
      job:'Gardner'
    },
    {img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDd_LFpavoNIrdaDqPVDfPu_mcEF6CEoW6qQ&s',
      name:'Shon buger',
      job:'Cheaf'
    },
    {img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4dPa4bFgj_YnKyfV24TI-VnY40PewQ8IafA&s',
      name:'Mr. bean',
      job:'Worden'
    },
    
  ]
  return (
    <div className="">
      <div className="sticky top-0 z-50">
      <Navbar />
      </div>
      <div className=" flex p-4 gap-4 bg-[url(bluebackground.png)] bg-no-repeat bg-cover">
      <Sidebar/>
      <div className=" flex flex-wrap gap-8 mt-6 ml-4 overflow-hidden w-4/5 lg:h-[calc(100vh-120px)] ">

      {detail.map(function(elem){
        return <Cards image={elem.img} name={elem.name} job={elem.job}/>
      })}
      </div>
    

      </div>
    </div>
  );
};

export default App;
