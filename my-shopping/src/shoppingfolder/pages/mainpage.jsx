import React,{useState} from 'react'
import Banner from '../component/Banner'
import Collection from '../component/Collection'
import Footer from '../component/Footer'
import Header from '../component/Header'
import Womencollection from '../component/Womencollection'

import{Gents,Ladies}from '../data'

const Mainpage = () => {

const [gentsFashion, setGentsFashion] = useState(Gents);
const [ladiesFashion, setLadiesFashion] = useState(Ladies);

  console.log(Gents);

  return (
    <div>
      <Header />
      <Banner />
      <Collection gentsFashion= {gentsFashion} />
      <Womencollection ladiesFashion= {ladiesFashion} />
      <Footer />
    </div>
  );
}

export default Mainpage